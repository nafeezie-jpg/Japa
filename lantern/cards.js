/* Jamila's Lantern: one card a day from Rajab to Eid.
   Each card: t title, ar Arabic (Quran or hadith), src source, w word glosses [arabic, english],
   en translation, note reflection, do the day's small intention, dua Jamila's du'a for the reader.
   Only Quran and well-known hadith collections; every text should be checked by a scholar before Ramadan. */
window.LANTERN={
months:{
 7:{name:'Rajab',season:'planting',line:'Rajab is for planting.'},
 8:{name:"Sha'ban",season:'watering',line:"Sha'ban is for watering."},
 9:{name:'Ramadan',season:'harvest',line:'Ramadan is the harvest.'},
 10:{name:'Shawwal',season:'Eid',line:'Eid Mubarak.'}
},
cards:{
7:[
 {t:'Four sacred months',ar:'مِنْهَا أَرْبَعَةٌ حُرُمٌ ۚ ذَٰلِكَ الدِّينُ الْقَيِّمُ ۚ فَلَا تَظْلِمُوا فِيهِنَّ أَنفُسَكُمْ',src:'Quran, At-Tawbah 9:36',
  w:[['مِنْهَا','of them'],['أَرْبَعَةٌ','four'],['حُرُمٌ','sacred'],['الدِّينُ','the way'],['الْقَيِّمُ','upright'],['فَلَا تَظْلِمُوا','so do not wrong'],['أَنفُسَكُمْ','yourselves']],
  en:'Of them, four are sacred. That is the upright way, so do not wrong yourselves in them.',
  note:'Rajab is one of the four sacred months. Scholars say a good deed weighs more in it, and so does a wrong one. The gentlest way to begin is to be kind, to yourself and to others.',
  do:'Guard your tongue for one whole day. No complaining, no backbiting.',
  dua:'May Allah let you enter Rajab gently and leave it lighter than you came in.'},
 {t:'It starts with intention',ar:'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',src:'Sahih al-Bukhari 1, Sahih Muslim 1907',
  w:[['إِنَّمَا','only'],['الْأَعْمَالُ','actions'],['بِالنِّيَّاتِ','by intentions'],['لِكُلِّ','for every'],['امْرِئٍ','person'],['مَا نَوَى','what they intended']],
  en:'Actions are only by intentions, and every person will have only what they intended.',
  note:'Before Ramadan comes, decide what you want from it. Not a long list. One honest intention.',
  do:'Write down one thing you want Ramadan to change in you.',
  dua:'May Allah purify your intentions and let every small thing you do today count.'},
 {t:'Seek forgiveness',ar:'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',src:'Sahih al-Bukhari 6307: the Prophet ﷺ sought forgiveness more than seventy times a day',
  w:[['أَسْتَغْفِرُ','I seek forgiveness'],['اللَّهَ','Allah'],['وَأَتُوبُ','and I repent'],['إِلَيْهِ','to Him']],
  en:'I seek the forgiveness of Allah, and I turn to Him in repentance.',
  note:'Planting season starts with clearing the ground. Istighfar pulls out the weeds so the good has room to grow.',
  do:'Say it seventy times today. In traffic, in a queue, while cooking.',
  dua:'May Allah wipe your slate clean and leave only light where the mistakes used to be.'},
 {t:'The first repentance',ar:'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',src:'Quran, Al-A‘raf 7:23',
  w:[['رَبَّنَا','our Lord'],['ظَلَمْنَا','we have wronged'],['أَنفُسَنَا','ourselves'],['تَغْفِرْ','You forgive'],['وَتَرْحَمْنَا','and have mercy on us'],['الْخَاسِرِينَ','the losers']],
  en:'Our Lord, we have wronged ourselves. If You do not forgive us and have mercy on us, we will surely be among the losers.',
  note:'Adam and Hawwa did not make excuses. They named the mistake and turned back. That is the whole method.',
  do:'Think of one habit you want to leave before Ramadan. Name it honestly, just to yourself.',
  dua:'May Allah accept your turning back, the way He accepted theirs.'},
 {t:'Small and steady',ar:'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',src:'Sahih al-Bukhari 6464, Sahih Muslim 783',
  w:[['أَحَبُّ','most beloved'],['الْأَعْمَالِ','of deeds'],['إِلَى اللَّهِ','to Allah'],['أَدْوَمُهَا','the most lasting'],['وَإِنْ قَلَّ','even if small']],
  en:'The deeds most beloved to Allah are the most consistent ones, even if they are small.',
  note:'Do not wait for Ramadan to become a new person overnight. Start something tiny today and keep it.',
  do:'Choose one small daily deed, like two rak‘ahs, one page or one du‘a, and start it today.',
  dua:'May Allah make your small deeds steady and your steady deeds heavy on your scale.'},
 {t:'Ask for knowledge',ar:'رَّبِّ زِدْنِي عِلْمًا',src:'Quran, Ta-Ha 20:114',
  w:[['رَبِّ','my Lord'],['زِدْنِي','increase me'],['عِلْمًا','in knowledge']],
  en:'My Lord, increase me in knowledge.',
  note:'The only thing the Prophet ﷺ was told to ask for more of. Learning Arabic counts. So does understanding what you already recite.',
  do:'Learn the meaning of one du‘a you say every day.',
  dua:'May Allah open your understanding, so the words you recite start speaking back to you.'},
 {t:'Practice fasts',ar:'تُعْرَضُ الْأَعْمَالُ يَوْمَ الِاثْنَيْنِ وَالْخَمِيسِ فَأُحِبُّ أَنْ يُعْرَضَ عَمَلِي وَأَنَا صَائِمٌ',src:'Jami‘ at-Tirmidhi 747',
  w:[['تُعْرَضُ','are presented'],['الْأَعْمَالُ','deeds'],['يَوْمَ الِاثْنَيْنِ','on Monday'],['وَالْخَمِيسِ','and Thursday'],['فَأُحِبُّ','so I love'],['صَائِمٌ','fasting']],
  en:'Deeds are presented on Monday and Thursday, and I love for my deeds to be presented while I am fasting.',
  note:'A Monday or Thursday fast now makes the first days of Ramadan much kinder on the body.',
  do:'If you are able, plan one voluntary fast this week.',
  dua:'May Allah make fasting easy on your body and sweet to your heart.'},
 {t:'Good in both worlds',ar:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',src:'Quran, Al-Baqarah 2:201',
  w:[['آتِنَا','give us'],['الدُّنْيَا','this world'],['حَسَنَةً','good'],['الْآخِرَةِ','the Hereafter'],['وَقِنَا','and protect us'],['النَّارِ','the Fire']],
  en:'Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
  note:'The Prophet ﷺ made this du‘a often. It asks for everything without listing anything.',
  do:'Make this du‘a after every prayer today.',
  dua:'May Allah give you good here, good there, and peace in between.'},
 {t:'Mind the tongue',ar:'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',src:'Sahih al-Bukhari 6018, Sahih Muslim 47',
  w:[['يُؤْمِنُ','believes'],['وَالْيَوْمِ الْآخِرِ','and the Last Day'],['فَلْيَقُلْ','let them say'],['خَيْرًا','good'],['لِيَصْمُتْ','let them stay silent']],
  en:'Whoever believes in Allah and the Last Day, let them speak good or stay silent.',
  note:'Fasting protects the stomach. This hadith protects the mouth. Practise it now, and your Ramadan fast becomes a full fast.',
  do:'Before you say something sharp today, pause for three breaths.',
  dua:'May Allah put sweetness in your words and wisdom in your silences.'},
 {t:'The easiest charity',ar:'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',src:'Jami‘ at-Tirmidhi 1956',
  w:[['تَبَسُّمُكَ','your smile'],['فِي وَجْهِ','in the face'],['أَخِيكَ','of your brother'],['صَدَقَةٌ','charity']],
  en:'Your smile in the face of your brother is charity for you.',
  note:'Not everyone has money to give. Everyone has a face.',
  do:'Smile at three people today, on purpose.',
  dua:'May Allah make your face a comfort to everyone who sees it.'},
 {t:'Keep my heart firm',ar:'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',src:'Jami‘ at-Tirmidhi 2140',
  w:[['يَا مُقَلِّبَ','O Turner'],['الْقُلُوبِ','of hearts'],['ثَبِّتْ','make firm'],['قَلْبِي','my heart'],['دِينِكَ','Your religion']],
  en:'O Turner of hearts, keep my heart firm on Your religion.',
  note:'Hearts change. Motivation comes and goes. This du‘a asks for steadiness on the days you do not feel it.',
  do:'Say it after Fajr and before you sleep.',
  dua:'May Allah hold your heart steady on the days you feel strong, and on the days you do not.'},
 {t:'Ease my task',ar:'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي',src:'Quran, Ta-Ha 20:25–26',
  w:[['اشْرَحْ','expand'],['لِي','for me'],['صَدْرِي','my chest'],['وَيَسِّرْ','and make easy'],['أَمْرِي','my task']],
  en:'My Lord, expand my chest for me, and make my task easy for me.',
  note:'Musa said this before he went to face Pharaoh. Whatever you are facing this week, it is smaller than that.',
  do:'Say it before the hardest task on your list today.',
  dua:'May Allah widen your chest and shrink your worries.'},
 {t:'Help me worship well',ar:'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',src:'Sunan Abi Dawud 1522',
  w:[['أَعِنِّي','help me'],['ذِكْرِكَ','to remember You'],['وَشُكْرِكَ','and to thank You'],['وَحُسْنِ','and the beauty of'],['عِبَادَتِكَ','worshipping You']],
  en:'O Allah, help me to remember You, to thank You, and to worship You well.',
  note:'The Prophet ﷺ told Mu‘adh that he loved him, and then taught him this, to say after every prayer.',
  do:'Add it after each salah today.',
  dua:'May Allah help you love the worship you once found heavy.'},
 {t:'Sins like sea foam',ar:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',src:'Sahih al-Bukhari 6405, Sahih Muslim 2691',
  w:[['سُبْحَانَ','glory be to'],['اللَّهِ','Allah'],['وَبِحَمْدِهِ','and with His praise']],
  en:'Glory be to Allah, and praise be to Him.',
  note:'Whoever says this a hundred times in a day has their sins wiped away, even if they were like the foam of the sea.',
  do:'A hundred times today. It takes about two minutes.',
  dua:'May Allah wash your record as white as sea foam.'},
 {t:'Light on the tongue',ar:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ',src:'Sahih al-Bukhari 6406, Sahih Muslim 2694',
  w:[['سُبْحَانَ اللَّهِ','glory be to Allah'],['وَبِحَمْدِهِ','and His praise'],['الْعَظِيمِ','the Magnificent']],
  en:'Glory be to Allah and praise be to Him. Glory be to Allah, the Magnificent.',
  note:'Two phrases, light on the tongue, heavy on the scale, beloved to the Most Merciful. Halfway through Rajab, this is good company.',
  do:'Say it while you walk anywhere today.',
  dua:'May Allah make your scale heavy with things that felt light.'},
 {t:'Hearts find rest',ar:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',src:'Quran, Ar-Ra‘d 13:28',
  w:[['أَلَا','truly'],['بِذِكْرِ اللَّهِ','in remembering Allah'],['تَطْمَئِنُّ','find rest'],['الْقُلُوبُ','hearts']],
  en:'Truly, in the remembrance of Allah do hearts find rest.',
  note:'Anxious about the month ahead, the bills, the family? The cure is in the verse.',
  do:'Put your phone down for five minutes today, and just remember Allah.',
  dua:'May Allah give your heart a rest that no worry can reach.'},
 {t:'Never lose hope',ar:'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ',src:'Quran, Az-Zumar 39:53',
  w:[['عِبَادِيَ','My servants'],['أَسْرَفُوا','have gone too far'],['أَنفُسِهِمْ','against themselves'],['لَا تَقْنَطُوا','do not despair'],['رَحْمَةِ اللَّهِ','the mercy of Allah']],
  en:'Say, "O My servants who have gone too far against themselves, do not despair of the mercy of Allah."',
  note:'Notice that He still calls them "My servants". However far you think you have drifted, you are still His.',
  do:'Forgive yourself for something old today, and ask Allah to forgive it too.',
  dua:'May Allah’s mercy reach the parts of you that you thought were too far gone.'},
 {t:'For your parents',ar:'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',src:'Quran, Al-Isra 17:24',
  w:[['ارْحَمْهُمَا','have mercy on them both'],['كَمَا','just as'],['رَبَّيَانِي','they raised me'],['صَغِيرًا','when I was small']],
  en:'My Lord, have mercy on them both, as they raised me when I was small.',
  note:'Whether your parents are near, far, or have passed on, this du‘a reaches them.',
  do:'Call or message a parent or an elder today. If they have passed on, give sadaqah in their name.',
  dua:'May Allah reward your parents for every sleepless night they spent on you.'},
 {t:'For your family',ar:'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ',src:'Quran, Al-Furqan 25:74',
  w:[['هَبْ لَنَا','grant us'],['أَزْوَاجِنَا','our spouses'],['وَذُرِّيَّاتِنَا','and our children'],['قُرَّةَ أَعْيُنٍ','the comfort of our eyes']],
  en:'Our Lord, grant us from our spouses and our children the comfort of our eyes.',
  note:'Ramadan is a family month: suhoor at four in the morning, iftar around one table. Start praying for that table now.',
  do:'Make this du‘a for your household, and for the one you hope to have.',
  dua:'May Allah fill your home with people who make your eyes glad.'},
 {t:'Patience and prayer',ar:'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',src:'Quran, Al-Baqarah 2:153',
  w:[['اسْتَعِينُوا','seek help'],['بِالصَّبْرِ','through patience'],['وَالصَّلَاةِ','and prayer'],['مَعَ','with'],['الصَّابِرِينَ','the patient']],
  en:'O you who believe, seek help through patience and prayer. Truly, Allah is with the patient.',
  note:'Fasting is patience you can feel in your body. The training starts with small patience now.',
  do:'Be patient today with one person who usually tests you.',
  dua:'May Allah be with you in every hard minute, and may you feel that He is.'},
 {t:'Ease after hardship',ar:'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',src:'Quran, Ash-Sharh 94:5–6',
  w:[['فَإِنَّ','so truly'],['مَعَ','with'],['الْعُسْرِ','the hardship'],['يُسْرًا','ease']],
  en:'So truly, with hardship comes ease. Truly, with hardship comes ease.',
  note:'He said it twice so you would believe it. Some scholars point out that it is one hardship and two eases.',
  do:'Remember one hard thing that later became easy. Hold on to it when today feels heavy.',
  dua:'May every hardship you carry come with ease folded inside it.'},
 {t:'Prayer protects',ar:'إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ',src:'Quran, Al-‘Ankabut 29:45',
  w:[['الصَّلَاةَ','prayer'],['تَنْهَىٰ','keeps away'],['عَنِ','from'],['الْفَحْشَاءِ','indecency'],['وَالْمُنكَرِ','and wrongdoing']],
  en:'Truly, prayer keeps one away from indecency and wrongdoing.',
  note:'If one prayer slips often, fix that one before Ramadan. For most of us, it is Fajr.',
  do:'Set an alarm for the prayer you miss most, and keep it all week.',
  dua:'May Allah make your salah the strongest part of your day.'},
 {t:'Allah is enough',ar:'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',src:'Quran, Aal ‘Imran 3:173',
  w:[['حَسْبُنَا','enough for us'],['اللَّهُ','is Allah'],['وَنِعْمَ','and how excellent'],['الْوَكِيلُ','a Guardian']],
  en:'Allah is enough for us, and how excellent a Guardian He is.',
  note:'Ibrahim said it in the fire. You can say it in whatever you are facing.',
  do:'Hand one worry to Allah today with these words, and stop rehearsing it.',
  dua:'May Allah be enough for you, so that nothing else feels like too much.'},
 {t:'Gratitude grows',ar:'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',src:'Quran, Ibrahim 14:7',
  w:[['لَئِن','if'],['شَكَرْتُمْ','you are grateful'],['لَأَزِيدَنَّكُمْ','I will surely give you more']],
  en:'If you are grateful, I will surely give you more.',
  note:'Gratitude is the fertiliser of this planting season.',
  do:'Before you sleep, name three blessings from today out loud.',
  dua:'May Allah keep adding to you, and keep you grateful as He does.'},
 {t:'Forgive to be forgiven',ar:'وَلْيَعْفُوا وَلْيَصْفَحُوا ۗ أَلَا تُحِبُّونَ أَن يَغْفِرَ اللَّهُ لَكُمْ',src:'Quran, An-Nur 24:22',
  w:[['وَلْيَعْفُوا','let them pardon'],['وَلْيَصْفَحُوا','and let them overlook'],['أَلَا تُحِبُّونَ','would you not love'],['يَغْفِرَ اللَّهُ','that Allah forgives'],['لَكُمْ','you']],
  en:'Let them pardon and overlook. Would you not love for Allah to forgive you?',
  note:'Do not carry an old grudge into Ramadan. It is heavy, and the month is too precious for it.',
  do:'Forgive one person in your heart today, even if they never apologise.',
  dua:'May Allah forgive you as generously as you forgive others, and more.'},
 {t:'Want good for others',ar:'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',src:'Sahih al-Bukhari 13, Sahih Muslim 45',
  w:[['لَا يُؤْمِنُ','does not truly believe'],['أَحَدُكُمْ','any of you'],['حَتَّى','until'],['يُحِبَّ','he loves'],['لِأَخِيهِ','for his brother'],['لِنَفْسِهِ','for himself']],
  en:'None of you truly believes until he loves for his brother what he loves for himself.',
  note:'When you pray for someone in their absence, an angel says "and the same for you" (Sahih Muslim 2732).',
  do:'Pray for a friend by name today, in secret.',
  dua:'May Allah give you everything you have ever asked for someone else.'},
 {t:'He answers',ar:'وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ',src:'Quran, Ghafir 40:60',
  w:[['رَبُّكُمُ','your Lord'],['ادْعُونِي','call on Me'],['أَسْتَجِبْ','I will answer'],['لَكُمْ','you']],
  en:'And your Lord says, "Call on Me, and I will answer you."',
  note:'Start your Ramadan du‘a list now, so you are ready for the nights when du‘a matters most.',
  do:'Write the first five things on your Ramadan du‘a list.',
  dua:'May Allah answer every du‘a on your list, and the ones you are too shy to write.'},
 {t:'Fix the heart',ar:'أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ وَإِذَا فَسَدَتْ فَسَدَ الْجَسَدُ كُلُّهُ أَلَا وَهِيَ الْقَلْبُ',src:'Sahih al-Bukhari 52, Sahih Muslim 1599',
  w:[['الْجَسَدِ','the body'],['مُضْغَةً','a small piece of flesh'],['صَلَحَتْ','it is sound'],['فَسَدَتْ','it is corrupt'],['كُلُّهُ','all of it'],['الْقَلْبُ','the heart']],
  en:'In the body there is a small piece of flesh. If it is sound, the whole body is sound, and if it is corrupt, the whole body is corrupt. Truly, it is the heart.',
  note:'Everything we have planted this month comes back to the heart.',
  do:'Sit for two minutes and ask yourself honestly: what is my heart attached to?',
  dua:'May Allah soften your heart and keep it sound.'},
 {t:'He is near',ar:'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ',src:'Quran, Al-Baqarah 2:186',
  w:[['سَأَلَكَ','ask you'],['عِبَادِي','My servants'],['قَرِيبٌ','near'],['أُجِيبُ','I answer'],['دَعْوَةَ','the call'],['الدَّاعِ','of the caller']],
  en:'And when My servants ask you about Me, I am near. I answer the call of the caller when he calls on Me.',
  note:'This verse sits right in the middle of the verses about fasting. Allah placed His nearness inside the month of the fast.',
  do:'Tonight, talk to Allah in your own language for a few minutes, the way you would talk to someone close.',
  dua:'May Allah let you feel how near He is.'},
 {t:'What you planted',ar:'فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ',src:'Quran, Az-Zalzalah 99:7',
  w:[['يَعْمَلْ','does'],['مِثْقَالَ','the weight of'],['ذَرَّةٍ','an atom'],['خَيْرًا','good'],['يَرَهُ','will see it']],
  en:'So whoever does an atom’s weight of good will see it.',
  note:'Rajab ends tonight. Every seed you planted this month, however tiny, is recorded. Sha‘ban is for watering them.',
  do:'Look back: which small deed did you keep? Carry it into Sha‘ban.',
  dua:'May Allah let you see every atom of good you did, multiplied.'}
],
8:[
{
"t": "The forgotten month",
"ar": "ذَلِكَ شَهْرٌ يَغْفُلُ النَّاسُ عَنْهُ بَيْنَ رَجَبٍ وَرَمَضَانَ وَهُوَ شَهْرٌ تُرْفَعُ فِيهِ الْأَعْمَالُ إِلَى رَبِّ الْعَالَمِينَ",
"src": "Sunan an-Nasa'i 2357",
"w": [
[
"شَهْرٌ",
"a month"
],
[
"يَغْفُلُ",
"overlook"
],
[
"النَّاسُ",
"people"
],
[
"بَيْنَ",
"between"
],
[
"تُرْفَعُ",
"are raised"
],
[
"الْأَعْمَالُ",
"deeds"
]
],
"en": "That is a month people overlook, between Rajab and Ramadan, and it is a month in which deeds are raised to the Lord of the worlds.",
"note": "Sha‘ban is quiet. Most people are waiting for Ramadan. That is exactly why the Prophet ﷺ paid attention to it.",
"do": "Pick one deed you want raised this month, and do it today.",
"dua": "May Allah raise your deeds this month and find them beautiful."
},
{
"t": "He fasted most of it",
"ar": "مَا رَأَيْتُهُ أَكْثَرَ صِيَامًا مِنْهُ فِي شَعْبَانَ",
"src": "Sahih al-Bukhari 1969, Sahih Muslim 1156",
"w": [
[
"مَا رَأَيْتُهُ",
"I never saw him"
],
[
"أَكْثَرَ",
"more"
],
[
"صِيَامًا",
"fasting"
],
[
"فِي شَعْبَانَ",
"than in Sha‘ban"
]
],
"en": "I never saw him fast more in any month than in Sha‘ban.",
"note": "‘Aishah, may Allah be pleased with her, noticed it. Sha‘ban was the Prophet’s ﷺ warm-up month.",
"do": "If you can, fast one day this week. If you cannot, give the cost of a meal in charity.",
"dua": "May Allah make your warm-up easy and your Ramadan strong."
},
{
"t": "Make up missed fasts",
"ar": "كَانَ يَكُونُ عَلَيَّ الصَّوْمُ مِنْ رَمَضَانَ فَمَا أَسْتَطِيعُ أَنْ أَقْضِيَ إِلَّا فِي شَعْبَانَ",
"src": "Sahih al-Bukhari 1950, Sahih Muslim 1146",
"w": [
[
"عَلَيَّ",
"I owed"
],
[
"الصَّوْمُ",
"fasting"
],
[
"أَسْتَطِيعُ",
"I could"
],
[
"أَقْضِيَ",
"make up"
],
[
"إِلَّا",
"except"
],
[
"فِي شَعْبَانَ",
"in Sha‘ban"
]
],
"en": "I would owe fasts from Ramadan, and I could not make them up except in Sha‘ban.",
"note": "Even ‘Aishah had fasts to make up, and she used Sha‘ban to do it. If you owe days from last Ramadan, this is the month.",
"do": "Count any fasts you still owe, and put the first make-up day on your calendar.",
"dua": "May Allah accept every fast you owe and every fast you give."
},
{
"t": "Your Quran will speak for you",
"ar": "اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لِأَصْحَابِهِ",
"src": "Sahih Muslim 804",
"w": [
[
"اقْرَءُوا",
"read"
],
[
"الْقُرْآنَ",
"the Quran"
],
[
"يَأْتِي",
"it will come"
],
[
"يَوْمَ الْقِيَامَةِ",
"on the Day of Resurrection"
],
[
"شَفِيعًا",
"as an intercessor"
],
[
"لِأَصْحَابِهِ",
"for its companions"
]
],
"en": "Read the Quran, for it will come on the Day of Resurrection as an intercessor for its companions.",
"note": "Sha‘ban is the month for watering. The Quran is the water. Start a small daily portion now, so Ramadan is not a cold start.",
"do": "Read one page of Quran today, and the same tomorrow.",
"dua": "May the Quran know you as a friend, and speak for you when you need it most."
},
{
"t": "Ten for every letter",
"ar": "مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا",
"src": "Jami‘ at-Tirmidhi 2910",
"w": [
[
"قَرَأَ",
"reads"
],
[
"حَرْفًا",
"a letter"
],
[
"كِتَابِ اللَّهِ",
"the Book of Allah"
],
[
"حَسَنَةٌ",
"a good deed"
],
[
"بِعَشْرِ",
"by ten"
],
[
"أَمْثَالِهَا",
"like it"
]
],
"en": "Whoever reads a letter from the Book of Allah has a good deed for it, and a good deed is multiplied by ten.",
"note": "Alif Lam Mim is three letters, the Prophet ﷺ said, not one. Every letter you read is counted.",
"do": "Read Surat al-Ikhlas slowly three times, and enjoy the arithmetic.",
"dua": "May Allah count every letter you read, and multiply it beyond counting."
},
{
"t": "Two rewards for the struggler",
"ar": "وَالَّذِي يَقْرَأُ الْقُرْآنَ وَيَتَتَعْتَعُ فِيهِ وَهُوَ عَلَيْهِ شَاقٌّ لَهُ أَجْرَانِ",
"src": "Sahih Muslim 798",
"w": [
[
"يَقْرَأُ",
"reads"
],
[
"وَيَتَتَعْتَعُ",
"and stumbles"
],
[
"شَاقٌّ",
"difficult"
],
[
"لَهُ",
"for him"
],
[
"أَجْرَانِ",
"two rewards"
]
],
"en": "The one who reads the Quran and stumbles over it, finding it difficult, will have two rewards.",
"note": "If you are still learning to read Arabic smoothly, this hadith is for you. The struggle itself is rewarded.",
"do": "Practise one verse you find hard to pronounce. Say it slowly, five times.",
"dua": "May Allah reward every stumble, and turn it into fluency."
},
{
"t": "The best of you",
"ar": "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
"src": "Sahih al-Bukhari 5027",
"w": [
[
"خَيْرُكُمْ",
"the best of you"
],
[
"مَنْ",
"whoever"
],
[
"تَعَلَّمَ",
"learns"
],
[
"وَعَلَّمَهُ",
"and teaches it"
]
],
"en": "The best of you are those who learn the Quran and teach it.",
"note": "Teaching does not need a classroom. One verse explained to a child or a friend counts.",
"do": "Teach someone the meaning of one short du‘a today.",
"dua": "May Allah make you among the best, a learner and a teacher."
},
{
"t": "Reflect on it",
"ar": "أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ",
"src": "Quran, Muhammad 47:24",
"w": [
[
"أَفَلَا",
"do they not"
],
[
"يَتَدَبَّرُونَ",
"reflect on"
],
[
"الْقُرْآنَ",
"the Quran"
]
],
"en": "Do they not reflect on the Quran?",
"note": "Reading fast is good. Understanding one verse deeply is also good. This month, try both.",
"do": "Pick one verse you love and read its meaning. Sit with it for a minute.",
"dua": "May Allah open the meanings of His words to your heart."
},
{
"t": "The best prayer after the obligatory",
"ar": "أَفْضَلُ الصَّلَاةِ بَعْدَ الْفَرِيضَةِ صَلَاةُ اللَّيْلِ",
"src": "Sahih Muslim 1163",
"w": [
[
"أَفْضَلُ",
"the best"
],
[
"الصَّلَاةِ",
"prayer"
],
[
"بَعْدَ",
"after"
],
[
"الْفَرِيضَةِ",
"the obligatory"
],
[
"صَلَاةُ اللَّيْلِ",
"the night prayer"
]
],
"en": "The best prayer after the obligatory prayers is the night prayer.",
"note": "Taraweeh is long. A body that has never prayed at night gets tired fast. Start small now.",
"do": "Pray two rak‘ahs before you sleep tonight.",
"dua": "May Allah make the night your friend and your prayer your rest."
},
{
"t": "Who is calling Me?",
"ar": "مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ مَنْ يَسْأَلُنِي فَأُعْطِيَهُ مَنْ يَسْتَغْفِرُنِي فَأَغْفِرَ لَهُ",
"src": "Sahih al-Bukhari 1145, Sahih Muslim 758",
"w": [
[
"يَدْعُونِي",
"calls on Me"
],
[
"فَأَسْتَجِيبَ",
"so I answer"
],
[
"يَسْأَلُنِي",
"asks Me"
],
[
"فَأُعْطِيَهُ",
"so I give him"
],
[
"يَسْتَغْفِرُنِي",
"seeks My forgiveness"
],
[
"فَأَغْفِرَ",
"so I forgive"
]
],
"en": "Who is calling on Me, so that I may answer him? Who is asking of Me, so that I may give him? Who is seeking My forgiveness, so that I may forgive him?",
"note": "In the last third of every night, Allah descends to the lowest heaven and asks this. Every night, not only in Ramadan.",
"do": "Once this week, wake ten minutes before Fajr and make du‘a.",
"dua": "May Allah find you awake when He asks, and answer everything you bring Him."
},
{
"t": "Keep family ties",
"ar": "مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ وَيُنْسَأَ لَهُ فِي أَثَرِهِ فَلْيَصِلْ رَحِمَهُ",
"src": "Sahih al-Bukhari 5986, Sahih Muslim 2557",
"w": [
[
"أَحَبَّ",
"loves"
],
[
"يُبْسَطَ",
"to be expanded"
],
[
"رِزْقِهِ",
"his provision"
],
[
"أَثَرِهِ",
"his life"
],
[
"فَلْيَصِلْ",
"let him keep ties with"
],
[
"رَحِمَهُ",
"his relatives"
]
],
"en": "Whoever would love his provision to be expanded and his life to be extended, let him keep ties with his relatives.",
"note": "Is there a cousin, an aunt or a sibling you have not spoken to in a while? Ramadan is sweeter without that distance.",
"do": "Message one relative you have drifted from. Just a greeting.",
"dua": "May Allah bless your provision and your years, and mend the ties that frayed."
},
{
"t": "Charity never shrinks wealth",
"ar": "مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ",
"src": "Sahih Muslim 2588",
"w": [
[
"مَا نَقَصَتْ",
"never decreased"
],
[
"صَدَقَةٌ",
"charity"
],
[
"مِنْ مَالٍ",
"any wealth"
]
],
"en": "Charity never decreases wealth.",
"note": "It feels like subtraction. It is not. That is Allah’s maths, and His maths is never wrong.",
"do": "Give something today, however small, quietly.",
"dua": "May Allah return every coin you give, multiplied and blessed."
},
{
"t": "Heavy on the scale",
"ar": "مَا مِنْ شَيْءٍ أَثْقَلُ فِي الْمِيزَانِ مِنْ حُسْنِ الْخُلُقِ",
"src": "Jami‘ at-Tirmidhi 2002, Sunan Abi Dawud 4799",
"w": [
[
"مِنْ شَيْءٍ",
"nothing"
],
[
"أَثْقَلُ",
"heavier"
],
[
"الْمِيزَانِ",
"the scale"
],
[
"حُسْنِ",
"beauty of"
],
[
"الْخُلُقِ",
"character"
]
],
"en": "Nothing is heavier on the scale than good character.",
"note": "Hunger makes tempers short. Working on your character now protects your fasts later.",
"do": "Be extra gentle today with someone who is usually difficult.",
"dua": "May Allah beautify your character as He beautified your form."
},
{
"t": "He looks at hearts",
"ar": "إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ",
"src": "Sahih Muslim 2564",
"w": [
[
"لَا يَنْظُرُ",
"does not look"
],
[
"صُوَرِكُمْ",
"your appearance"
],
[
"وَأَمْوَالِكُمْ",
"and your wealth"
],
[
"قُلُوبِكُمْ",
"your hearts"
],
[
"وَأَعْمَالِكُمْ",
"and your deeds"
]
],
"en": "Allah does not look at your appearance or your wealth, but He looks at your hearts and your deeds.",
"note": "Not your outfit for Eid, not the size of your iftar table. Your heart and what you do.",
"do": "Do one good deed today that no one will ever see.",
"dua": "May Allah look at your heart and be pleased with what He finds."
},
{
"t": "As if you see Him",
"ar": "أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ",
"src": "Sahih Muslim 8",
"w": [
[
"تَعْبُدَ",
"you worship"
],
[
"كَأَنَّكَ",
"as though you"
],
[
"تَرَاهُ",
"see Him"
],
[
"فَإِنْ لَمْ",
"and if not"
],
[
"يَرَاكَ",
"He sees you"
]
],
"en": "That you worship Allah as though you see Him, and if you do not see Him, He surely sees you.",
"note": "This is ihsan, the highest level of worship. Halfway through Sha‘ban, try one prayer with this in mind.",
"do": "Pray one salah today slowly, as if it were your last.",
"dua": "May Allah grant you a prayer so present that the world goes quiet."
},
{
"t": "Remember Him often",
"ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا",
"src": "Quran, Al-Ahzab 33:41",
"w": [
[
"آمَنُوا",
"believe"
],
[
"اذْكُرُوا",
"remember"
],
[
"اللَّهَ",
"Allah"
],
[
"ذِكْرًا",
"with remembrance"
],
[
"كَثِيرًا",
"much"
]
],
"en": "O you who believe, remember Allah with much remembrance.",
"note": "Fasting days have long quiet stretches. Dhikr fills them with light instead of hunger.",
"do": "Choose one dhikr and pair it with a daily habit, like brushing your teeth.",
"dua": "May your tongue stay moist with His remembrance."
},
{
"t": "Guidance and contentment",
"ar": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",
"src": "Sahih Muslim 2721",
"w": [
[
"أَسْأَلُكَ",
"I ask You"
],
[
"الْهُدَى",
"guidance"
],
[
"وَالتُّقَى",
"and piety"
],
[
"وَالْعَفَافَ",
"and chastity"
],
[
"وَالْغِنَى",
"and contentment"
]
],
"en": "O Allah, I ask You for guidance, piety, chastity and self-sufficiency.",
"note": "Four words that cover a whole life. The Prophet ﷺ made this du‘a regularly.",
"do": "Add this du‘a to your Ramadan list today.",
"dua": "May Allah give you all four, and the gratitude to keep them."
},
{
"t": "Fasting is a shield",
"ar": "الصِّيَامُ جُنَّةٌ",
"src": "Sahih al-Bukhari 1894",
"w": [
[
"الصِّيَامُ",
"fasting"
],
[
"جُنَّةٌ",
"is a shield"
]
],
"en": "Fasting is a shield.",
"note": "A shield against sin, against anger, against the Fire. Two words, a whole defence system.",
"do": "Think of one thing you want Ramadan to shield you from. Write it on your du‘a list.",
"dua": "May Allah make your fasts a shield around everything you love."
},
{
"t": "Fasting is for Me",
"ar": "كُلُّ عَمَلِ ابْنِ آدَمَ لَهُ إِلَّا الصِّيَامَ فَإِنَّهُ لِي وَأَنَا أَجْزِي بِهِ",
"src": "Sahih al-Bukhari 1904, Sahih Muslim 1151",
"w": [
[
"كُلُّ",
"every"
],
[
"عَمَلِ",
"deed"
],
[
"ابْنِ آدَمَ",
"of the son of Adam"
],
[
"إِلَّا",
"except"
],
[
"الصِّيَامَ",
"fasting"
],
[
"لِي",
"is for Me"
],
[
"أَجْزِي",
"I reward"
]
],
"en": "Every deed of the son of Adam is for himself, except fasting. It is for Me, and I will reward it.",
"note": "Allah did not give a number for the reward of fasting. He kept it for Himself to decide.",
"do": "Make your intention for Ramadan out loud today: I will fast for You alone.",
"dua": "May Allah reward your fasts with something you cannot imagine."
},
{
"t": "Sweeter than musk",
"ar": "لَخُلُوفُ فَمِ الصَّائِمِ أَطْيَبُ عِنْدَ اللَّهِ مِنْ رِيحِ الْمِسْكِ",
"src": "Sahih al-Bukhari 1894",
"w": [
[
"لَخُلُوفُ",
"the breath"
],
[
"فَمِ",
"of the mouth"
],
[
"الصَّائِمِ",
"of the fasting person"
],
[
"أَطْيَبُ",
"is sweeter"
],
[
"عِنْدَ اللَّهِ",
"to Allah"
],
[
"الْمِسْكِ",
"musk"
]
],
"en": "The breath of the fasting person is sweeter to Allah than the scent of musk.",
"note": "To people, it is just fasting breath. To Allah, it is perfume. Perspective is everything.",
"do": "Let one small inconvenience today be for Allah, and do not complain about it.",
"dua": "May Allah love every tired, thirsty moment of your fast."
},
{
"t": "Trust Him",
"ar": "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
"src": "Quran, At-Talaq 65:3",
"w": [
[
"يَتَوَكَّلْ",
"relies"
],
[
"عَلَى اللَّهِ",
"on Allah"
],
[
"فَهُوَ",
"then He"
],
[
"حَسْبُهُ",
"is enough for him"
]
],
"en": "Whoever relies on Allah, He is enough for him.",
"note": "Worried about fasting with work, with children, with exams? Plan well, then leave the rest to Him.",
"do": "Name one Ramadan worry, then say this verse over it.",
"dua": "May Allah carry what you cannot, and make your load light."
},
{
"t": "Two blessings people waste",
"ar": "نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ الصِّحَّةُ وَالْفَرَاغُ",
"src": "Sahih al-Bukhari 6412",
"w": [
[
"نِعْمَتَانِ",
"two blessings"
],
[
"مَغْبُونٌ",
"cheated"
],
[
"كَثِيرٌ",
"many"
],
[
"النَّاسِ",
"people"
],
[
"الصِّحَّةُ",
"health"
],
[
"وَالْفَرَاغُ",
"and free time"
]
],
"en": "There are two blessings that many people lose out on: health and free time.",
"note": "Ramadan hours go fast. Plan them now, while you have the health and the time to plan.",
"do": "Sketch your Ramadan day: when you will read, pray, rest and cook.",
"dua": "May Allah bless your health and your time, and let you spend both well."
},
{
"t": "Remember Me, I remember you",
"ar": "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
"src": "Quran, Al-Baqarah 2:152",
"w": [
[
"فَاذْكُرُونِي",
"so remember Me"
],
[
"أَذْكُرْكُمْ",
"I will remember you"
],
[
"وَاشْكُرُوا",
"and be grateful"
],
[
"لِي",
"to Me"
],
[
"وَلَا تَكْفُرُونِ",
"and do not deny Me"
]
],
"en": "So remember Me, and I will remember you. Be grateful to Me, and do not be ungrateful.",
"note": "Imagine the Lord of everything mentioning your name. That is the deal.",
"do": "Say a quiet alhamdulillah for three specific things today.",
"dua": "May Allah remember you in the best of gatherings."
},
{
"t": "Race to forgiveness",
"ar": "وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ مِّن رَّبِّكُمْ وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ",
"src": "Quran, Aal ‘Imran 3:133",
"w": [
[
"وَسَارِعُوا",
"and hasten"
],
[
"مَغْفِرَةٍ",
"forgiveness"
],
[
"رَبِّكُمْ",
"your Lord"
],
[
"وَجَنَّةٍ",
"and a garden"
],
[
"عَرْضُهَا",
"whose width is"
],
[
"السَّمَاوَاتُ وَالْأَرْضُ",
"the heavens and the earth"
]
],
"en": "And hasten to forgiveness from your Lord and a garden as wide as the heavens and the earth.",
"note": "Not walk. Hasten. Ramadan is a few days away, and the race is about to start.",
"do": "Do one good deed today the moment you think of it. No delay.",
"dua": "May Allah let you reach the finish line with a full basket."
},
{
"t": "A fast for the whole body",
"ar": "مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالْعَمَلَ بِهِ فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ",
"src": "Sahih al-Bukhari 1903",
"w": [
[
"لَمْ يَدَعْ",
"does not give up"
],
[
"قَوْلَ",
"speaking"
],
[
"الزُّورِ",
"falsehood"
],
[
"حَاجَةٌ",
"need"
],
[
"طَعَامَهُ",
"his food"
],
[
"وَشَرَابَهُ",
"and his drink"
]
],
"en": "Whoever does not give up false speech and acting on it, Allah has no need for him to give up his food and drink.",
"note": "A fast is more than an empty stomach. The tongue, the eyes and the temper fast too.",
"do": "Choose one thing your tongue will fast from this Ramadan.",
"dua": "May Allah make your whole self fast, and accept all of it."
},
{
"t": "Blessing in suhoor",
"ar": "تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً",
"src": "Sahih al-Bukhari 1923, Sahih Muslim 1095",
"w": [
[
"تَسَحَّرُوا",
"eat suhoor"
],
[
"فَإِنَّ",
"for indeed"
],
[
"فِي السَّحُورِ",
"in suhoor"
],
[
"بَرَكَةً",
"there is blessing"
]
],
"en": "Eat suhoor, for in suhoor there is blessing.",
"note": "Even a date and a glass of water count. Do not skip it to sleep longer.",
"do": "Plan your first three suhoor meals now, and stock up on dates.",
"dua": "May Allah bless your suhoor and let it carry you through the day."
},
{
"t": "Hurry to break the fast",
"ar": "لَا يَزَالُ النَّاسُ بِخَيْرٍ مَا عَجَّلُوا الْفِطْرَ",
"src": "Sahih al-Bukhari 1957, Sahih Muslim 1098",
"w": [
[
"لَا يَزَالُ",
"will remain"
],
[
"النَّاسُ",
"people"
],
[
"بِخَيْرٍ",
"in goodness"
],
[
"مَا عَجَّلُوا",
"as long as they hasten"
],
[
"الْفِطْرَ",
"breaking the fast"
]
],
"en": "People will remain in goodness as long as they hasten to break the fast.",
"note": "When the sun sets, eat. Do not delay it to look extra pious. The sunnah is to hurry.",
"do": "Learn the exact sunset time for your city on the first day of Ramadan.",
"dua": "May every iftar you eat be blessed, and every hunger end in joy."
},
{
"t": "Do not jump the gun",
"ar": "لَا يَتَقَدَّمَنَّ أَحَدُكُمْ رَمَضَانَ بِصَوْمِ يَوْمٍ أَوْ يَوْمَيْنِ",
"src": "Sahih al-Bukhari 1914, Sahih Muslim 1082",
"w": [
[
"لَا يَتَقَدَّمَنَّ",
"let none precede"
],
[
"أَحَدُكُمْ",
"any of you"
],
[
"رَمَضَانَ",
"Ramadan"
],
[
"بِصَوْمِ",
"by fasting"
],
[
"يَوْمٍ أَوْ يَوْمَيْنِ",
"a day or two"
]
],
"en": "None of you should fast a day or two before Ramadan.",
"note": "The Prophet ﷺ taught a clear start: wait for the month, unless it is a fast you already keep regularly.",
"do": "Rest your body today and tomorrow. Eat well and sleep early.",
"dua": "May Allah bring you to Ramadan rested, ready and well."
},
{
"t": "When you see the crescent",
"ar": "اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْيُمْنِ وَالْإِيمَانِ وَالسَّلَامَةِ وَالْإِسْلَامِ رَبِّي وَرَبُّكَ اللَّهُ",
"src": "Jami‘ at-Tirmidhi 3451",
"w": [
[
"أَهِلَّهُ",
"bring it over"
],
[
"عَلَيْنَا",
"us"
],
[
"بِالْيُمْنِ",
"with blessing"
],
[
"وَالْإِيمَانِ",
"and faith"
],
[
"وَالسَّلَامَةِ",
"and safety"
],
[
"رَبِّي وَرَبُّكَ",
"my Lord and your Lord"
]
],
"en": "O Allah, bring it over us with blessing and faith, safety and Islam. My Lord and your Lord is Allah.",
"note": "The Prophet ﷺ said this when he saw a new moon. Tonight or tomorrow night, the Ramadan crescent may appear.",
"do": "Look for the moon tonight, or follow your local announcement, and say this du‘a.",
"dua": "May Allah let you see the crescent, and see the whole month through in health and faith."
},
{
"t": "Fasting is prescribed",
"ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
"src": "Quran, Al-Baqarah 2:183",
"w": [
[
"كُتِبَ",
"is prescribed"
],
[
"عَلَيْكُمُ",
"for you"
],
[
"الصِّيَامُ",
"fasting"
],
[
"كَمَا",
"as"
],
[
"مِن قَبْلِكُمْ",
"before you"
],
[
"تَتَّقُونَ",
"you become mindful"
]
],
"en": "O you who believe, fasting is prescribed for you as it was prescribed for those before you, so that you may become mindful of Allah.",
"note": "The goal is in the last word: taqwa, being mindful of Allah. Hunger is only the method.",
"do": "Write your Ramadan goal in one sentence, beginning with: This Ramadan I want to be...",
"dua": "May Allah make this Ramadan the one where your heart truly changes."
}
],
9:[
{
"t": "The month of the Quran",
"ar": "شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ",
"src": "Quran, Al-Baqarah 2:185",
"w": [
[
"شَهْرُ",
"the month of"
],
[
"رَمَضَانَ",
"Ramadan"
],
[
"أُنزِلَ",
"was revealed"
],
[
"فِيهِ",
"in it"
],
[
"الْقُرْآنُ",
"the Quran"
],
[
"هُدًى",
"guidance"
],
[
"لِلنَّاسِ",
"for people"
]
],
"en": "The month of Ramadan is the one in which the Quran was revealed, as guidance for people.",
"note": "Ramadan Mubarak. The harvest begins. Everything you planted in Rajab and watered in Sha‘ban starts to grow now.",
"do": "Set your daily Quran portion for the month and read today’s.",
"dua": "May Allah make this the most blessed Ramadan of your life."
},
{
"t": "Faith and hope",
"ar": "مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
"src": "Sahih al-Bukhari 38, Sahih Muslim 760",
"w": [
[
"صَامَ",
"fasts"
],
[
"إِيمَانًا",
"with faith"
],
[
"وَاحْتِسَابًا",
"and hoping for reward"
],
[
"غُفِرَ",
"is forgiven"
],
[
"مَا تَقَدَّمَ",
"what came before"
],
[
"ذَنْبِهِ",
"of his sins"
]
],
"en": "Whoever fasts Ramadan with faith and hoping for reward will have his past sins forgiven.",
"note": "Two conditions: believe it, and hope for it. You are not fasting out of habit. You are fasting toward something.",
"do": "Before suhoor tomorrow, renew your intention in your own words.",
"dua": "May Allah forgive everything behind you and light everything ahead."
},
{
"t": "The gates are open",
"ar": "إِذَا جَاءَ رَمَضَانُ فُتِّحَتْ أَبْوَابُ الْجَنَّةِ وَغُلِّقَتْ أَبْوَابُ النَّارِ وَصُفِّدَتِ الشَّيَاطِينُ",
"src": "Sahih al-Bukhari 1899, Sahih Muslim 1079",
"w": [
[
"جَاءَ",
"comes"
],
[
"فُتِّحَتْ",
"are opened"
],
[
"أَبْوَابُ",
"the gates of"
],
[
"الْجَنَّةِ",
"Paradise"
],
[
"وَغُلِّقَتْ",
"and are closed"
],
[
"وَصُفِّدَتِ",
"and are chained"
],
[
"الشَّيَاطِينُ",
"the devils"
]
],
"en": "When Ramadan comes, the gates of Paradise are opened, the gates of the Fire are closed, and the devils are chained.",
"note": "If you still struggle with a bad habit this month, it is not the devil. It is the habit. Which means you can change it.",
"do": "Notice one habit that showed up today, and decide what replaces it tomorrow.",
"dua": "May Allah keep the gates of Paradise open for you long after Ramadan."
},
{
"t": "Two joys",
"ar": "لِلصَّائِمِ فَرْحَتَانِ فَرْحَةٌ عِنْدَ فِطْرِهِ وَفَرْحَةٌ عِنْدَ لِقَاءِ رَبِّهِ",
"src": "Sahih al-Bukhari 1904, Sahih Muslim 1151",
"w": [
[
"لِلصَّائِمِ",
"the fasting person has"
],
[
"فَرْحَتَانِ",
"two joys"
],
[
"عِنْدَ فِطْرِهِ",
"when breaking the fast"
],
[
"لِقَاءِ",
"meeting"
],
[
"رَبِّهِ",
"his Lord"
]
],
"en": "The fasting person has two joys: a joy when breaking the fast, and a joy when meeting his Lord.",
"note": "That first sip of water at sunset is a joy Allah promised you. Enjoy it fully.",
"do": "At iftar today, pause before the first sip and thank Allah for it.",
"dua": "May Allah give you the first joy every evening, and the second joy forever."
},
{
"t": "The iftar du‘a",
"ar": "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ",
"src": "Sunan Abi Dawud 2357",
"w": [
[
"ذَهَبَ",
"has gone"
],
[
"الظَّمَأُ",
"the thirst"
],
[
"وَابْتَلَّتِ",
"and are moistened"
],
[
"الْعُرُوقُ",
"the veins"
],
[
"وَثَبَتَ",
"and is confirmed"
],
[
"الْأَجْرُ",
"the reward"
]
],
"en": "The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills.",
"note": "Al-ajr, the reward, is the same root as the taxi fare in Qul. Allah’s fare is always fair.",
"do": "Say this du‘a after your first sip at iftar today.",
"dua": "May your thirst always end in reward."
},
{
"t": "Feed a fasting person",
"ar": "مَنْ فَطَّرَ صَائِمًا كَانَ لَهُ مِثْلُ أَجْرِهِ",
"src": "Jami‘ at-Tirmidhi 807",
"w": [
[
"فَطَّرَ",
"gives iftar to"
],
[
"صَائِمًا",
"a fasting person"
],
[
"مِثْلُ",
"the same as"
],
[
"أَجْرِهِ",
"his reward"
]
],
"en": "Whoever gives iftar to a fasting person will have a reward like his.",
"note": "Even dates and water count. Double your reward without doubling your hunger.",
"do": "Give iftar to someone today, even if it is just dates.",
"dua": "May Allah fill your table and the tables you fill."
},
{
"t": "Standing at night",
"ar": "مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
"src": "Sahih al-Bukhari 37, Sahih Muslim 759",
"w": [
[
"قَامَ",
"stands in prayer"
],
[
"رَمَضَانَ",
"in Ramadan"
],
[
"إِيمَانًا",
"with faith"
],
[
"وَاحْتِسَابًا",
"and hoping for reward"
],
[
"غُفِرَ",
"is forgiven"
]
],
"en": "Whoever stands in prayer during Ramadan with faith and hoping for reward will have his past sins forgiven.",
"note": "Taraweeh, two rak‘ahs, whatever you can manage. Standing at night counts.",
"do": "Pray at least two rak‘ahs of night prayer tonight, at home or in the masjid.",
"dua": "May Allah accept your nights and make them light on your feet."
},
{
"t": "The most generous",
"ar": "كَانَ رَسُولُ اللَّهِ ﷺ أَجْوَدَ النَّاسِ وَكَانَ أَجْوَدُ مَا يَكُونُ فِي رَمَضَانَ",
"src": "Sahih al-Bukhari 6, Sahih Muslim 2308",
"w": [
[
"أَجْوَدَ",
"most generous"
],
[
"النَّاسِ",
"of people"
],
[
"مَا يَكُونُ",
"he ever was"
],
[
"فِي رَمَضَانَ",
"in Ramadan"
]
],
"en": "The Messenger of Allah ﷺ was the most generous of people, and he was most generous of all in Ramadan.",
"note": "Generosity is not only money. Time, patience, a lift to the masjid, a shared meal.",
"do": "Be generous in one new way today.",
"dua": "May Allah make you generous, and be more generous to you."
},
{
"t": "The gate called Ar-Rayyan",
"ar": "إِنَّ فِي الْجَنَّةِ بَابًا يُقَالُ لَهُ الرَّيَّانُ يَدْخُلُ مِنْهُ الصَّائِمُونَ",
"src": "Sahih al-Bukhari 1896, Sahih Muslim 1152",
"w": [
[
"فِي الْجَنَّةِ",
"in Paradise"
],
[
"بَابًا",
"a gate"
],
[
"يُقَالُ لَهُ",
"called"
],
[
"الرَّيَّانُ",
"Ar-Rayyan"
],
[
"يَدْخُلُ",
"enter"
],
[
"الصَّائِمُونَ",
"those who fast"
]
],
"en": "In Paradise there is a gate called Ar-Rayyan, through which those who fast will enter.",
"note": "Ar-Rayyan comes from a root about quenching thirst. The thirsty enter through the gate of no more thirst.",
"do": "When you feel thirsty today, remember the gate.",
"dua": "May Allah call your name at Ar-Rayyan."
},
{
"t": "I am fasting",
"ar": "فَإِنْ سَابَّهُ أَحَدٌ أَوْ قَاتَلَهُ فَلْيَقُلْ إِنِّي امْرُؤٌ صَائِمٌ",
"src": "Sahih al-Bukhari 1904",
"w": [
[
"سَابَّهُ",
"insults him"
],
[
"أَحَدٌ",
"someone"
],
[
"قَاتَلَهُ",
"fights him"
],
[
"فَلْيَقُلْ",
"let him say"
],
[
"إِنِّي",
"I am"
],
[
"صَائِمٌ",
"fasting"
]
],
"en": "If someone insults him or fights him, let him say: I am fasting.",
"note": "Three words that end arguments. Use them generously this month. On yourself first.",
"do": "If you feel angry today, say these words, in Arabic or in English.",
"dua": "May Allah grant you calm that no one can provoke."
},
{
"t": "A du‘a that is not refused",
"ar": "ثَلَاثَةٌ لَا تُرَدُّ دَعْوَتُهُمُ الصَّائِمُ حَتَّى يُفْطِرَ",
"src": "Jami‘ at-Tirmidhi 3598",
"w": [
[
"ثَلَاثَةٌ",
"three people"
],
[
"لَا تُرَدُّ",
"are not refused"
],
[
"دَعْوَتُهُمُ",
"their du‘a"
],
[
"الصَّائِمُ",
"the fasting person"
],
[
"حَتَّى",
"until"
],
[
"يُفْطِرَ",
"he breaks his fast"
]
],
"en": "Three people’s du‘a is not refused, and one of them is the fasting person until he breaks his fast.",
"note": "The minutes before iftar, when the table is set and you are waiting, are golden. Spend them asking.",
"do": "Put your phone away ten minutes before iftar and make du‘a.",
"dua": "May Allah answer you before you even finish asking."
},
{
"t": "Allah fed you",
"ar": "مَنْ نَسِيَ وَهُوَ صَائِمٌ فَأَكَلَ أَوْ شَرِبَ فَلْيُتِمَّ صَوْمَهُ فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ",
"src": "Sahih al-Bukhari 1933, Sahih Muslim 1155",
"w": [
[
"نَسِيَ",
"forgets"
],
[
"فَأَكَلَ",
"and eats"
],
[
"أَوْ شَرِبَ",
"or drinks"
],
[
"فَلْيُتِمَّ",
"let him complete"
],
[
"صَوْمَهُ",
"his fast"
],
[
"أَطْعَمَهُ",
"fed him"
],
[
"وَسَقَاهُ",
"and gave him drink"
]
],
"en": "Whoever forgets while fasting and eats or drinks, let him complete his fast, for it was Allah who fed him and gave him drink.",
"note": "Ate a biscuit by mistake? Your fast is fine. Allah is kinder to you than you are to yourself.",
"do": "Be gentle with yourself today about one mistake.",
"dua": "May Allah’s gentleness meet you in every slip."
},
{
"t": "Allah wants ease",
"ar": "يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ",
"src": "Quran, Al-Baqarah 2:185",
"w": [
[
"يُرِيدُ",
"wants"
],
[
"بِكُمُ",
"for you"
],
[
"الْيُسْرَ",
"ease"
],
[
"وَلَا يُرِيدُ",
"and does not want"
],
[
"الْعُسْرَ",
"hardship"
]
],
"en": "Allah wants ease for you, and He does not want hardship for you.",
"note": "If you are sick, travelling, pregnant or nursing, the concessions are a mercy, not a failure.",
"do": "If you are struggling, ask someone knowledgeable what concession applies to you.",
"dua": "May Allah make every part of this month easy on you."
},
{
"t": "The straightest way",
"ar": "إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ",
"src": "Quran, Al-Isra 17:9",
"w": [
[
"هَٰذَا",
"this"
],
[
"الْقُرْآنَ",
"Quran"
],
[
"يَهْدِي",
"guides"
],
[
"لِلَّتِي",
"to that which"
],
[
"أَقْوَمُ",
"is most upright"
]
],
"en": "Indeed, this Quran guides to what is most upright.",
"note": "Lost about a decision? Read with a question in your heart. The Quran has a way of answering.",
"do": "Read today’s portion with one question you are carrying.",
"dua": "May the Quran guide your every step."
},
{
"t": "Guide us",
"ar": "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
"src": "Quran, Al-Fatihah 1:6",
"w": [
[
"اهْدِنَا",
"guide us"
],
[
"الصِّرَاطَ",
"to the path"
],
[
"الْمُسْتَقِيمَ",
"the straight"
]
],
"en": "Guide us to the straight path.",
"note": "Halfway through Ramadan. You have said this at least seventeen times a day, every day. Mean it once, slowly.",
"do": "In one prayer today, say al-Fatihah slowly and feel each line.",
"dua": "May Allah keep you on the path He loves, all the way home."
},
{
"t": "Studying with Jibril",
"ar": "وَكَانَ يَلْقَاهُ فِي كُلِّ لَيْلَةٍ مِنْ رَمَضَانَ فَيُدَارِسُهُ الْقُرْآنَ",
"src": "Sahih al-Bukhari 6",
"w": [
[
"يَلْقَاهُ",
"he would meet him"
],
[
"كُلِّ لَيْلَةٍ",
"every night"
],
[
"مِنْ رَمَضَانَ",
"of Ramadan"
],
[
"فَيُدَارِسُهُ",
"and study with him"
],
[
"الْقُرْآنَ",
"the Quran"
]
],
"en": "Jibril would meet him every night of Ramadan and study the Quran with him.",
"note": "Even the Prophet ﷺ had a Quran study partner. Find yours.",
"do": "Read or discuss one verse today with someone else.",
"dua": "May Allah send you good company in His Book."
},
{
"t": "Badr",
"ar": "وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنتُمْ أَذِلَّةٌ",
"src": "Quran, Aal ‘Imran 3:123",
"w": [
[
"نَصَرَكُمُ",
"helped you"
],
[
"اللَّهُ",
"Allah"
],
[
"بِبَدْرٍ",
"at Badr"
],
[
"وَأَنتُمْ",
"while you were"
],
[
"أَذِلَّةٌ",
"few and weak"
]
],
"en": "Allah already helped you at Badr, when you were few and weak.",
"note": "The Battle of Badr took place on the 17th of Ramadan. A small, fasting army, and Allah’s help.",
"do": "Think of a time Allah helped you when you felt weak. Thank Him for it.",
"dua": "May Allah help you in every battle you are fighting quietly."
},
{
"t": "The merciful are shown mercy",
"ar": "الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَٰنُ",
"src": "Sunan Abi Dawud 4941, Jami‘ at-Tirmidhi 1924",
"w": [
[
"الرَّاحِمُونَ",
"the merciful"
],
[
"يَرْحَمُهُمُ",
"are shown mercy by"
],
[
"الرَّحْمَٰنُ",
"the Most Merciful"
]
],
"en": "The merciful are shown mercy by the Most Merciful.",
"note": "Mercy to the cleaner at the masjid, the driver, the tired cook at home. It all comes back.",
"do": "Show mercy to someone who cannot repay you.",
"dua": "May the Most Merciful wrap you in His mercy."
},
{
"t": "Accept it from us",
"ar": "رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ",
"src": "Quran, Al-Baqarah 2:127",
"w": [
[
"رَبَّنَا",
"our Lord"
],
[
"تَقَبَّلْ",
"accept"
],
[
"مِنَّا",
"from us"
],
[
"السَّمِيعُ",
"the All-Hearing"
],
[
"الْعَلِيمُ",
"the All-Knowing"
]
],
"en": "Our Lord, accept this from us. You are the All-Hearing, the All-Knowing.",
"note": "Ibrahim and Isma‘il said this while building the Ka‘bah. Even the best deeds ask for acceptance.",
"do": "End today’s worship with this du‘a.",
"dua": "May Allah accept every fast, every prayer and every tear of this month."
},
{
"t": "The last ten begin",
"ar": "كَانَ رَسُولُ اللَّهِ ﷺ إِذَا دَخَلَ الْعَشْرُ شَدَّ مِئْزَرَهُ وَأَحْيَا لَيْلَهُ وَأَيْقَظَ أَهْلَهُ",
"src": "Sahih al-Bukhari 2024, Sahih Muslim 1174",
"w": [
[
"دَخَلَ",
"began"
],
[
"الْعَشْرُ",
"the last ten"
],
[
"شَدَّ",
"he tightened"
],
[
"مِئْزَرَهُ",
"his waist-wrap"
],
[
"وَأَحْيَا",
"and gave life to"
],
[
"لَيْلَهُ",
"his nights"
],
[
"وَأَيْقَظَ",
"and woke"
],
[
"أَهْلَهُ",
"his family"
]
],
"en": "When the last ten nights began, the Messenger of Allah ﷺ would tighten his waist-wrap, give life to his nights, and wake his family.",
"note": "Tonight the last ten nights begin. This is the sprint. Rest in the day if you can, and stand at night.",
"do": "Plan tonight: when you will pray, read and make du‘a. Wake someone you love to join you.",
"dua": "May Allah give life to your nights and light to your home."
},
{
"t": "Better than a thousand months",
"ar": "لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ",
"src": "Quran, Al-Qadr 97:3",
"w": [
[
"لَيْلَةُ",
"the night of"
],
[
"الْقَدْرِ",
"Al-Qadr"
],
[
"خَيْرٌ",
"is better"
],
[
"مِنْ أَلْفِ",
"than a thousand"
],
[
"شَهْرٍ",
"months"
]
],
"en": "The Night of Al-Qadr is better than a thousand months.",
"note": "A thousand months is more than eighty-three years. One night, a lifetime of worship.",
"do": "Do something on every one of the last ten nights, however small, so you do not miss it.",
"dua": "May Allah let you catch Laylat al-Qadr, and be caught by its mercy."
},
{
"t": "Seek it in the odd nights",
"ar": "تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْوِتْرِ مِنَ الْعَشْرِ الْأَوَاخِرِ مِنْ رَمَضَانَ",
"src": "Sahih al-Bukhari 2017",
"w": [
[
"تَحَرَّوْا",
"seek"
],
[
"لَيْلَةَ الْقَدْرِ",
"the Night of Al-Qadr"
],
[
"فِي الْوِتْرِ",
"in the odd nights"
],
[
"الْعَشْرِ",
"ten"
],
[
"الْأَوَاخِرِ",
"the last"
]
],
"en": "Seek the Night of Al-Qadr in the odd nights of the last ten nights of Ramadan.",
"note": "The 21st, 23rd, 25th, 27th, 29th. Nobody knows which. That is the point: you stay ready.",
"do": "Make a short list of du‘as to repeat every odd night.",
"dua": "May Allah let tonight be the night for you."
},
{
"t": "The du‘a of Laylat al-Qadr",
"ar": "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
"src": "Jami‘ at-Tirmidhi 3513",
"w": [
[
"إِنَّكَ",
"You are"
],
[
"عَفُوٌّ",
"Pardoning"
],
[
"تُحِبُّ",
"You love"
],
[
"الْعَفْوَ",
"pardon"
],
[
"فَاعْفُ",
"so pardon"
],
[
"عَنِّي",
"me"
]
],
"en": "O Allah, You are Pardoning and You love to pardon, so pardon me.",
"note": "‘Aishah asked the Prophet ﷺ what to say if she found Laylat al-Qadr. This was his answer. ‘Afw means more than forgiving: it means erasing.",
"do": "Say this du‘a again and again tonight.",
"dua": "May Allah erase every mistake from your record, as if it never was."
},
{
"t": "Standing on that night",
"ar": "مَنْ قَامَ لَيْلَةَ الْقَدْرِ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
"src": "Sahih al-Bukhari 1901",
"w": [
[
"قَامَ",
"stands in prayer"
],
[
"لَيْلَةَ الْقَدْرِ",
"on the Night of Al-Qadr"
],
[
"إِيمَانًا",
"with faith"
],
[
"وَاحْتِسَابًا",
"and hoping for reward"
],
[
"غُفِرَ لَهُ",
"is forgiven"
]
],
"en": "Whoever stands in prayer on the Night of Al-Qadr with faith and hoping for reward will have his past sins forgiven.",
"note": "You do not need to see a sign. Just be standing when it comes.",
"do": "Pray something tonight, even if you are exhausted. Two rak‘ahs count.",
"dua": "May Allah forgive you completely on the night that counts most."
},
{
"t": "Peace until dawn",
"ar": "سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ",
"src": "Quran, Al-Qadr 97:5",
"w": [
[
"سَلَامٌ",
"peace"
],
[
"هِيَ",
"it is"
],
[
"حَتَّىٰ",
"until"
],
[
"مَطْلَعِ",
"the rising of"
],
[
"الْفَجْرِ",
"the dawn"
]
],
"en": "Peace it is, until the rising of the dawn.",
"note": "Angels descend on that night, filling the earth. Peace, all night long.",
"do": "Sit quietly for five minutes tonight before Fajr, in that peace.",
"dua": "May Allah fill your life with the peace of that night."
},
{
"t": "A little i‘tikaf",
"ar": "كَانَ النَّبِيُّ ﷺ يَعْتَكِفُ الْعَشْرَ الْأَوَاخِرَ مِنْ رَمَضَانَ",
"src": "Sahih al-Bukhari 2026, Sahih Muslim 1172",
"w": [
[
"كَانَ",
"used to"
],
[
"يَعْتَكِفُ",
"stay in the masjid"
],
[
"الْعَشْرَ",
"the ten"
],
[
"الْأَوَاخِرَ",
"last"
],
[
"مِنْ رَمَضَانَ",
"of Ramadan"
]
],
"en": "The Prophet ﷺ used to stay in the masjid for worship during the last ten nights of Ramadan.",
"note": "Not everyone can take ten days off. But an hour in the masjid with your phone off is a beautiful taste of it.",
"do": "Spend one quiet hour in the masjid, or a quiet corner at home, just for Allah.",
"dua": "May Allah make your heart at home with Him."
},
{
"t": "A blessed night",
"ar": "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةٍ مُّبَارَكَةٍ",
"src": "Quran, Ad-Dukhan 44:3",
"w": [
[
"إِنَّا",
"indeed We"
],
[
"أَنزَلْنَاهُ",
"sent it down"
],
[
"فِي لَيْلَةٍ",
"on a night"
],
[
"مُبَارَكَةٍ",
"blessed"
]
],
"en": "Indeed, We sent it down on a blessed night.",
"note": "The Quran came down on a night like these. Read some tonight, where it all began.",
"do": "Read the whole of Surat al-Qadr tonight, slowly, with its meaning.",
"dua": "May Allah bless your nights the way He blessed that one."
},
{
"t": "Zakat al-Fitr",
"ar": "فَرَضَ رَسُولُ اللَّهِ ﷺ زَكَاةَ الْفِطْرِ صَاعًا مِنْ تَمْرٍ أَوْ صَاعًا مِنْ شَعِيرٍ",
"src": "Sahih al-Bukhari 1503",
"w": [
[
"فَرَضَ",
"made obligatory"
],
[
"زَكَاةَ",
"the zakat of"
],
[
"الْفِطْرِ",
"breaking the fast"
],
[
"صَاعًا",
"a sa‘ (measure)"
],
[
"مِنْ تَمْرٍ",
"of dates"
],
[
"شَعِيرٍ",
"barley"
]
],
"en": "The Messenger of Allah ﷺ made Zakat al-Fitr obligatory: a measure of dates or a measure of barley.",
"note": "It purifies your fast and makes sure the poor can celebrate Eid too. Pay it before the Eid prayer.",
"do": "Pay Zakat al-Fitr for everyone in your household today, through your masjid or a trusted charity.",
"dua": "May Allah accept your fast and bring joy to every home on Eid."
},
{
"t": "Keep going",
"ar": "وَاعْبُدْ رَبَّكَ حَتَّىٰ يَأْتِيَكَ الْيَقِينُ",
"src": "Quran, Al-Hijr 15:99",
"w": [
[
"وَاعْبُدْ",
"and worship"
],
[
"رَبَّكَ",
"your Lord"
],
[
"حَتَّىٰ",
"until"
],
[
"يَأْتِيَكَ",
"comes to you"
],
[
"الْيَقِينُ",
"the certainty"
]
],
"en": "And worship your Lord until the certainty comes to you.",
"note": "Ramadan ends. Worship does not. Pick one Ramadan habit to keep for the rest of the year.",
"do": "Choose the one Ramadan habit you will keep after Eid.",
"dua": "May Allah keep you close long after the lanterns come down."
},
{
"t": "Allahu akbar",
"ar": "وَلِتُكْمِلُوا الْعِدَّةَ وَلِتُكَبِّرُوا اللَّهَ عَلَىٰ مَا هَدَاكُمْ وَلَعَلَّكُمْ تَشْكُرُونَ",
"src": "Quran, Al-Baqarah 2:185",
"w": [
[
"وَلِتُكْمِلُوا",
"so that you complete"
],
[
"الْعِدَّةَ",
"the count"
],
[
"وَلِتُكَبِّرُوا",
"and declare Allah great"
],
[
"هَدَاكُمْ",
"He guided you"
],
[
"تَشْكُرُونَ",
"you may be grateful"
]
],
"en": "So that you complete the count, declare Allah great for guiding you, and perhaps you will be grateful.",
"note": "Tonight or tomorrow, the takbir begins. You made it. Alhamdulillah.",
"do": "Say the Eid takbir tonight: Allahu akbar, Allahu akbar, la ilaha illallah, Allahu akbar, Allahu akbar, wa lillahil hamd.",
"dua": "May Allah accept your whole Ramadan, and let you see many more."
}
],
10:[
{
"t": "Eid Mubarak",
"ar": "تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ",
"src": "The Eid greeting of the Companions, reported by Ibn Hajar in Fath al-Bari",
"w": [
[
"تَقَبَّلَ",
"may He accept"
],
[
"اللَّهُ",
"Allah"
],
[
"مِنَّا",
"from us"
],
[
"وَمِنْكُمْ",
"and from you"
]
],
"en": "May Allah accept it from us and from you.",
"note": "This is how the Companions greeted each other on Eid. Say it to everyone you hug today.",
"do": "Greet three people today with taqabbalallahu minna wa minkum.",
"dua": "Eid Mubarak. May Allah accept every fast and every prayer, and fill your day with joy."
},
{
"t": "Six more days",
"ar": "مَنْ صَامَ رَمَضَانَ ثُمَّ أَتْبَعَهُ سِتًّا مِنْ شَوَّالٍ كَانَ كَصِيَامِ الدَّهْرِ",
"src": "Sahih Muslim 1164",
"w": [
[
"صَامَ",
"fasts"
],
[
"ثُمَّ",
"then"
],
[
"أَتْبَعَهُ",
"follows it with"
],
[
"سِتًّا",
"six"
],
[
"مِنْ شَوَّالٍ",
"of Shawwal"
],
[
"كَصِيَامِ",
"like fasting"
],
[
"الدَّهْرِ",
"a lifetime"
]
],
"en": "Whoever fasts Ramadan and then follows it with six days of Shawwal, it is as if he fasted for a lifetime.",
"note": "Enjoy Eid first. Then, any time this month, six more days and the reward is like fasting a whole year.",
"do": "Pick the days you will fast six of Shawwal, and mark them.",
"dua": "May Allah let you complete the six and write you among those who fast forever."
},
{
"t": "Keep our hearts",
"ar": "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً",
"src": "Quran, Aal ‘Imran 3:8",
"w": [
[
"لَا تُزِغْ",
"do not let deviate"
],
[
"قُلُوبَنَا",
"our hearts"
],
[
"بَعْدَ إِذْ",
"after"
],
[
"هَدَيْتَنَا",
"You have guided us"
],
[
"وَهَبْ لَنَا",
"and grant us"
],
[
"رَحْمَةً",
"mercy"
]
],
"en": "Our Lord, do not let our hearts deviate after You have guided us, and grant us mercy from Yourself.",
"note": "Ninety days, from planting to harvest. You did it. This is the last note. Keep your heart where Ramadan left it.",
"do": "Write down the one thing Ramadan changed in you, and keep it somewhere you will see it.",
"dua": "May Allah keep your heart soft and your lantern lit, until we meet again next Rajab, insha'Allah."
}
]
}
};
