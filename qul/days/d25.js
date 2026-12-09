/* Day 25 · Saying no politely */
QULDAY(25,{
 budget:250,
 roots:{r:{from:'At-Tawbah 9:94',ar:'<mark>يَعْتَذِرُونَ</mark> إِلَيْكُمْ إِذَا رَجَعْتُمْ إِلَيْهِمْ',root:['ع','ذ','ر'],
  tiles:[{ar:'عُذْرٌ',en:'an excuse',ok:1},{ar:'اعْتِذَارٌ',en:'an apology',ok:1},{ar:'مَعْذِرَةً',en:'pardon me',ok:1},{ar:'عَذَابٌ',en:'punishment · ع ذ ب'},{ar:'ذُرَةٌ',en:'corn · ذ ر و'},{ar:'رَعْدٌ',en:'thunder · ر ع د'}],
  quips:{'عَذَابٌ':"Punishment. Which is what I'm feeling. Wrong root.",'ذُرَةٌ':"Corn! From Quba, Day 10. Delicious memory. Wrong family.",'رَعْدٌ':"Thunder. Loud. Wrong. Like that guess."}}},
 match:{
  a:[['فِنْجَانٌ','a small cup'],['تَرْفُضْ','refuse'],['الْأَخِيرُ','the last'],['أَهُزُّ','I shake'],['هَكَذَا','like this']],
  b:[['عُودٌ','oud perfume'],['بِخَصْمٍ','with a discount'],['عَيِّنَةً','a sample'],['مَجَّانِيَّةً','free'],['أُخْرَى','another']],
  c:[['لِلْأَسَفِ','unfortunately'],['مَشْغُولٌ','busy'],['خَسَارَةٌ','a pity'],['الدَّعْوَةِ','the invitation'],['الْعَشَاءِ','dinner']]},
 frames:{
  a:[{f:'شُكْرًا، وَلَكِنْ <u>___</u>',en:'Thank you, but ___',ex:['شُكْرًا، وَلَكِنْ شَبِعْتُ','شُكْرًا، وَلَكِنْ عِنْدِي مَوْعِدٌ']},
     {f:'لِلْأَسَفِ <u>___</u>',en:'Unfortunately ___',ex:['لِلْأَسَفِ لَا أَسْتَطِيعُ','لِلْأَسَفِ أَنَا مَشْغُولٌ']}],
  b:[{f:'رُبَّمَا <u>___</u>',en:'Maybe ___',ex:['رُبَّمَا مَرَّةً أُخْرَى','رُبَّمَا غَدًا']},
     {f:'لَا، شُكْرًا. <u>___</u>',en:'No, thanks. ___',ex:['لَا، شُكْرًا. عِنْدِي وَاحِدٌ','لَا، شُكْرًا. لَا أَحْتَاجُهُ']}]},
 scenes:{
  a:{name:'One more cup',npc:'Uncle Abdullah',look:{skin:'#c98d5e',hat:'ghutra',outfit:'#f2efe6',beard:'full',glasses:1},
   intro:"Arabic coffee with Uncle Abdullah. He will refill your cup until the Day of Judgement. Unless you know the trick.",
   done:"Shake the cup. Gulf rule. Now you know. You're welcome. Free cultural tip.",
   start:'m1',nodes:{
    m1:{npc:{ar:{m:'تَفَضَّلْ، فِنْجَانٌ آخَرُ!',f:'تَفَضَّلِي، فِنْجَانٌ آخَرُ!'},en:'Here, another cup!'},
     opts:[{ic:'🙅🏽',g:"Thank you, but I'm full",w:['شُكْرًا','وَلَكِنْ','شَبِعْتُ'],next:'m2'}],
     skip:{t:'You held out the cup. He filled it. Again.',fx:{cool:-1},next:'m2'}},
    m2:{npc:{ar:{m:'فِنْجَانٌ وَاحِدٌ فَقَطْ! لَا تَرْفُضْ!',f:'فِنْجَانٌ وَاحِدٌ فَقَطْ! لَا تَرْفُضِي!'},en:"Just one cup! Don't refuse!"},
     opts:[{ic:'🙏',g:'By God, I cannot',w:['وَاللهِ','لَا','أَسْتَطِيعُ'],next:'m3'},
           {ic:'☕',g:'Okay, the last one',w:['حَسَنًا','الْأَخِيرُ'],next:'m3',say:"'The last one.' It is never the last one."}],
     skip:{t:'You covered the cup with your hand. He poured around it.',fx:{cool:-1},next:'m3'}},
    m3:{npc:{ar:{m:'إِذَا هَزَزْتَ الْفِنْجَانَ، نَعْرِفُ أَنَّكَ اكْتَفَيْتَ.',f:'إِذَا هَزَزْتِ الْفِنْجَانَ، نَعْرِفُ أَنَّكِ اكْتَفَيْتِ.'},en:"If you shake the cup, we know you've had enough."},
     opts:[{ic:'🤔',g:'Shake the cup? Really?',w:['أَهُزُّ','الْفِنْجَانَ','حَقًّا'],next:'m4'}],
     skip:{t:'You shook the cup immediately. Very fast learner.',fx:{cool:2},next:'m4'}},
    m4:{npc:{ar:'نَعَمْ، هَكَذَا!',en:'Yes, like this!'},
     opts:[{ic:'🙏',g:'Thank you for the lesson, uncle',w:['شُكْرًا','عَلَى','الدَّرْسِ','يَا','عَمِّي'],next:'end',fx:{cool:4}}],
     skip:{t:'You shook the cup at everyone for the rest of the evening.',fx:{cool:1}}}
   }},
  b:{name:'The perfume seller',npc:'Abu Khalil, perfume seller',look:{skin:'#a9744d',hat:'ghutra',outfit:'#2b4c7e',beard:'full'},
   intro:"The perfume seller. He will spray you before you say a word. Hold your ground. Politely.",
   done:"You said no in Arabic, kindly, three times. A skill most people never learn. In any language.",
   start:'p1',nodes:{
    p1:{npc:{ar:{m:'يَا حَبِيبِي! عُودٌ مُمْتَازٌ، جَرِّبْ!',f:'يَا أُخْتِي! عُودٌ مُمْتَازٌ، جَرِّبِي!'},en:'Excellent oud, try it!'},
     opts:[{ic:'🙅🏽',g:'No thank you, I have one',w:['لَا','شُكْرًا','عِنْدِي','وَاحِدٌ'],next:'p2'}],
     skip:{t:'He sprayed you before you could speak. You smell amazing.',fx:{cool:-1},next:'p2'}},
    p2:{npc:{ar:'هَٰذَا أَحْسَنُ! وَبِخَصْمٍ!',en:'This one is better! And with a discount!'},
     opts:[{ic:'🤚🏽',g:'Maybe another time',w:['رُبَّمَا','مَرَّةً','أُخْرَى'],x:[['آخَرُ','مَرَّة is feminine, so أُخْرَى.']],next:'p3'}],
     skip:{t:'You smiled and walked slowly backwards.',fx:{cool:0},next:'p3'}},
    p3:{npc:{ar:{m:'لَحْظَةً! خُذْ عَيِّنَةً مَجَّانِيَّةً.',f:'لَحْظَةً! خُذِي عَيِّنَةً مَجَّانِيَّةً.'},en:'One moment! Take a free sample.'},
     opts:[{ic:'🎁',g:'Thank you, God bless you',w:['شُكْرًا','بَارَكَ','اللهُ','فِيكَ'],x:[['فِيكِ','فِيكِ is to a woman. He is a man: فِيكَ.']],next:'end',fx:{cool:4},say:'Three noes and a free sample. Master negotiator.'},
           {ic:'💸',g:'Okay... how much is it?',w:['حَسَنًا','بِكَمْ','هُوَ'],next:'end',fx:{riyals:-80},say:'You said no twice. Then bought it. Classic.'}],
     skip:{t:'You took the sample and ran. Smelling great.',fx:{cool:1}}}
   }},
  c:{name:'Not this time',npc:'Yusuf',look:{skin:'#e0b48a',hat:'kufi',outfit:'#2b4c7e',beard:'none'},
   intro:"Yusuf is inviting you out. But you have your appointment. Say no kindly. Friendships survive.",
   done:"A polite no, a real reason, and thanks for the invite. You're a diplomat now.",
   start:'i1',nodes:{
    i1:{npc:{ar:{m:'نَخْرُجُ لِلْعَشَاءِ يَوْمَ الْأَحَدِ. هَلْ تَأْتِي؟',f:'نَخْرُجُ لِلْعَشَاءِ يَوْمَ الْأَحَدِ. هَلْ تَأْتِينَ؟'},en:'We are going out for dinner on Sunday. Are you coming?'},
     opts:[{ic:'😕',g:"Unfortunately I can't",w:['لِلْأَسَفِ','لَا','أَسْتَطِيعُ'],next:'i2'}],
     skip:{t:'You said "maybe" and hoped he would forget.',fx:{cool:-2},next:'i2'}},
    i2:{npc:{ar:'لِمَاذَا؟',en:'Why?'},
     opts:[{ic:'📅',g:'I have an appointment with the director',w:['عِنْدِي','مَوْعِدٌ','مَعَ','الْمُدِيرِ'],next:'i3'},
           {ic:'📚',g:'I am busy',w:['أَنَا',{m:'مَشْغُولٌ',f:'مَشْغُولَةٌ'}],next:'i3'}],
     skip:{t:'You made a vague "life" gesture.',fx:{cool:-1},next:'i3'}},
    i3:{npc:{ar:'خَسَارَةٌ! مَرَّةً أُخْرَى إِذَنْ.',en:'What a pity! Another time then.'},
     opts:[{ic:'🙏',g:'Of course. Thank you for the invitation',w:['طَبْعًا','شُكْرًا','عَلَى','الدَّعْوَةِ'],next:'end',fx:{cool:4}}],
     skip:{t:'You promised to come next time. In English. He took a screenshot.',fx:{cool:0}}}
   }}
 },
 gloss:{'وَلَكِنْ':'but','شَبِعْتُ':'I am full','الْأَخِيرُ':'the last','أَهُزُّ':'I shake','الْفِنْجَانَ':'the cup','الدَّرْسِ':'the lesson',
  'عِنْدِي':'I have','وَاحِدٌ':'one','رُبَّمَا':'maybe','مَرَّةً':'a time','أُخْرَى':'another','آخَرُ':'another (masc.)','بِكَمْ':'for how much',
  'لِلْأَسَفِ':'unfortunately','مَوْعِدٌ':'an appointment','الْمُدِيرِ':'the director','مَشْغُولٌ':'busy','مَشْغُولَةٌ':'busy (woman)','الدَّعْوَةِ':'the invitation'},
 lessons:[
  {name:'One more cup',pic:'home',steps:[['rush','r'],['match','a'],['frames','a'],['scene','a']]},
  {name:'The perfume seller',pic:'market',steps:[['match','b'],['frames','b'],['scene','b']]},
  {name:'Not this time',pic:'class',steps:[['match','c'],['scene','c']]}],
 framesTaught:['a','b'],
 finale:"Week five, done! Pharmacy, doctor, lost phone, help, and the art of no. You can handle problems in Arabic now. Most people can't handle them in their own language.",
 next:'The final week: real conversations. Starting with your opinions. You have many. I know.'
});
