/* Day 15 · A dinner invitation */
QULDAY(15,{
 budget:250,
 roots:{r:{from:'Adh-Dhariyat 51:24',ar:'هَلْ أَتَاكَ حَدِيثُ <mark>ضَيْفِ</mark> إِبْرَاهِيمَ الْمُكْرَمِينَ',root:['ض','ي','ف'],
  tiles:[{ar:'ضَيْفٌ',en:'a guest',ok:1},{ar:'ضِيَافَةٌ',en:'hospitality',ok:1},{ar:'مُضِيفٌ',en:'a host',ok:1},{ar:'ضَعِيفٌ',en:'weak · ض ع ف'},{ar:'صَيْفٌ',en:'summer · ص ي ف'},{ar:'فَيْضٌ',en:'a flood · ف ي ض'}],
  quips:{'ضَعِيفٌ':"Weak. Like that guess. Try again.",'صَيْفٌ':"Summer. It starts with ص, not ض. One little dot of difference.",'فَيْضٌ':"A flood. Of wrong answers, apparently."}}},
 match:{
  a:[['يُسْعِدُنِي','I would be happy'],['آتِيَ','I come'],['أُحْضِرُ','I bring'],['حَلْوَى','dessert'],['زَوْجَتِي','my wife']],
  b:[['بَيْتُكُمْ','your home'],['لَكُمْ','for you (all)'],['أَغْسِلَ','I wash'],['يَدَيَّ','my hands'],['بِجَانِبِي','next to me']],
  c:[['شَبِعْتُ','I am full'],['سَلِمَتْ','may they be safe'],['يَدَاهَا','her hands'],['قِطْعَةٍ','a piece'],['مُنَوَّرٌ','lit up']]},
 frames:{
  a:[{f:'يُسْعِدُنِي أَنْ <u>___</u>',en:"I'd be happy to ___",ex:['يُسْعِدُنِي أَنْ آتِيَ','يُسْعِدُنِي أَنْ أُسَاعِدَ']},
     {f:'هَلْ أُحْضِرُ <u>___</u>؟',en:'Shall I bring ___?',ex:['هَلْ أُحْضِرُ شَيْئًا؟','هَلْ أُحْضِرُ حَلْوَى؟']}],
  b:[{f:'بَيْتُكُمْ <u>___</u>',en:'Your home is ___',ex:['بَيْتُكُمْ جَمِيلٌ','بَيْتُكُمْ وَاسِعٌ']},
     {f:'شَبِعْتُ، <u>___</u>',en:"I'm full, ___",ex:['شَبِعْتُ، الْحَمْدُ لِلّٰهِ','شَبِعْتُ، شُكْرًا']}]},
 scenes:{
  a:{name:'The invitation',npc:'Uncle Abdullah',look:{skin:'#c98d5e',hat:'ghutra',outfit:'#f2efe6',beard:'full',glasses:1},
   intro:"Uncle Abdullah is inviting you to dinner. Say yes. You cannot say no to an uncle. It's illegal.",
   done:"Invited, accepted, dessert promised. Uncle Abdullah is telling the whole masjid already.",
   start:'i1',nodes:{
    i1:{npc:{ar:{m:'تَعَالَ تَعَشَّ عِنْدَنَا يَوْمَ الْجُمُعَةِ!',f:'تَعَالَيْ تَعَشَّيْ عِنْدَنَا يَوْمَ الْجُمُعَةِ!'},en:'Come and have dinner with us on Friday!'},
     opts:[{ic:'😊',g:"I'd be happy to come",w:['يُسْعِدُنِي','أَنْ','آتِيَ'],x:[['آتِي','After أَنْ the verb ends in -a: آتِيَ.']],next:'i2'}],
     skip:{t:'You said "okay" in English. He took it as a yes. Phew.',fx:{cool:-1},next:'i2'}},
    i2:{npc:{ar:'زَوْجَتِي تَطْبُخُ أَحْسَنَ مَنْدِي فِي الْمَدِينَةِ.',en:'My wife cooks the best mandi in Madinah.'},
     opts:[{ic:'🎁',g:'Shall I bring something?',w:['هَلْ','أُحْضِرُ','شَيْئًا'],x:[['يُحْضِرُ','يُحْضِرُ is HE brings. I bring is أُحْضِرُ.']],next:'i3'}],
     skip:{t:'You licked your lips. He laughed. Approved.',fx:{cool:-1},next:'i3'}},
    i3:{npc:{ar:{m:'لَا، أَحْضِرْ نَفْسَكَ فَقَطْ!',f:'لَا، أَحْضِرِي نَفْسَكِ فَقَطْ!'},en:'No, just bring yourself!'},
     opts:[{ic:'🍰',g:'Then I will bring dessert',w:['إِذَنْ','سَأُحْضِرُ','حَلْوَى'],x:[['سَيُحْضِرُ','سَيُحْضِرُ is HE will bring. I will bring is سَأُحْضِرُ.']],next:'i4',say:'Never arrive empty-handed. Your mother taught you that. I am teaching you in Arabic.'}],
     skip:{t:'You said "okay". Then planned to bring dessert anyway. Good.',fx:{cool:0},next:'i4'}},
    i4:{npc:{ar:'بَعْدَ الْمَغْرِبِ. الْبَيْتُ قُرْبَ الْمَسْجِدِ.',en:'After Maghrib. The house is near the masjid.'},
     opts:[{ic:'🌇',g:'God willing, after Maghrib',w:['إِنْ','شَاءَ','اللهُ','بَعْدَ','الْمَغْرِبِ'],next:'end',fx:{cool:3}}],
     skip:{t:'You wrote "Maghrib, Abdullah" on your hand.',fx:{cool:-1}}}
   }},
  b:{name:'At the door',npc:'Uncle Abdullah',look:{skin:'#c98d5e',hat:'ghutra',outfit:'#f2efe6',beard:'full',glasses:1},
   intro:"You're at the door. Shoes off. Smile on. Dessert in front. Like a shield.",
   done:"Compliments delivered, hands washed, best seat taken. You're a professional guest.",
   start:'d1',nodes:{
    d1:{npc:{ar:{m:'أَهْلًا وَسَهْلًا! تَفَضَّلْ، الْبَيْتُ بَيْتُكَ.',f:'أَهْلًا وَسَهْلًا! تَفَضَّلِي، الْبَيْتُ بَيْتُكِ.'},en:'Welcome! Come in, our home is your home.'},
     opts:[{ic:'🍰',g:'Thank you. Here is dessert for you',w:['شُكْرًا','هَٰذِهِ','حَلْوَى','لَكُمْ'],x:[['لَنَا','لَنَا is for us. For you (all) is لَكُمْ.']],next:'d2'}],
     skip:{t:'You handed him the box like a parcel delivery.',fx:{cool:-2},next:'d2'}},
    d2:{npc:{ar:'مَا كَانَ يَجِبُ! شُكْرًا.',en:"You shouldn't have! Thank you."},
     opts:[{ic:'🏡',g:'Your home is beautiful',w:['بَيْتُكُمْ','جَمِيلٌ'],x:[['بَيْتِي','بَيْتِي is MY home. Yours is بَيْتُكُمْ.']],next:'d3'}],
     skip:{t:'You looked around and nodded slowly, like a property agent.',fx:{cool:-1},next:'d3'}},
    d3:{npc:{ar:{m:'اِجْلِسْ هُنَا، بِجَانِبِي.',f:'اِجْلِسِي هُنَا، بِجَانِبِ زَوْجَتِي.'},en:'Sit here, next to me.'},
     opts:[{ic:'🧼',g:'Can I wash my hands first?',w:['هَلْ','يُمْكِنُ','أَنْ','أَغْسِلَ','يَدَيَّ'],x:[['يَدَيْكَ','يَدَيْكَ is YOUR hands. Mine are يَدَيَّ.']],next:'end',fx:{cool:3}}],
     skip:{t:'You sat down and reached for the food. Hands unwashed. Eyes on you.',fx:{cool:-3}}}
   }},
  c:{name:'At the table',npc:'Uncle Abdullah',look:{skin:'#c98d5e',hat:'ghutra',outfit:'#f2efe6',beard:'full',glasses:1},
   intro:"Dinner. They will say 'eat' forty times. Answer correctly, or they'll keep feeding you. Forever.",
   done:"'Lit by its people.' The perfect reply. You sound like an aunty from Jeddah.",
   start:'t1',nodes:{
    t1:{npc:{ar:{m:'كُلْ! كُلْ! لَمْ تَأْكُلْ شَيْئًا!',f:'كُلِي! كُلِي! لَمْ تَأْكُلِي شَيْئًا!'},en:"Eat! Eat! You haven't eaten anything!"},
     opts:[{ic:'🤤',g:'Delicious! Bless her hands (the cook)',w:['لَذِيذٌ','سَلِمَتْ','يَدَاهَا'],x:[['يَدَاكَ','His wife cooked, so her hands: يَدَاهَا.']],next:'t2',fx:{cool:3}}],
     skip:{t:'You ate faster. That was the right answer, actually.',fx:{cool:1},next:'t2'}},
    t2:{npc:{ar:{m:'خُذْ أَكْثَرَ! هَٰذَا قَلِيلٌ!',f:'خُذِي أَكْثَرَ! هَٰذَا قَلِيلٌ!'},en:'Take more! This is too little!'},
     opts:[{ic:'🫃🏽',g:"I'm full, praise God",w:['شَبِعْتُ','الْحَمْدُ','لِلّٰهِ'],x:[['جُعْتُ','جُعْتُ means I got hungry. Full is شَبِعْتُ.']],next:'t3'},
           {ic:'🍽️',g:'Okay, only a little',w:['حَسَنًا','قَلِيلًا','فَقَطْ'],next:'t3',say:"Only a little. He gave you a mountain. Arab hospitality has no 'little'."}],
     skip:{t:'You covered your plate with both hands. He put rice on your hands.',fx:{cool:-1},next:'t3'}},
    t3:{npc:{ar:{m:'هَٰذِهِ آخِرُ قِطْعَةٍ، لَكَ!',f:'هَٰذِهِ آخِرُ قِطْعَةٍ، لَكِ!'},en:'This is the last piece, for you!'},
     opts:[{ic:'🙏',g:"By God, I can't",w:['وَاللهِ','لَا','أَسْتَطِيعُ'],next:'t4'}],
     skip:{t:'You ate it. Of course you did.',fx:{cool:1},next:'t4'}},
    t4:{npc:{ar:{m:'نَوَّرْتَ بَيْتَنَا.',f:'نَوَّرْتِ بَيْتَنَا.'},en:'You lit up our home.'},
     opts:[{ic:'✨',g:'The home is lit by its people',w:['الْبَيْتُ','مُنَوَّرٌ','بِأَهْلِهِ'],next:'end',fx:{cool:5}}],
     skip:{t:'You said "thank you" and rolled out of the door.',fx:{cool:0}}}
   }}
 },
 gloss:{'يُسْعِدُنِي':'I would be happy','آتِيَ':'I come','آتِي':'I come','أُحْضِرُ':'I bring','يُحْضِرُ':'he brings','شَيْئًا':'something','سَأُحْضِرُ':'I will bring','سَيُحْضِرُ':'he will bring','حَلْوَى':'dessert',
  'الْمَغْرِبِ':'Maghrib','لَكُمْ':'for you (all)','لَنَا':'for us','بَيْتُكُمْ':'your home','بَيْتِي':'my home','أَغْسِلَ':'I wash','يَدَيَّ':'my hands','يَدَيْكَ':'your hands',
  'سَلِمَتْ':'may they be safe','يَدَاهَا':'her hands','يَدَاكَ':'your hands','شَبِعْتُ':'I am full','جُعْتُ':'I got hungry','لَا':'no, not','الْبَيْتُ':'the home','مُنَوَّرٌ':'lit up','بِأَهْلِهِ':'by its people'},
 lessons:[
  {name:'The invitation',pic:'talk',steps:[['rush','r'],['match','a'],['frames','a'],['scene','a']]},
  {name:'At the door',pic:'home',steps:[['match','b'],['frames','b'],['scene','b']]},
  {name:'At the table',pic:'home',steps:[['match','c'],['scene','c']]}],
 framesTaught:['a','b'],
 finale:"Halfway! Fifteen days. You went from 'passport please' to dinner with an Arab family. Mashallah. I'm crying. Camels cry sand.",
 next:'Week 4: past and future. Starting with what you did yesterday. Be honest.'
});
