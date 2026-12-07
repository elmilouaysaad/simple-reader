/* All lesson text lives here. One entry per slide; `type` selects a renderer in lesson.js. */
const L = s => s.trim().split('\n').map(x => x.trim().split('|'));
window.SLIDES = [
 { type:'cover', kicker:['A2 dvanced','Unit 4: “Common Complaints”'], lesson:'Lesson 2', title:'Restaurant Complaints' },
 { type:'list', theme:'light', title:'Learning Objectives', intro:'By the end of the lesson, students will be able to:',
   items:['describe problems with products or services','make complaints politely in shops or restaurants','ask for help or solutions','use customer service vocabulary','role-play customer complaint situations'] },
 { type:'match', label:'Practice 1: Warm-up revision', title:'Neighbour Complaints', intro:'Match the complaints with the responses.',
   /* each row: response | the tenant line that matches it | card colour */
   pairs: L(`
   You too.|Thank you very much for your listening to me. Have a great night.|#c24ccf
   Hi Wilson. I’m Simge. I’m OK, thank you, how about you?|Hi, I’m Wilson I live next door to you. I’m your neighbour. How are you?|#e56700
   Sorry, Wilson I can’t because I work in the mornings. But don’t worry. I am going to repair washing machine this weekend.|Can you use the washing machine in the morning until it is repairs?|#2238d4
   Yes, of course. That is a good idea. I didn’t think of it. I am going to try adjust the timer. Thank you for your suggestion.|May I suggest, can you adjust the timer of the washing machine to start at the morning.|#d02030
   I’m so sorry. That is from my flat. I need to repair the washing machine but I haven’t had time because I have been working so hard.|Every evening at around 10 o’clock. I hear the sound of a washing machine.|#1580c4
   Oh really? Can you describe the noise that you can hear?|Thank you, I’m fine. I just want to speak with you about excessive noise. I’m not sure if the noise is coming from your flat.|#1b7f45`) },
 { type:'list', title:'Discussion', intro:'Restaurant Complaints', items:['What problems can people have in restaurants?','Have you ever received cold or bad food in a restaurant?','What do you usually do when there is a problem with your order?','Is it important for waiters to be polite? Why?','How should restaurants respond to customer complaints?'] },
 { type:'video', label:'Let’s watch this video', title:'Restaurant Complaints', video:{ id:'xrjELw1ZKe8', image:'video-1', name:'Complaining at a Restaurant Real English Conversations Lingbird' }, lines: L(`
   Customer|Excuse me. Could I tell you something about my food?
   Waiter|Of course. What’s the problem?
   Customer|My chicken pasta is cold and the chicken looks a little undercooked.
   Waiter|I’m very sorry about that. That shouldn’t happen. Let me take it back to the kitchen.
   Customer|Thank you.
   Waiter|Would you like the same dish again or something different?
   Customer|The same dish is fine, but please make sure it’s cooked well.
   Waiter|No problem. I’ll tell the chef. Thank you for your patience.
   Customer|Thanks for helping.
   Waiter|While you wait, can I offer you a free drink? Maybe a soft drink or some water?
   Customer|A glass of water would be great. Thank you.
   Waiter|Of course. I’ll bring that right away.
   Waiter|Here is your new chicken pasta. Could you check if it’s okay now?
   Customer|Yes, it’s hot and tastes good now.
   Waiter|Wonderful. We also removed it from your bill.
   Customer|Oh, thank you very much.
   Waiter|You’re welcome. Enjoy the rest of your meal.`) },
 { type:'table', title:'New Vocabulary 1', mic:'mic-1', rows: L(`
   undercooked|not cooked enough
   dish|a type of prepared food
   kitchen|the place where food is cooked
   chef|the main cook in a restaurant
   patience|waiting calmly
   offer|to give something
   free drink|a drink with no cost
   bill|the paper showing the total cost
   remove from the bill|not charge money for something
   make sure|check carefully`) },
 { type:'quiz', label:'Practice 2', title:'Watch again and do the quiz', questions:[
   { q:'What was wrong with the pasta?', o:['It was too spicy','It was cold','It was expensive'], a:1 },
   { q:'What did the waiter offer the customer?', o:['A dessert','A free drink','Another table'], a:1 },
   { q:'What happened at the end?', o:['The customer left angry','The food stayed cold','The restaurant removed the dish from the bill'], a:2 },
   { q:'Complete: The chicken pasta was ______.', a:'cold' },
   { q:'Complete: The waiter offered a free ______.', a:'drink' },
   { q:'The customer asked for a different dish.', o:['True','False'], a:1 },
   { q:'The waiter listened politely and solved the problem.', o:['True','False'], a:0 } ] },
 { type:'sort', label:'Practice 2', title:'Match the words with their definitions', groups: L(`
   not cooked enough|undercooked
   the main cook in a restaurant|chef
   waiting calmly|patience
   to give something|offer
   the paper showing the total cost|bill`) },
 { type:'video', label:'Restaurant problems', title:'Handling Complaints About Food Orders', intro:'After watching the video, practise reading it and role-play it.', video:{ id:'sHpARrjhGj4', image:'video-2', name:'Wrong Food Order English for Diners English Is Fun' }, lines: L(`
   Customer|Excuse me. I think there’s a mistake with my order.
   Waiter|I’m sorry about that. What seems to be the problem?
   Customer|I ordered the chicken sandwich, but this looks like beef.
   Waiter|Let me check your order. You’re right. That is beef. I apologize.
   Customer|It’s okay. Can I please get the chicken sandwich instead?
   Waiter|Of course. I’ll take this back and bring the correct one right away.
   Customer|Also, could I get some extra napkins, please?
   Waiter|Sure. I’ll bring napkins with your sandwich.
   Customer|Is the chicken sandwich spicy?
   Waiter|No, it’s not spicy. It’s made with a mild sauce.
   Customer|That sounds good. I’m looking forward to it.`) },
 { type:'listening', label:'Listening', title:'Undercooked Steak Surprise', intro:'Listen and choose the correct answer.', lines: L(`
   Customer|Excuse me, I ordered my steak medium, but it’s almost rare.
   Waiter|I apologize for that. Would you like me to have it cooked a bit more?
   Customer|Yes, I would appreciate that. Thank you.
   Waiter|No problem. I’ll take it back to the kitchen right away.
   Customer|Thanks. While you’re at it, could you also bring me some fresh fries?
   Waiter|Certainly, I’ll have everything sorted for you as quickly as possible.`), questions:[
   { q:'How did the customer want the steak cooked?', o:['Rare','Medium','Well done'], a:1 },
   { q:'What was wrong with the steak?', o:['It was cold','It was burned','It was almost rare'], a:2 },
   { q:'What did the waiter do?', o:['Ignored the customer','Apologized and offered help','Changed the table'], a:1 },
   { q:'What else did the customer ask for?', o:['Salad','Soup','Fresh fries'], a:2 },
   { q:'Where would the waiter take the steak?', o:['To the manager','To the kitchen','To another customer'], a:1 } ] },
 { type:'table', title:'New Vocabulary 2', mic:'mic-2', rows: L(`
   medium|steak cooked in the middle level (not rare, not well done)
   rare|meat that is cooked very lightly
   apologize|to say sorry
   appreciate|to be thankful for something
   kitchen|the place where food is prepared
   fresh fries|newly cooked potato fries
   certainly|of course / definitely
   sorted|fixed or arranged correctly
   right away|immediately
   as quickly as possible|very fast`) },
 { type:'phrases', label:'New language', title:'Apologies in a Restaurant', intro:'Tap an expression to hear it.', columns:[
   ['Apologizing','The staff apologizes for the problem.',['I’m very sorry for the inconvenience.','I apologize for the mistake.','That’s our fault.','I’m sorry we didn’t meet your expectations.','Please accept our apologies.']],
   ['Accepting an apology','The customer accepts the apology.',['That’s okay.','Thank you.','I appreciate your apology.','It’s alright.','No worries.']],
   ['Refusing an apology','The customer is not satisfied and does not accept yet.',['I’m still not happy with this.','That’s not acceptable.','I don’t think that’s enough.','I would like a better solution.','I’m disappointed.']] ] },
 { type:'unjumble', label:'Practice 3', title:'Complaining at a restaurant', intro:'Tap the words in the correct order.', sentences:['This dish is too spicy.','There’s a mistake with my order.','The chicken sandwich is too spicy.','The food is completely cold.','The steak is overcooked.','The steak is undercooked.','This is the wrong order.'] },
 { type:'sort', label:'Practice 4', title:'Sort the sentences into the right group', groups: L(`
   Explaining the problem|There seems to be a mistake.|I’m afraid I can’t eat this.
   Making a request|Would you mind waiting?|Could you possibly bring me a cloth?|I’d like to order something else, please.
   Responding to the apology|It’s not your fault.|Don’t worry about it.
   Making an apology|I’m terribly sorry.|I do apologize.`) },
 { type:'sort', label:'Practice 5', title:'What would you say?', intro:'Put each sentence under its situation.', groups: L(`
   I’ve been waiting for the waiter for too long|Sorry, could you check on our order, please?|Sorry, could you tell us how long our order will take?
   The waiter doesn’t notice you|Excuse me, could you help us, please?|Sorry, could we have a moment?
   I want to take the rest of the food home|Could I get this to go, please?|Can I have a box for the rest of the food?
   I need more time to decide what to order|Could you give us a few more minutes, please?|Sorry, I’m not ready yet. Give me a bit more time, please.
   I’m not sure if this sauce is included in the price|Is the sauce included in the price?|Do I need to pay extra for the sauce?
   The music is too loud in the restaurant|Excuse me, the music is a bit loud. Could you turn it down, please?|Could you turn the music down, please?
   My soup is cold|Excuse me, the soup is cold, could you heat it, please?`) },
 { type:'writing', title:'Writing', intro:'You had a problem at a restaurant last weekend. Write a short complaint email to the restaurant manager. Use 40–60 words.', include:['where you went','what the problem was','what the waiter did','what you want the restaurant to do'], starters:['I visited your restaurant on…','There was a problem with…','The food was…','The waiter…','I would like…'], min:40, max:60 },
 { type:'end', title:'Thanks', lesson:'What new word or expression have you learnt today?' }
];
