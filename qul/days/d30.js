/* Day 30 · Saying goodbye */
QULDAY(30,{
 budget:250,
 roots:{r:{from:'Ad-Duha 93:3',ar:'مَا <mark>وَدَّعَكَ</mark> رَبُّكَ وَمَا قَلَىٰ',root:['و','د','ع'],
  tiles:[{ar:'وَدَاعٌ',en:'farewell',ok:1},{ar:'تَوْدِيعٌ',en:'seeing someone off',ok:1},{ar:'وَدَّعَ',en:'he said goodbye',ok:1},{ar:'دُعَاءٌ',en:"duʿa · د ع و"},{ar:'عَوْدَةٌ',en:'a return · ع و د'},{ar:'وَعْدٌ',en:'a promise · و ع د'}],
  quips:{'دُعَاءٌ':"Duʿa. Make one for me when you leave. Wrong root, though.",'عَوْدَةٌ':"A return. I hope so. But not this root.",'وَعْدٌ':"A promise. Promise to come back. Then pick again."}}},
 match:{
  a:[['تُسَافِرُ','you travel'],['سَأَشْتَاقُ','I will miss'],['أَنْسَى','I forget'],['فِلْفِلَكَ','your pepper'],['أَمَانِ','protection of']],
  b:[['أَشْعُرُ','I feel'],['بِالْفَرَحِ','happiness'],['وَالْحُزْنِ','and sadness'],['تَتَوَقَّفْ','stop'],['كُلِّ','all, every']],
  c:[['زِيَارَتُكَ','your visit'],['شَهْرٍ','a month'],['حَيَاتِي','my life'],['تَعَلَّمْتَ','you learned'],['تَرْجِعُ','you come back']]},
 frames:{
  a:[{f:'سَأَشْتَاقُ إِلَى <u>___</u>',en:'I will miss ___',ex:['سَأَشْتَاقُ إِلَيْكَ','سَأَشْتَاقُ إِلَى الْمَدِينَةِ']},
     {f:'لَنْ أَنْسَى <u>___</u>',en:'I will never forget ___',ex:['لَنْ أَنْسَى هَذَا الشَّهْرَ','لَنْ أَنْسَاكُمْ']}],
  b:[{f:'شُكْرًا عَلَى كُلِّ <u>___</u>',en:'Thank you for every ___',ex:['شُكْرًا عَلَى كُلِّ شَيْءٍ','شُكْرًا عَلَى كُلِّ دَرْسٍ']},
     {f:'فِي أَمَانِ اللهِ',en:"Go in God's protection (goodbye)",ex:['فِي أَمَانِ اللهِ','فِي أَمَانِ اللهِ يَا صَدِيقِي']}]},
 scenes:{
  a:{name:'Goodbye, Yusuf',npc:'Yusuf',look:{skin:'#e0b48a',hat:'kufi',outfit:'#2b4c7e',beard:'none'},
   intro:"The last day. Say goodbye to Yusuf. Thirty days of jollof, pepper and football. Go on.",
   done:"Arabic only on WhatsApp. That's the deal. I'll be checking. I'm in the group.",
   start:'g1',nodes:{
    g1:{npc:{ar:{m:'غَدًا تُسَافِرُ؟ لَا أُصَدِّقُ!',f:'غَدًا تُسَافِرِينَ؟ لَا أُصَدِّقُ!'},en:"You travel tomorrow? I can't believe it!"},
     opts:[{ic:'🥲',g:'Yes. I will miss you',w:['نَعَمْ','سَأَشْتَاقُ','إِلَيْكَ'],x:[['إِلَيْكِ','إِلَيْكِ is to a woman. He is a man: إِلَيْكَ.']],next:'g2'}],
     skip:{t:'You hugged him. Words were not needed. But try next time.',fx:{cool:1},next:'g2'}},
    g2:{npc:{ar:{m:'وَأَنَا أَيْضًا. لَنْ أَنْسَى جُلُوفَكَ!',f:'وَأَنَا أَيْضًا. لَنْ أَنْسَى جُلُوفَكِ!'},en:'Me too. I will never forget your jollof!'},
     opts:[{ic:'🌶️',g:'And I will never forget your pepper',w:['وَأَنَا','لَنْ','أَنْسَى','فِلْفِلَكَ'],x:[['فِلْفِلِي','فِلْفِلِي is MY pepper. His is فِلْفِلَكَ.']],next:'g3',say:'Jollof and pepper. A friendship built on spice.'}],
     skip:{t:'You gave him your last pepper sachet. The ultimate gift.',fx:{cool:2},next:'g3'}},
    g3:{npc:{ar:'نَتَكَلَّمُ عَلَى الْوَاتْسَابْ، بِالْعَرَبِيَّةِ فَقَطْ!',en:"We'll talk on WhatsApp, in Arabic only!"},
     opts:[{ic:'📱',g:'Agreed! Arabic only',w:['اتَّفَقْنَا','بِالْعَرَبِيَّةِ','فَقَطْ'],next:'g4'}],
     skip:{t:'You sent him a camel emoji. He understood the contract.',fx:{cool:1},next:'g4'}},
    g4:{npc:{ar:{m:'فِي أَمَانِ اللهِ يَا صَدِيقِي.',f:'فِي أَمَانِ اللهِ يَا صَدِيقَتِي.'},en:"Go in God's protection, my friend."},
     opts:[{ic:'🤝🏾',g:"In God's protection, my brother",w:['فِي','أَمَانِ','اللهِ','يَا','أَخِي'],next:'end',fx:{cool:5}}],
     skip:{t:'You waved until he was gone.',fx:{cool:1}}}
   }},
  b:{name:'Goodbye, Ustadh Hamid',npc:'Ustadh Hamid',look:{skin:'#b07a50',hat:'kufi',outfit:'#f4f1ea',beard:'full',glasses:1},
   intro:"Ustadh Hamid. The man who made you say نَزَلْتُ on Day 1. Thank him properly.",
   done:"The same words as Day 1. But this time you understood every single one.",
   start:'h1',nodes:{
    h1:{npc:{ar:{m:'شَهْرٌ مَرَّ بِسُرْعَةٍ. كَيْفَ تَشْعُرُ؟',f:'شَهْرٌ مَرَّ بِسُرْعَةٍ. كَيْفَ تَشْعُرِينَ؟'},en:'A month passed quickly. How do you feel?'},
     opts:[{ic:'🥹',g:'I feel happy and sad',w:['أَشْعُرُ','بِالْفَرَحِ','وَالْحُزْنِ'],x:[['يَشْعُرُ','يَشْعُرُ is HE feels. I feel is أَشْعُرُ.']],next:'h2'}],
     skip:{t:'You tried to speak. Your voice cracked. He understood.',fx:{cool:1},next:'h2'}},
    h2:{npc:{ar:{m:'فِي الْيَوْمِ الْأَوَّلِ لَمْ تَتَكَلَّمْ كَثِيرًا. وَالْآنَ؟',f:'فِي الْيَوْمِ الْأَوَّلِ لَمْ تَتَكَلَّمِي كَثِيرًا. وَالْآنَ؟'},en:"On the first day you didn't speak much. And now?"},
     opts:[{ic:'🗣️',g:'Now I can speak, praise God',w:['الْآنَ','أَسْتَطِيعُ','أَنْ','أَتَكَلَّمَ'],x:[['أَتَكَلَّمُ','After أَنْ the verb ends in -a: أَتَكَلَّمَ.']],next:'h3',fx:{cool:3}}],
     skip:{t:'You smiled. He knows. He watched it happen.',fx:{cool:1},next:'h3'}},
    h3:{npc:{ar:{m:'لَا تَتَوَقَّفْ. تَكَلَّمْ كُلَّ يَوْمٍ.',f:'لَا تَتَوَقَّفِي. تَكَلَّمِي كُلَّ يَوْمٍ.'},en:"Don't stop. Speak every day."},
     opts:[{ic:'🙏',g:'Thank you for everything, Ustadh',w:['شُكْرًا','عَلَى','كُلِّ','شَيْءٍ','يَا','أُسْتَاذُ'],next:'h4'}],
     skip:{t:'You gave him a box of dates. From Abu Faisal. Full price.',fx:{cool:2},next:'h4'}},
    h4:{npc:{ar:{m:'بَارَكَ اللهُ فِيكَ. فِي أَمَانِ اللهِ.',f:'بَارَكَ اللهُ فِيكِ. فِي أَمَانِ اللهِ.'},en:"God bless you. Go in God's protection."},
     opts:[{ic:'👋🏽',g:'"And you too, God bless you"',w:['وَفِيكَ','بَارَكَ','اللهُ'],x:[['وَفِيكِ','وَفِيكِ is to a woman. He is a man: وَفِيكَ.']],next:'end',fx:{cool:5}}],
     skip:{t:'You kissed his hand. He let you. Then he hugged you.',fx:{cool:3}}}
   }},
  c:{name:'The airport, again',npc:'Officer',look:{skin:'#c98d5e',hat:'cap',outfit:'#2f5a4d',beard:'mous'},
   intro:"Passport control. The same officer. The same stamp. A very different you.",
   done:"He smiled. A real smile. Thirty days ago he wouldn't. Look how far you've come.",
   start:'x1',nodes:{
    x1:{npc:{ar:{m:'جَوَازَ السَّفَرِ، مِنْ فَضْلِكَ.',f:'جَوَازَ السَّفَرِ، مِنْ فَضْلِكِ.'},en:'Passport, please.'},
     opts:[{ic:'🛂',g:'Here you go, my passport',w:['تَفَضَّلْ','جَوَازُ','سَفَرِي'],x:[['سَفَرُكَ','سَفَرُكَ is YOUR travel. Mine is سَفَرِي.']],next:'x2'}],
     skip:{t:'You handed it over with a big smile. He noticed.',fx:{cool:0},next:'x2'}},
    x2:{npc:{ar:{m:'كَيْفَ كَانَتْ زِيَارَتُكَ؟',f:'كَيْفَ كَانَتْ زِيَارَتُكِ؟'},en:'How was your visit?'},
     opts:[{ic:'💚',g:'The best month of my life',w:['أَحْسَنُ','شَهْرٍ','فِي','حَيَاتِي'],x:[['حَيَاتِكَ','حَيَاتِكَ is YOUR life. Mine is حَيَاتِي.']],next:'x3'}],
     skip:{t:'You sighed happily. He understood.',fx:{cool:1},next:'x3'}},
    x3:{npc:{ar:{m:'عَرَبِيَّتُكَ مُمْتَازَةٌ! أَيْنَ تَعَلَّمْتَ؟',f:'عَرَبِيَّتُكِ مُمْتَازَةٌ! أَيْنَ تَعَلَّمْتِ؟'},en:'Your Arabic is excellent! Where did you learn?'},
     opts:[{ic:'🕌',g:'Here, in Madinah, in thirty days',w:['هُنَا','فِي','الْمَدِينَةِ','فِي','ثَلَاثِينَ','يَوْمًا'],x:[['يَوْمٌ','After thirty, the word takes -an: يَوْمًا.']],next:'x4',fx:{cool:4}}],
     skip:{t:'You pointed at me. He looked at me. I waved.',fx:{cool:2},next:'x4'}},
    x4:{npc:{ar:{m:'مَا شَاءَ اللهُ. تَرْجِعُ إِنْ شَاءَ اللهُ.',f:'مَا شَاءَ اللهُ. تَرْجِعِينَ إِنْ شَاءَ اللهُ.'},en:'Masha Allah. You will come back, God willing.'},
     opts:[{ic:'🤲',g:'God willing. Peace be upon you',w:['إِنْ','شَاءَ','اللهُ','السَّلَامُ','عَلَيْكُمْ'],x:[['عَلَيْكِ','عَلَيْكِ is to one woman. The greeting uses عَلَيْكُمْ.']],next:'end',fx:{cool:5}}],
     skip:{t:'You waved goodbye to Madinah from the gate.',fx:{cool:2}}}
   }}
 },
 gloss:{'سَأَشْتَاقُ':'I will miss','إِلَيْكَ':'you','إِلَيْكِ':'you (woman)','أَنْسَى':'I forget','فِلْفِلَكَ':'your pepper','فِلْفِلِي':'my pepper','بِالْعَرَبِيَّةِ':'in Arabic','أَمَانِ':'protection of','أَخِي':'my brother',
  'أَشْعُرُ':'I feel','يَشْعُرُ':'he feels','بِالْفَرَحِ':'happiness','وَالْحُزْنِ':'and sadness','كُلِّ':'every','وَفِيكَ':'and in you','وَفِيكِ':'and in you (woman)',
  'سَفَرُكَ':'your travel','أَحْسَنُ':'the best','شَهْرٍ':'month','حَيَاتِي':'my life','حَيَاتِكَ':'your life','ثَلَاثِينَ':'thirty','يَوْمًا':'days','يَوْمٌ':'a day'},
 lessons:[
  {name:'Goodbye, Yusuf',pic:'class',steps:[['rush','r'],['match','a'],['frames','a'],['scene','a']]},
  {name:'Goodbye, Ustadh Hamid',pic:'class',steps:[['match','b'],['frames','b'],['scene','b']]},
  {name:'The airport, again',pic:'airport',steps:[['match','c'],['scene','c']]}],
 framesTaught:['a','b'],
 finale:"Thirty days. You landed silent and you leave speaking. I'm a camel, so I don't cry. Okay, a little. Go home and speak, every day. Qul.",
 next:'You finished all 30 days. Replay any day from the map. I will be right here. Obviously.'
});
