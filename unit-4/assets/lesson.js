(() => {
  'use strict';
  const root = document.documentElement, app = document.getElementById('app');
  const index = Number(document.body.dataset.slide) - 1, data = window.SLIDES[index];

  /* Reader integration: theme, audio, reset, keyboard */
  const THEME_KEY = 'editor-theme-preference';
  window.setTheme = t => root.classList.toggle('dark', t === 'dark');
  try { window.setTheme(window.parent.document.documentElement.classList.contains('dark') ? 'dark' : 'light'); } catch { /* standalone */ }
  addEventListener('storage', e => e.key === THEME_KEY && window.setTheme(e.newValue));
  window.stopSlideAudio = () => {
    window.speechSynthesis?.cancel();
    document.querySelectorAll('iframe').forEach(f => { f.src = f.src; });
  };
  addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, button')) return;
    const action = { ArrowRight: 'next', ArrowLeft: 'prev' }[e.key];
    if (action) parent.postMessage({ type: 'BEC_NAV', action }, '*');
  });

  /* Helpers */
  const h = (tag, props = {}, ...kids) => {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...kids.flat().filter(Boolean));
    return el;
  };
  const button = (text, onclick, className = 'btn') => h('button', { type: 'button', textContent: text, onclick, className });
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const say = lines => {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    lines.forEach(([text, pitch = 1]) => speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(text), { lang: 'en-US', rate: .9, pitch })));
  };
  const list = (items, tag = 'ul') => h(tag, {}, items.map(t => h('li', { textContent: t })));
  const header = d => h('header', {},
    d.label && h('p', { className: 'label', textContent: d.label }),
    h('h1', { textContent: d.title }),
    d.intro && h('p', { textContent: d.intro }));
  const dialogue = lines => h('ol', { className: 'dialogue card' },
    lines.map(([who, text]) => h('li', {}, h('b', { textContent: who + ': ' }), text)));

  function quiz(questions) {
    const score = h('p', { className: 'status', role: 'status' });
    let right = 0;
    return h('div', { className: 'stack' }, questions.map((item, n) => {
      const box = h('fieldset', { className: 'card' }, h('legend', { textContent: `${n + 1}. ${item.q}` }));
      const note = h('p', { role: 'status' });
      let done = false;
      const answer = (ok, el) => {
        if (done) return;
        done = true; right += ok;
        el.classList.add(ok ? 'ok' : 'no');
        note.textContent = ok ? 'Correct!' : `Answer: ${item.o ? item.o[item.a] : item.a}`;
        box.querySelectorAll('button, input').forEach(x => { x.disabled = true; });
        score.textContent = `Score: ${right} / ${questions.length}`;
      };
      if (item.o) item.o.forEach(o => box.append(button(o, e => answer(o === item.o[item.a], e.target))));
      else {
        const input = h('input', { type: 'text', ariaLabel: item.q, autocomplete: 'off' });
        const clean = s => s.toLowerCase().replace(/[^a-z]/g, '');
        const check = () => {
          const value = clean(input.value);
          if (value === clean(item.a)) { input.classList.remove('no'); return answer(true, input); }
          input.classList.add('no');
          note.textContent = value ? 'Not quite. Try again.' : 'Type a word first.';
        };
        input.oninput = () => input.classList.remove('no');
        input.onkeydown = e => { if (e.key === 'Enter') check(); };
        box.append(input, button('Check', check), button('Show answer', () => answer(false, input)));
      }
      box.append(note);
      return box;
    }), score);
  }

  const render = {
    cover: d => [h('p', { className: 'kicker' }, d.kicker.map(x => h('span', { textContent: x }))),
      h('p', { textContent: d.lesson }), h('h1', { textContent: d.title })],
    end: d => [h('p', { textContent: d.lesson }), h('h1', { textContent: d.title })],
    list: d => [header(d), h('div', { className: 'card big' }, list(d.items))],
    table: d => [header(d), Object.assign(button('', () => say(d.rows.map(([w]) => [w])), 'mic'), { ariaLabel: 'Play all words', style: `background-image:url(assets/img/${d.mic}.png)` }), h('table', { className: 'card' },
      h('thead', {}, h('tr', {}, h('th', { textContent: 'Word / Phrase' }), h('th', { textContent: 'Meaning' }))),
      h('tbody', {}, d.rows.map(([w, m]) => h('tr', {}, h('th', {}, button(w, () => say([[w]]), 'word')), h('td', { textContent: m })))))],
    video: d => {
      const v = d.video;
      const media = v.id
        ? h('iframe', { src: `https://www.youtube-nocookie.com/embed/${v.id}`, title: d.title, allowFullscreen: true })
        : h('a', { href: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(v.name), target: '_blank', rel: 'noopener' },
            h('img', { src: `assets/img/${v.image}.webp`, alt: 'Find this video on YouTube' }));
      return [header(d), h('div', { className: 'split' }, dialogue(d.lines), h('figure', { className: v.image }, media))];
    },
    listening: d => {
      const script = dialogue(d.lines);
      script.hidden = true;
      return [header(d), h('div', { className: 'split' },
        h('div', { className: 'stack' },
          h('div', {},
            button('▶ Play', () => say(d.lines.map(([who, t]) => [t, who === 'Waiter' ? .8 : 1.2]))),
            button('■ Stop', () => speechSynthesis?.cancel()),
            button('Show / hide script', () => { script.hidden = !script.hidden; })),
          script),
        quiz(d.questions))];
    },
    quiz: d => [header(d), quiz(d.questions)],
    /* Wordwall-style match up: place every card, then submit. */
    match: d => {
      let picked = null, timer = null, seconds = 0;
      const clock = h('p', { className: 'status', textContent: '0:00' });
      const status = h('p', { className: 'status', role: 'status', textContent: 'Tap a card, then a box (or drag it).' });
      const bank = h('div', { className: 'match-bank' });
      const start = () => { timer ??= setInterval(() => { seconds++; clock.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`; }, 1000); };
      const select = card => { start(); picked?.classList.remove('picked'); picked = card; card.classList.add('picked'); };
      const drop = target => {
        if (!picked) return;
        const old = target !== bank && target.firstElementChild;
        if (old && old !== picked) bank.append(old);
        target.append(picked); picked.classList.remove('picked'); picked = null;
      };
      const droppable = el => Object.assign(el, { ondragover: e => e.preventDefault(), ondrop: e => { e.preventDefault(); drop(el); } });
      const cards = d.pairs.map(([, line, colour], i) => {
        const card = button(`Tenant: ${line}`, e => {
          e.stopPropagation();
          if (card.parentNode !== bank && !picked) bank.append(card);
          else if (picked && picked !== card && card.parentNode !== bank) drop(card.parentNode);
          else select(card);
        }, 'tile');
        Object.assign(card, { draggable: true, ondragstart: () => select(card) });
        card.style.background = colour; card.dataset.row = i;
        return card;
      });
      bank.append(...shuffle(cards));
      droppable(bank);
      const rows = d.pairs.map(([reply], i) => {
        const box = droppable(h('div', { className: 'box', tabIndex: 0, role: 'button', ariaLabel: `Answer box ${i + 1}` }));
        box.onclick = () => drop(box);
        box.onkeydown = e => { if (e.target === box && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); drop(box); } };
        return h('div', { className: 'row' }, box, h('p', { textContent: `Neighbour: ${reply}` }));
      });
      const submit = button('Submit Answers', () => {
        if (bank.children.length) { status.textContent = 'Fill every box first.'; return; }
        clearInterval(timer);
        let right = 0;
        cards.forEach(card => {
          const ok = card.parentNode === rows[card.dataset.row].firstElementChild;
          right += ok; card.disabled = true; card.parentNode.className = `box ${ok ? 'ok' : 'no'}`;
        });
        rows.forEach(r => { r.firstElementChild.onclick = null; });
        status.textContent = `Score: ${right} / ${cards.length}`;
        submit.disabled = true;
      });
      return [header(d), clock, h('div', { className: 'match' }, bank, h('div', {}, rows)), status,
        h('div', {}, submit, button('Start again', () => { clearInterval(timer); window.resetSlide(); }))];
    },
    /* Used for matching and sorting: tap a card, then tap its group (or drag it). */
    sort: d => {
      let picked = null;
      const total = d.groups.reduce((n, g) => n + g.length - 1, 0);
      const status = h('p', { className: 'status', role: 'status', textContent: 'Choose a card, then its box.' });
      const bank = h('div', { className: 'bank' });
      const pick = card => {
        picked?.classList.remove('picked');
        picked = card;
        card.classList.add('picked');
      };
      const targets = d.groups.map(([name], g) => {
        const slot = h('div', { className: 'slot' });
        const place = () => {
          if (!picked) return;
          if (+picked.dataset.group !== g) { status.textContent = 'Not that one. Try again.'; return; }
          picked.className = 'chip ok'; picked.disabled = true; slot.append(picked); picked = null;
          const left = bank.children.length;
          status.textContent = left ? `Correct! ${total - left} / ${total}` : 'Well done! All correct.';
        };
        return h('section', { className: 'card target', onclick: place, ondragover: e => e.preventDefault(), ondrop: e => { e.preventDefault(); place(); } },
          button(name, null, 'target-name'), slot);
      });
      bank.append(...shuffle(d.groups.flatMap(([, ...cards], g) => cards.map(text => {
        const card = button(text, e => { e.stopPropagation(); pick(card); }, 'chip');
        card.dataset.group = g; card.draggable = true; card.ondragstart = () => pick(card);
        return card;
      }))));
      return [header(d), bank, status, h('div', { className: 'grid' }, targets),
        button('Show answers', () => [...bank.children].forEach(c => { pick(c); targets[+c.dataset.group].click(); }))];
    },
    unjumble: d => {
      const stage = h('div', { className: 'card stack' });
      let n = 0;
      const show = () => {
        const sentence = d.sentences[n];
        const answer = h('div', { className: 'answer' }), bank = h('div', { className: 'bank' });
        const note = h('p', { className: 'status', role: 'status' });
        const words = sentence.split(' ');
        shuffle(words).forEach(word => {
          const chip = button(word, () => {
            (chip.parentNode === bank ? answer : bank).append(chip);
            const built = [...answer.children].map(c => c.textContent).join(' ');
            note.textContent = bank.children.length ? '' : built === sentence ? 'Correct!' : 'Not yet. Tap a word to move it back.';
          }, 'chip');
          bank.append(chip);
        });
        stage.replaceChildren(h('p', { textContent: `Sentence ${n + 1} of ${d.sentences.length}` }), answer, bank, note,
          h('div', {}, button('Show answer', () => { note.textContent = sentence; }),
            button('Next sentence', () => { n = (n + 1) % d.sentences.length; show(); })));
      };
      show();
      return [header(d), stage];
    },
    phrases: d => [header(d), h('div', { className: 'grid three' }, d.columns.map(([name, text, phrases], i) =>
      h('section', { className: `card phrase p${i + 1}` }, h('h2', { textContent: name }), h('p', { textContent: text }),
        h('img', { src: `assets/img/apology-${i + 1}.webp`, alt: '' }),
        phrases.map(p => button(p, () => say([[p]]), 'chip')))))],
    writing: d => {
      const KEY = 'unit4-lesson2-email';
      const area = h('textarea', { rows: 9, ariaLabel: 'Your email', placeholder: 'Dear Manager,' });
      const count = h('p', { className: 'status', role: 'status' });
      const update = () => {
        const n = area.value.split(/\s+/).filter(Boolean).length;
        count.textContent = `${n} words (aim for ${d.min}–${d.max})`;
        count.classList.toggle('good', n >= d.min && n <= d.max);
        try { localStorage.setItem(KEY, area.value); } catch { /* storage blocked */ }
      };
      try { area.value = localStorage.getItem(KEY) || ''; } catch { /* storage blocked */ }
      area.oninput = update; update();
      return [header(d), h('div', { className: 'split' },
        h('div', { className: 'card' }, h('h2', { textContent: 'Include' }), list(d.include),
          h('h2', { textContent: 'Useful expressions' }),
          d.starters.map(s => button(s, () => { area.value += (area.value ? ' ' : '') + s.replace('…', ' '); update(); area.focus(); }, 'chip'))),
        h('div', {}, area, count))];
    }
  };

  window.resetSlide = () => {
    window.speechSynthesis?.cancel();
    app.className = `slide-${data.type} n${index + 1} ${data.theme || ''}`;
    app.replaceChildren(...render[data.type](data).filter(Boolean));
    scrollTo(0, 0);
  };
  window.resetSlide();
})();
