/* Day 10 · A day trip to Quba */
QULDAY(10,{
 budget:200,
 roots:{r:{from:'Quraysh 106:2',ar:'إِيلَافِهِمْ <mark>رِحْلَةَ</mark> الشِّتَاءِ وَالصَّيْفِ',root:['ر','ح','ل'],
  tiles:[{ar:'رِحْلَةٌ',en:'a trip',ok:1},{ar:'رَحَّالَةٌ',en:'explorer',ok:1},{ar:'مَرْحَلَةٌ',en:'a stage',ok:1},{ar:'رَحْمَةٌ',en:'mercy · ر ح م'},{ar:'لَحْمٌ',en:'meat · ل ح م'},{ar:'حَلَّ',en:'he solved · ح ل ل'}],
  quips:{'رَحْمَةٌ':"Mercy. I'll show you some. That's ر ح م, not ر ح ل.",'لَحْمٌ':"Meat. Suya later. Focus now.",'حَلَّ':"He solved. You didn't. Yet."}}},
 match:{
  a:[['يَسْتَغْرِقُ','it takes (time)'],['الطَّرِيقُ','the road'],['تَخْفِيضٌ','a discount'],['أَجْمَلَ','more beautiful'],['أَصْدِقَاءُ','friends']],
  b:[['صَلَّيْتَ','you prayed'],['رَكْعَتَيْنِ','two rakʿahs'],['سَمِعْتُ','I heard'],['كَعُمْرَةٍ','like an Umrah'],['نَاقَةٍ','a she-camel']],
  c:[['صَلَّيْتُ','I prayed'],['أَكَلْنَا','we ate'],['ذُرَةً','corn'],['دَفَعْتُ','I paid'],['وَرَجَعْتُ','and I returned']]},
 frames:{
  a:[{f:'كَمْ يَسْتَغْرِقُ <u>___</u>؟',en:'How long does ___ take?',ex:['كَمْ يَسْتَغْرِقُ الطَّرِيقُ؟','كَمْ يَسْتَغْرِقُ الدَّرْسُ؟']},
     {f:'مَا أَجْمَلَ <u>___</u>!',en:'How beautiful ___ is!',ex:['مَا أَجْمَلَ الْمَسْجِدَ!','مَا أَجْمَلَ الْجَوَّ!']}],
  b:[{f:'سَمِعْتُ أَنَّ <u>___</u>',en:'I heard that ___',ex:['سَمِعْتُ أَنَّ الصَّلَاةَ هُنَا كَعُمْرَةٍ','سَمِعْتُ أَنَّ الْأَكْلَ لَذِيذٌ']},
     {f:'هَٰذِهِ أَوَّلُ <u>___</u>',en:'This is the first ___',ex:['هَٰذِهِ أَوَّلُ مَرَّةٍ','هَٰذِهِ أَوَّلُ زِيَارَةٍ']}]},
 forge:{a:{verbs:{rje:{r:['ر','ج','ع'],en:'returned'},dfe:{r:['د','ف','ع'],en:'paid'},wsl:{r:['و','ص','ل'],en:'arrived'}},q:[['rje',5],['dfe',0],['wsl',4],['rje',1]]}},
 scenes:{
  a:{name:'Abu Salim again',npc:'Abu Salim, driver',look:{skin:'#a9744d',hat:'ghutra',outfit:'#f2efe6',beard:'full'},
   intro:"Abu Salim is back. He remembers you. He remembers everyone who ever paid full price.",
   done:"Friend price, Saturday, Quba. Abu Salim has adopted you. There's no going back.",
   start:'x1',nodes:{
    x1:{npc:{ar:{m:'أَهْلًا! أَنْتَ مَرَّةً أُخْرَى! إِلَى أَيْنَ الْيَوْمَ؟',f:'أَهْلًا! أَنْتِ مَرَّةً أُخْرَى! إِلَى أَيْنَ الْيَوْمَ؟'},en:'Welcome! You again! Where to today?'},
     opts:[{ic:'🕌',g:'To Masjid Quba, please',w:['إِلَى','مَسْجِدِ','قُبَاءَ','مِنْ','فَضْلِكَ'],x:[['فِي','فِي means in. To is إِلَى.']],next:'x2'}],
     skip:{t:'You said "Quba" and sat in the back like a VIP.',fx:{cool:-1},next:'x2'}},
    x2:{npc:{ar:'الْيَوْمَ السَّبْتُ، مَا شَاءَ اللهُ! تَفَضَّلْ.',en:'Today is Saturday, masha Allah! Get in.'},
     opts:[{ic:'⏱️',g:'How long does the road take?',w:['كَمْ','يَسْتَغْرِقُ','الطَّرِيقُ'],x:[['أَيْنَ','أَيْنَ is where. How long is كَمْ يَسْتَغْرِقُ.']],next:'x3'}],
     skip:{t:'You fell asleep immediately. He drove the long way. Of course.',fx:{cool:-2,riyals:-10},next:'x3'}},
    x3:{npc:{ar:'رُبْعَ سَاعَةٍ. وَالْأُجْرَةُ ثَلَاثُونَ، لِأَنَّنَا أَصْدِقَاءُ.',en:"A quarter of an hour. And the fare is thirty, because we're friends."},
     opts:[{ic:'🥳',g:'Thirty? A discount!',w:['ثَلَاثُونَ','تَخْفِيضٌ'],next:'x4',fx:{riyals:-30,cool:3},say:"A friend price. You're basically a local now."}],
     skip:{t:'You gave him fifty out of habit. He did not argue.',fx:{riyals:-50},next:'x4'}},
    x4:{npc:{ar:'وَصَلْنَا! قُبَاءُ أَوَّلُ مَسْجِدٍ فِي الْإِسْلَامِ.',en:'We have arrived! Quba is the first masjid in Islam.'},
     opts:[{ic:'😍',g:'How beautiful the masjid is!',w:['مَا','أَجْمَلَ','الْمَسْجِدَ'],x:[['الْمَسْجِدُ','After مَا أَجْمَلَ the noun takes -a: الْمَسْجِدَ.']],next:'end',fx:{cool:4}}],
     skip:{t:'You took forty photos before getting out of the car.',fx:{cool:-1}}}
   }},
  b:{name:'Masjid Quba',npc:'Shaykh Mahmoud',look:{skin:'#94603e',hat:'kufi',outfit:'#f4f1ea',beard:'full',glasses:1},
   intro:"Masjid Quba. Two rakʿahs here, and a very sweet hadith. Listen to the shaykh.",
   done:"You quoted a hadith to a shaykh. In Arabic. On a Saturday. I need to sit down.",
   start:'q1',nodes:{
    q1:{npc:{ar:{m:'هَلْ صَلَّيْتَ هُنَا قَبْلُ؟',f:'هَلْ صَلَّيْتِ هُنَا قَبْلُ؟'},en:'Have you prayed here before?'},
     opts:[{ic:'1️⃣',g:'No, this is the first time',w:['لَا','هَٰذِهِ','أَوَّلُ','مَرَّةٍ'],x:[['هَٰذَا','مَرَّة is feminine, so هَٰذِهِ.']],next:'q2'}],
     skip:{t:'You shook your head and smiled shyly.',fx:{cool:-1},next:'q2'}},
    q2:{npc:{ar:'مَنْ صَلَّى هُنَا رَكْعَتَيْنِ، كَانَ لَهُ كَأَجْرِ عُمْرَةٍ.',en:'Whoever prays two rakʿahs here has a reward like an Umrah.'},
     opts:[{ic:'👂🏽',g:'Yes, I heard that prayer here is like an Umrah',w:['سَمِعْتُ','أَنَّ','الصَّلَاةَ','هُنَا','كَعُمْرَةٍ'],x:[['الصَّلَاةُ','After أَنَّ the noun takes -a: الصَّلَاةَ.']],next:'q3',fx:{cool:5}}],
     skip:{t:'You said "subhanallah" and nothing else. Still beautiful.',fx:{cool:0},next:'q3'}},
    q3:{npc:{ar:{m:'أَحْسَنْتَ! أَيْنَ تَعَلَّمْتَ الْعَرَبِيَّةَ؟',f:'أَحْسَنْتِ! أَيْنَ تَعَلَّمْتِ الْعَرَبِيَّةَ؟'},en:'Well done! Where did you learn Arabic?'},
     opts:[{ic:'🏫',g:'At the institute, with Ustadh Hamid',w:['فِي','الْمَعْهَدِ','مَعَ','الْأُسْتَاذِ','حَامِدٍ'],next:'q4'},
           {ic:'🐪',g:'From a she-camel',w:['مِنْ','نَاقَةٍ'],next:'q4',fx:{cool:3},say:'From a camel. Correct. Finally, the credit I deserve.'}],
     skip:{t:'You pointed at your notebook. It has a camel on it. Coincidence.',fx:{cool:-1},next:'q4'}},
    q4:{npc:{ar:'مَا شَاءَ اللهُ. صَلَاةً مَقْبُولَةً.',en:'Masha Allah. May your prayer be accepted.'},
     opts:[{ic:'🤲',g:'Ameen, God reward you',w:['آمِينَ','جَزَاكَ','اللهُ','خَيْرًا'],x:[['جَزَاكِ','جَزَاكِ is to a woman. He is a man: جَزَاكَ.']],next:'end',fx:{cool:3}}],
     skip:{t:'You kissed his hand. He let you. Very sweet.',fx:{cool:2}}}
   }},
  c:{name:'The way back',npc:'Abu Salim',look:{skin:'#a9744d',hat:'ghutra',outfit:'#f2efe6',beard:'full'},
   intro:"Back to Madinah. Abu Salim wants the full story. Tell it in the past tense. Show off.",
   done:"A whole trip, told in the past tense. You just told your first story in Arabic. Mashallah.",
   start:'b1',nodes:{
    b1:{npc:{ar:{m:'مَاذَا فَعَلْتَ فِي قُبَاءَ؟',f:'مَاذَا فَعَلْتِ فِي قُبَاءَ؟'},en:'What did you do in Quba?'},
     opts:[{ic:'🕌',g:'I prayed two rakʿahs',w:['صَلَّيْتُ','رَكْعَتَيْنِ'],x:[['صَلَّى','صَلَّى is HE prayed. I prayed is صَلَّيْتُ.']],next:'b2'}],
     skip:{t:'You showed him photos. All forty.',fx:{cool:-1},next:'b2'}},
    b2:{npc:{ar:{m:'وَهَلْ أَكَلْتَ شَيْئًا؟',f:'وَهَلْ أَكَلْتِ شَيْئًا؟'},en:'And did you eat anything?'},
     opts:[{ic:'🌽',g:'We ate corn near the masjid',w:['أَكَلْنَا','ذُرَةً','قُرْبَ','الْمَسْجِدِ'],x:[['أَكَلُوا','أَكَلُوا is THEY ate. We ate is أَكَلْنَا.']],next:'b3'}],
     skip:{t:'You showed him the corn in your teeth.',fx:{cool:-2},next:'b3'}},
    b3:{npc:{ar:'وَصَلْنَا. الْأُجْرَةُ ثَلَاثُونَ مَرَّةً أُخْرَى.',en:"We're here. The fare is thirty again."},
     opts:[{ic:'😊',g:'I paid thirty and came back happy',w:['دَفَعْتُ','ثَلَاثِينَ','وَرَجَعْتُ',{m:'سَعِيدًا',f:'سَعِيدَةً'}],x:[['دَفَعَ','دَفَعَ is HE paid. I paid is دَفَعْتُ.']],next:'end',fx:{riyals:-30,cool:4}}],
     skip:{t:'You paid and waved. He honked twice. That means love.',fx:{riyals:-30}}}
   }}
 },
 gloss:{'مَسْجِدِ':'masjid of','كَمْ':'how much, how many','يَسْتَغْرِقُ':'it takes','الطَّرِيقُ':'the road','تَخْفِيضٌ':'a discount','أَجْمَلَ':'more beautiful','الْمَسْجِدُ':'the masjid',
  'أَوَّلُ':'the first','سَمِعْتُ':'I heard','أَنَّ':'that','الصَّلَاةَ':'the prayer','الصَّلَاةُ':'the prayer','كَعُمْرَةٍ':'like an Umrah','الْمَعْهَدِ':'the institute','الْأُسْتَاذِ':'the teacher','حَامِدٍ':'Hamid','نَاقَةٍ':'a she-camel',
  'صَلَّيْتُ':'I prayed','صَلَّى':'he prayed','رَكْعَتَيْنِ':'two rakʿahs','أَكَلْنَا':'we ate','أَكَلُوا':'they ate','ذُرَةً':'corn','قُرْبَ':'near','الْمَسْجِدِ':'the masjid',
  'دَفَعْتُ':'I paid','دَفَعَ':'he paid','وَرَجَعْتُ':'and I came back','سَعِيدًا':'happy','سَعِيدَةً':'happy (woman)'},
 lessons:[
  {name:'Abu Salim again',pic:'taxi',steps:[['rush','r'],['match','a'],['frames','a'],['scene','a']]},
  {name:'Masjid Quba',pic:'talk',steps:[['match','b'],['frames','b'],['scene','b']]},
  {name:'The way back',pic:'taxi',steps:[['match','c'],['forge','a'],['scene','c']]}],
 framesTaught:['a','b'],
 finale:"Week two, done! Food, clothes, money, time, and Quba. Ten days. You're a third of the way to fluent. I'm proud. Don't tell anyone.",
 next:'Week 3 is about people. Starting with family photos. Prepare your best ones.'
});
