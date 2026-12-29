/* Topics: what the Quran says about each subject, and in which surahs, with hadith (Nafeezie, 29 Dec 2026).
   TOPICS = [category, [[name, other words people search, passages "surah:from-to;…", [[hadith id, in short]…]]…]].
   Passages were chosen by hand and checked against the app's own text; every ayah shown is read from quran/data, never typed here.
   Hadith come only from Sahih al-Bukhari (b) and Sahih Muslim (m), numbered as on sunnah.com. The wording is a short summary of ours, checked against the
   full text, and always links to the hadith itself. The page shows what the texts say; it gives no rulings.
   Any other word is searched in the whole translation (quran/data/en.json, loaded the first time someone searches). */
const TOPICS=[
["Allah and belief",[
["Oneness of Allah","tawhid one god monotheism unity","112:1-4;2:163;2:255;20:14;21:22;59:22-24;3:18;16:51",[["b8","Islam is built on five, and the first is bearing witness that none has the right to be worshipped but Allah."]]],
["Names of Allah","attributes 99 names asma ul husna","7:180;17:110;20:8;59:22-24",[["b2736","Allah has ninety-nine names, and whoever knows them will enter Paradise."]]],
["Shirk","idols idolatry partners polytheism associating","4:48;4:116;31:13;6:151;39:65;5:72;22:31",[["b6675","Joining others with Allah in worship is counted among the biggest sins."]]],
["Faith","iman belief believers","2:285;49:14-15;8:2-4;23:1-11;4:136;2:177",[["m35b","Faith has more than sixty branches. The highest is \"there is no god but Allah\" and the lowest is clearing something harmful from the path."],["b13","Faith is not complete until you wish for your brother what you wish for yourself."]]],
["Angels","jibril gabriel malaika","2:97-98;35:1;66:6;82:10-12;16:49-50;13:11;2:285;50:17-18",[]],
["The Quran","book scripture revelation recitation","2:2;17:9;17:82;15:9;4:82;38:29;54:17;73:4;7:204;10:57",[["b5027","The best of you are those who learn the Quran and teach it."]]],
["Earlier books","torah gospel injeel psalms zabur scripture","5:44;5:46-48;4:163;3:3;2:136",[]],
["Messengers","prophets rasul nabi","16:36;4:163-165;2:136;40:78;14:4;33:40",[["b3535","The prophets are like a beautiful house missing one brick. The Prophet ﷺ is that brick, and the last of them."]]],
["Prophet Muhammad ﷺ","muhammad rasulullah messenger sunnah","33:21;33:40;21:107;68:4;48:29;33:56;3:144;9:128;4:80;47:2",[["b15","Faith is not complete until he is dearer to you than your father, your children and all people."]]],
["Qadr","destiny fate decree predestination","54:49;57:22-23;9:51;64:11;3:145;6:59",[["m2664","Go after what benefits you, ask Allah for help and do not give up. When something befalls you, do not say \"if only\". Say that Allah decreed it."]]],
["Guidance","hidayah right path","1:6-7;2:2;28:56;6:125;18:17;93:7;39:23",[["m2674","Whoever calls people to guidance earns a reward like theirs, and theirs is not reduced."]]],
["Disbelief","kufr atheism unbelief denial","2:6-7;45:24;52:35-36;18:29;14:18",[]],
["Hypocrisy","munafiq hypocrites two faced","2:8-14;4:142-145;63:1-4;9:67",[["b2749","Three signs of a hypocrite: he lies when he speaks, betrays a trust and breaks his promise."]]],
["Worship","ibadah purpose of life why are we here","51:56;1:5;2:21;98:5;6:162",[["b8","The five pillars: the testimony of faith, prayer, zakah, Hajj and fasting in Ramadan."]]],
["Signs of Allah","proof of god evidence ayat","41:53;3:190-191;2:164;30:20-25;51:20-21;45:3-6",[]],
["Other religions","christians jews interfaith people of the book","2:62;2:256;3:64;5:82;29:46;60:8;109:1-6;22:40",[["b3166","Whoever kills a person who has a treaty with the Muslims will not smell the fragrance of Paradise."]]],
["The unseen","ghaib fortune telling future psychic","6:59;27:65;72:26-27;31:34;7:188;2:3",[["b4778","The keys of the unseen are five, and the Prophet ﷺ recited the ayah that says only Allah knows the Hour (Luqman 34)."]]]]],
["Worship",[
["Prayer","salah salat solat namaz praying five daily","2:43;2:238;4:103;29:45;20:14;11:114;17:78;2:45;23:1-2;107:4-5;20:132",[["b528","The five prayers are like a river at your door that you bathe in five times a day. They wash sins away."]]],
["Friday prayer","jumuah jummah","62:9-10",[["b910","Whoever bathes for Friday, does not push between people, prays and listens quietly is forgiven his sins between the two Fridays."]]],
["Night prayer","tahajjud qiyam witr","17:79;73:1-6;32:16;51:17-18;25:64;73:20",[["b1145","In the last third of every night Allah asks who is calling on Him, who is asking Him and who is seeking His forgiveness."]]],
["Wudu and cleanliness","ablution tayammum purity hygiene ghusl","5:6;4:43;2:222;74:4;9:108",[["m223","Cleanliness is half of faith."]]],
["Fasting","ramadan sawm fast","2:183-187;33:35",[["b38","Whoever fasts Ramadan out of faith and hope for its reward has his past sins forgiven."]]],
["Laylatul Qadr","night of decree power","97:1-5;44:3-4",[]],
["Zakah","zakat alms obligatory charity poor due","2:43;2:110;9:60;9:103;2:277;41:6-7;30:39",[["b7372","Allah made zakah a duty on their wealth, taken from the rich among them and given to the poor among them."]]],
["Hajj and Umrah","pilgrimage makkah kaaba","3:96-97;2:196-200;22:26-29;2:158;2:125",[["b1521","Whoever performs Hajj for Allah and keeps away from sin returns as free of sin as the day he was born."]]],
["Mosques","masjid","9:18;72:18;2:114;24:36;7:31;9:108",[["b450","Whoever builds a mosque for the sake of Allah, Allah builds the like of it for him in Paradise."]]],
["Dua","supplication asking calling on allah invocation","2:186;40:60;7:55-56;27:62;3:38;25:77",[["b6340","Your dua is answered as long as you do not grow impatient and say, \"I asked and was not answered.\""]]],
["Dhikr","remembrance zikr tasbih","13:28;2:152;33:41-42;3:191;63:9;18:24;62:10",[["b7563","Two phrases are light on the tongue and heavy on the scale: Subhanallahi wa bihamdihi, Subhanallahil Azim."]]],
["Reciting Quran","tajweed tilawah reading","73:4;2:121;16:98;35:29;7:204;17:106",[["b5059","The believer who recites the Quran and acts on it is like a citron, sweet in taste and in smell."]]],
["Sacrifice","qurbani udhiyah eid slaughter","22:34-37;108:2;37:102-107",[["b7399","The Prophet ﷺ sacrificed two rams, said the name of Allah and said Allahu Akbar."]]],
["The qiblah","direction of prayer kaaba","2:142-150",[]],
["Following the Sunnah","obedience to the messenger","4:59;4:80;33:21;59:7;3:31-32;4:65",[["b7280","All his followers will enter Paradise except those who refuse, and whoever disobeys him has refused."]]],
["Sincerity","ikhlas intention niyyah showing off riya","98:5;39:2-3;2:264;107:4-6;4:146;18:110",[["b1","Deeds are judged by intentions, and everyone gets what they intended."]]],
["Oaths and vows","swearing promise nadhr kaffarah","5:89;2:224-225;16:91-94;76:7;66:2",[["b6696","If you vowed to obey Allah, obey Him. If you vowed to disobey Him, do not do it."]]]]],
["The heart",[
["Patience","sabr hardship perseverance","2:153-157;3:200;39:10;103:1-3;16:126-127;70:5;11:115;8:46",[["b1302","Real patience is at the first blow of a calamity."],["b1469","Whoever tries to be patient, Allah makes him patient."]]],
["Gratitude","shukr thankful thanks","14:7;31:12;2:152;16:78;27:40;55:13;93:11;34:13",[["m2999","Everything is good for the believer. In ease he gives thanks, in hardship he is patient and both are good for him."]]],
["Trust in Allah","tawakkul reliance","65:3;3:159-160;8:2;9:51;14:12;33:3",[]],
["Hope","despair mercy never give up","39:53;12:87;15:56;94:5-6;65:7",[["m2877c","Let none of you die except while thinking well of Allah."]]],
["Sadness and grief","depression sorrow huzn loss","9:40;12:84-86;94:1-8;93:1-5;2:155-157;3:139;57:23;10:62",[["b1303","The Prophet ﷺ wept when his son Ibrahim was dying. The eyes shed tears and the heart grieves, but he said only what pleases Allah."]]],
["Anxiety and worry","stress peace of mind calm","13:28;94:5-6;65:2-3;48:4;3:173;89:27-30",[["b6369","The Prophet ﷺ used to ask Allah for protection from worry and grief, from weakness and laziness and from the burden of debt."]]],
["Fear of Allah","taqwa piety god conscious","3:102;49:13;65:2-3;2:197;59:18;64:16;8:29",[]],
["Love","love of allah whom allah loves","2:165;3:31;19:96;30:21;5:54;2:195;3:76;3:134;60:7",[["b16","To taste the sweetness of faith, love Allah and His Messenger most and love people only for the sake of Allah."]]],
["Repentance","tawbah tawba forgiveness of sins istighfar","39:53;66:8;4:17-18;25:70;3:135;24:31;11:3;71:10-12;4:110;2:222",[["m2759a","Allah stretches out His Hand by night for those who sinned by day, and by day for those who sinned by night, until the sun rises from the west."]]],
["Allah's mercy","rahmah compassion","7:156;39:53;6:54;40:7;21:107;1:1-3",[["b6000","Allah made mercy in a hundred parts and sent down only one. By it all creatures are kind to one another, even a mare lifting her hoof from her foal."]]],
["The heart","qalb hard hearts","26:88-89;22:46;2:74;13:28;57:16;8:24;83:14",[["b52","There is a piece of flesh in the body. When it is sound the whole body is sound. It is the heart."]]],
["The soul","ruh nafs self spirit","17:85;91:7-10;12:53;75:2;89:27-30;79:40-41;39:42",[]],
["Tests and trials","hardship why do we suffer fitnah","2:155-157;29:2-3;67:2;21:35;2:214;3:186;64:15;89:15-16",[["b5641","No tiredness, illness, worry, sadness or hurt touches a Muslim, not even the prick of a thorn, without Allah wiping away some of his sins."]]],
["Despair and suicide","want to die ending my life hopeless kill myself","39:53;94:5-6;65:7;12:87;4:29",[["b7235","Do not wish for death. If you do good you may do more of it, and if you have done wrong you may still turn back."]]],
["Contentment","qanaah comparing yourself to others","20:131;4:32;16:97;15:88",[["m2963c","Look at those who have less than you, and not at those who have more, so that you do not belittle what Allah gave you."]]],
["Desires","lust whims temptation self control","79:40-41;25:43;45:23;28:50;3:14;4:27",[["b6487","The Fire is surrounded by desires, and Paradise is surrounded by things we dislike."]]],
["Purification of the soul","tazkiyah self improvement change","91:9-10;87:14;13:11;62:2;35:18",[]],
["Courage","fear of people bravery","3:173-175;5:54;9:51;20:46;33:39",[]],
["Reflection","pondering thinking tafakkur","3:190-191;47:24;38:29;4:82;30:8;59:21",[]]]],
["Good character",[
["Truthfulness","honesty sidq truth telling","9:119;33:70;33:35;5:119;17:36;39:33",[["b6094","Truthfulness leads to goodness and goodness leads to Paradise. Lying leads to wickedness and wickedness leads to the Fire."]]],
["Justice","fairness adl equity","4:135;5:8;16:90;57:25;4:58;6:152;49:9;60:8",[["m1827","Those who are just in their rulings, with their families and in all they are in charge of will sit on pulpits of light near Allah."]]],
["Kindness","ihsan good treatment doing good","16:90;2:83;4:36;55:60;28:77;2:195",[["m2626","Do not look down on any good deed, even meeting your brother with a cheerful face."]]],
["Forgiving others","pardon overlook afw","24:22;42:40;42:43;3:134;64:14;41:34-35",[["m2588","No one forgives another without Allah raising his honour."]]],
["Humility","modest walking softly humble","25:63;31:18-19;17:37;15:88;26:215",[["m2588","No one humbles himself for Allah without Allah raising him."]]],
["Generosity","giving sadaqah charity spending donate","2:261-262;2:267;2:271-274;3:92;63:10;57:18;76:8-9;92:5-7;64:16-17",[["b1442","Every morning two angels come down. One asks Allah to repay the one who gives, and the other asks Him to ruin the one who withholds."]]],
["Keeping promises","contracts covenant trust commitments","17:34;5:1;23:8;16:91;2:177;61:2-3",[["b2749","Breaking a promise is one of the three signs of a hypocrite."]]],
["Trustworthiness","amanah trusts responsibility","4:58;8:27;23:8;33:72;2:283",[["b6496","When trust is lost, wait for the Hour. It is lost when authority is given to people who do not deserve it."]]],
["Modesty","haya lowering the gaze shame","24:30-31;33:35;28:25;23:5",[["b24","Modesty is part of faith."]]],
["Good speech","kind words talk tongue","17:53;33:70-71;2:83;14:24-26;41:33;50:18;2:263;20:44",[["b6475","Whoever believes in Allah and the Last Day should say what is good or keep quiet."]]],
["Good manners","adab greeting visiting permission etiquette","24:27-28;24:58;4:86;58:11;49:2-3;31:19",[["b3559","The best of you are those with the best character."]]],
["Greeting with salam","peace assalamu alaikum","4:86;24:61;24:27;6:54;10:10",[["m54a","You will not truly believe until you love one another, and what brings that love is spreading salam."]]],
["Anger","temper rage controlling anger","3:134;42:37;7:199-200;9:14-15",[["b6114","The strong one is not the one who overpowers people. It is the one who controls himself when angry."],["b6116","A man asked for advice again and again, and each time the Prophet ﷺ told him, \"Do not get angry.\""]]],
["Helping others","cooperation service volunteering","5:2;107:1-7;90:12-16;76:8-9;2:177",[["m2580","Whoever meets the need of his brother, Allah meets his needs. Whoever relieves a Muslim, Allah relieves him on the Day of Resurrection."]]],
["Calling to good","dawah enjoining good forbidding evil","3:104;3:110;16:125;41:33;31:17;9:71;12:108",[["m49a","Whoever sees a wrong should change it with his hand, then with his tongue, then with his heart, which is the weakest of faith."]]],
["Moderation","balance extremism middle way","2:143;25:67;17:29;7:31;4:171;5:77",[["b39","This religion is easy, and whoever makes it too hard on himself will not be able to keep it up. Do not go to extremes."]]],
["Consultation","shura decision making advice","3:159;42:38;2:233",[]],
["Seeking knowledge","education learning study ilm","96:1-5;20:114;39:9;58:11;35:28;9:122;16:43;2:269",[["m2699a","Whoever takes a path in search of knowledge, Allah makes a path to Paradise easy for him."]]]]],
["Things to avoid",[
["Gambling","betting maysir lottery casino","2:219;5:90-91",[["b6650","Whoever says to his friend \"come, let me gamble with you\" should give something in charity."]]],
["Alcohol and intoxicants","wine drinking khamr drugs drunk","2:219;4:43;5:90-91;16:67",[["b242","Every drink that intoxicates is haram."]]],
["Interest","riba usury loans bank","2:275-279;3:130;30:39;4:161",[["m1598","The Prophet ﷺ cursed the one who takes interest, the one who pays it, the one who writes it down and its two witnesses. He said they are all the same."]]],
["Zina","adultery fornication sex outside marriage","17:32;24:2-3;25:68-70;23:5-7;24:30",[["b6810","A person who commits zina is not a believer while he is doing it. Repentance is still open to him afterwards."]]],
["Same sex relations","homosexuality lot lut sodom","7:80-81;26:165-166;27:54-55;29:28-29",[]],
["Backbiting","gossip gheebah talking behind people","49:12;104:1;24:19;68:10-11",[["m2589","Backbiting is saying about your brother what he would dislike. If it is true it is backbiting, and if it is false it is slander."]]],
["Slander","false accusation lying about people buhtan","24:4;24:11-16;24:23;33:58;4:112",[["m2589","Saying something false about your brother is slandering him."]]],
["Mocking others","bullying insults nicknames ridicule","49:11;104:1;83:29-32;6:108",[["m2564a","A Muslim is the brother of a Muslim. He does not wrong him, humiliate him or look down on him."]]],
["Suspicion and spying","privacy assumptions","49:12;49:6;17:36;24:27",[["b6724","Beware of suspicion, for it is the falsest of talk. Do not look for the faults of others and do not spy."]]],
["Lying","falsehood false speech","22:30;16:105;40:28;25:72;61:2-3",[["b6094","A person can go on lying until he is written with Allah as a liar."]]],
["Arrogance","pride kibr ego","31:18;17:37;7:12-13;16:23;28:83;4:36;40:35",[["m91a","No one with a mustard seed of pride in his heart will enter Paradise. Pride is rejecting the truth and looking down on people."]]],
["Envy","hasad jealousy","113:1-5;4:54;4:32;2:109;12:8-9",[["b6065","Do not hate one another, do not envy one another and do not turn away from one another. Be brothers."]]],
["Greed and stinginess","miser bukhl hoarding","3:180;59:9;9:34-35;104:1-4;92:8-11;100:8;102:1-2;17:29",[["b6436","If the son of Adam had two valleys of wealth he would want a third, and nothing fills him but dust."]]],
["Waste","extravagance israf spending too much","17:26-27;7:31;25:67;6:141",[["b2408","Wasting wealth is among the things Allah dislikes for you."]]],
["Stealing","theft robbery","5:38-39;60:12",[["b6787","Nations before were ruined because they punished the poor and let the rich go. The law would apply even to his own daughter Fatima."]]],
["Cheating","fraud weights measures business dishonesty","83:1-3;11:85;17:35;55:9;2:188;26:181-183",[["m101","Whoever cheats us is not one of us."]]],
["Bribery","corruption","2:188;5:42",[["b7197","A zakah collector kept what he called a gift. The Prophet ﷺ asked whether anyone would have given it to him had he stayed at his parents' house."]]],
["Murder","killing taking life","5:32;4:92-93;17:33;6:151;25:68",[["b2766","Killing a person unlawfully is one of the seven sins that destroy."]]],
["Killing children","infanticide","17:31;6:151;81:8-9;60:12",[]],
["Magic","sihr witchcraft sorcery evil eye","2:102;20:69;113:4;10:81",[["b2766","Magic is one of the seven sins that destroy."]]],
["Fortune telling and omens","divination arrows superstition","5:90;5:3;36:18-19;27:47",[["b5776","There are no bad omens. The Prophet ﷺ liked a good word instead."]]],
["Oppression","zulm injustice tyranny wronging","42:42;14:42;4:75;11:113;42:39-41;10:44",[["b2447","Oppression will be darkness on the Day of Resurrection."],["b2443","Help your brother whether he is wronged or doing wrong."]]],
["Following the crowd","peer pressure blind following ancestors","6:116;2:170;33:67;25:27-29",[]]]],
["Family",[
["Marriage","nikah wedding husband wife spouse","30:21;4:1;24:32;2:187;25:74;7:189;4:21",[["b5066","Young people who are able to marry should marry, since it helps to lower the gaze and guard chastity. Whoever cannot should fast."],["b5090","People marry a woman for her wealth, her family, her beauty or her religion. Choose the one with religion."]]],
["Whom you may marry","mahram interfaith marriage prohibited","4:22-24;2:221;5:5;24:3",[]],
["Mahr","dowry bride price","4:4;4:20-21;4:24;2:236-237",[["b5150","The Prophet ﷺ told a man to marry even with an iron ring as the mahr."]]],
["Husbands and wives","rights roles spouses domestic","4:19;4:34;2:228;2:233;65:6-7;2:187",[["b676","Aisha was asked what the Prophet ﷺ did at home. She said he was busy serving his family, and went out when it was time to pray."]]],
["Polygamy","more than one wife four wives","4:3;4:129",[]],
["Marital conflict","reconciliation counselling separation","4:35;4:128;4:34;58:1",[["b5204","The Prophet ﷺ spoke against a man beating his wife and then being intimate with her at the end of the day."]]],
["Divorce","talaq khula iddah waiting period","2:226-232;2:236-237;2:241;65:1-7;33:49",[["b5258","When Ibn Umar divorced his wife during her period, the Prophet ﷺ told him to take her back and wait until she was clean, then divorce her if he wished."]]],
["Widows","death of a husband iddah","2:234-235;2:240",[["b5353","Whoever looks after a widow or a poor person is like one who strives in the path of Allah."]]],
["Parents","mother father birr obedience","17:23-24;31:14-15;46:15;4:36;29:8;14:41;19:32",[["b7534","The best deeds are prayer at its time, then being good to your parents, then striving in the path of Allah."]]],
["Mothers","motherhood pregnancy mum","31:14;46:15;28:7;28:13;2:233;19:23-26",[["b5971","A man asked who most deserves his good company. The Prophet ﷺ said your mother, then your mother, then your mother, then your father."]]],
["Pregnancy and birth","womb embryo baby","22:5;23:12-14;39:6;31:34;46:15;35:11",[["b6594","Each of us is gathered in the womb through stages of forty days, then an angel is sent to write his provision and his lifespan."]]],
["Breastfeeding","nursing weaning","2:233;31:14;65:6;28:7;46:15",[]],
["Infertility","wanting a child childless","42:49-50;21:89-90;3:38-40;19:2-9;51:28-30",[]],
["Raising children","parenting sons daughters","31:13-19;66:6;25:74;20:132;18:46;64:14-15;8:28",[["b6013","Whoever does not show mercy will not be shown mercy."],["b2587","Fear Allah and be just between your children."]]],
["Daughters","girls sons gender preference","16:58-59;42:49-50;81:8-9;3:35-36",[["b5995","Whoever is tested with daughters and treats them well, they will be his shield from the Fire."]]],
["Orphans","adoption fostering yateem","4:2;4:6;4:10;93:6;93:9;2:220;107:1-2;89:17;33:4-5;17:34",[["b5304","The one who cares for an orphan will be as close to the Prophet ﷺ in Paradise as two fingers side by side."]]],
["Relatives","kinship family ties silat rahim","4:1;17:26;13:21;47:22-23;16:90;4:36;2:83",[["b5986","Whoever wants more provision and a longer life should keep his family ties."],["b5984","The one who cuts family ties will not enter Paradise."]]],
["Inheritance","will estate wasiyyah heirs shares","4:7-8;4:11-13;4:176;2:180-182;4:33;5:106",[["b6735","Give the fixed shares to those they belong to, and what is left goes to the nearest male relative."],["b5354","You may leave up to one third in a will, and even a third is a lot. Leaving your heirs well off is better than leaving them begging."]]],
["Women","rights of women equality","4:1;33:35;4:32;16:97;4:124;4:7;3:195;9:71;4:19",[["b3331","Treat women kindly."]]],
["Men and women together","gender equal reward believers","33:35;9:71;3:195;49:13;24:30-31",[]],
["Hijab and clothing","dress veil jilbab covering awrah","24:31;33:59;24:60;7:26;7:31;24:30",[["b5783","Allah will not look at the one who drags his clothes out of pride."]]],
["Elderly","old age aging parents","17:23-24;30:54;16:70;36:68;22:5;19:4",[["b6231","The young should greet the old first."]]],
["Neighbours","neighbors community","4:36",[["b6014","Jibril spoke for the neighbour so often that the Prophet ﷺ thought neighbours would be made heirs."]]],
["Friends","friendship companions company","43:67;25:27-29;18:28;9:71;4:69;5:55",[["b2101","A good friend is like a seller of musk and a bad friend is like a blacksmith's bellows. One leaves you with a sweet smell, and the other may burn your clothes."]]],
["Intimacy","sex between husband and wife menstruation period","2:187;2:222-223;4:43;23:5-7",[]]]],
["Money and work",[
["Wealth","money rich riches","18:46;57:7;64:15;104:1-3;28:76-78;3:14;89:20;34:37",[["m2958a","The son of Adam says \"my wealth, my wealth\", yet all he owns is what he ate, what he wore out and what he gave in charity."]]],
["Poverty","poor needy hunger","2:273;17:31;93:8;59:8;107:3;51:19;9:60;2:268",[["b1476","The poor person is the one who does not have enough and is ashamed to ask."]]],
["Provision","rizq sustenance income","11:6;51:22;65:2-3;29:60;17:30;67:15;42:27",[]],
["Work","earning effort career job","53:39;67:15;62:10;9:105;28:77;78:11",[["b2072","No one has eaten better food than what he earned with his own hands. The Prophet Dawud ate from his own work."]]],
["Trade and business","buying selling commerce contracts","2:275;4:29;62:9-11;24:37;83:1-3;61:10-11",[["b2076","May Allah have mercy on the one who is easygoing when he buys, when he sells and when he asks for his money back."],["b2108","The buyer and the seller may each change their mind until they part."]]],
["Debt","loans borrowing lending writing contracts","2:280;2:282-283;4:11;64:17",[["b2400","When a person who can pay delays paying his debt, that is injustice."],["m1560a","A man was forgiven because he used to give people in difficulty more time to pay him."]]],
["Charity","sadaqah donate giving to the poor","2:261-267;2:271;2:274;9:60;9:103;57:7;76:8-9",[["b1417","Protect yourself from the Fire, even with half a date."],["b2989","Every day each joint of the body owes a charity. Judging fairly between two people counts, and so does helping someone."]]],
["Spending wisely","budget saving","25:67;17:26-29;65:7;7:31",[]],
["The love of this world","dunya materialism worldly life","57:20;3:14;18:45-46;102:1-8;87:16-17;29:64;28:60;6:32",[["b6416","Be in this world as if you were a stranger or a traveller."]]]]],
["Food and body",[
["Halal and haram food","pork meat eating lawful dietary","2:168;2:172-173;5:3-5;6:145;16:114-115;6:118-119;5:87-88",[["b52","The halal is clear and the haram is clear. Between them are doubtful things, and whoever avoids those protects his religion."],["b5376","Say the name of Allah, eat with your right hand and eat from what is near you."]]],
["Pork","pig swine","2:173;5:3;6:145;16:115",[]],
["Hunting and fishing","seafood game animals","5:1-2;5:4;5:94-96;16:14;35:12",[["b5487","Eat what your trained hound catches if you said the name of Allah when you sent it, unless the hound ate from it."]]],
["Fruit and plants","dates olives grapes figs vegetables","6:99;6:141;16:11;80:24-32;95:1;23:19-20;55:10-12;36:33-35",[["b2320","Whatever a person, bird or animal eats from something you planted is charity for you."]]],
["Honey and bees","healing cure","16:68-69",[]],
["Water","rain rivers drinking","21:30;25:48-49;56:68-70;67:30;39:21;23:18",[["b3467","A woman gave water to a dog dying of thirst, and Allah forgave her for it."]]],
["Illness and healing","sickness cure shifa disease","26:80;17:82;10:57;21:83-84;16:69;41:44;2:184",[["b5678","Allah has not sent down an illness without also sending down its cure."]]],
["Disability","blind lame special needs","24:61;48:17;80:1-10;9:91",[]],
["Sleep","rest dreams night","78:9-11;25:47;30:23;39:42;8:11",[["b6311","When you go to bed, make wudu as you would for prayer and lie on your right side."]]],
["Dreams","visions interpretation","12:4-6;12:36-37;12:43-49;37:102-105;48:27;12:100",[["b6984","A good dream is from Allah and a bad dream is from Satan."]]],
["Tattoos and changing creation","cosmetic surgery body","4:119;30:30;95:4;40:64",[["b5944","The evil eye is real, and the Prophet ﷺ forbade tattooing."]]]]],
["Society",[
["Leadership and government","rulers authority politics","4:58-59;38:26;42:38;3:159;22:41;2:247;5:49",[["b5200","Each of you is a shepherd and each of you will be asked about his flock, from the ruler down to the parents in a home."]]],
["Law and judgement","courts sharia ruling","5:44-49;4:58;4:65;4:105;12:40",[["b7158","A judge should not judge between two people while he is angry."]]],
["Witnesses and testimony","evidence court","2:282-283;4:135;5:8;65:2;24:4;25:72",[["b6871","Bearing false witness is among the greatest sins."]]],
["Punishments","hudud crime penalty","5:33-34;5:38-39;24:2;24:4;2:178-179",[["b6787","The law must be the same for the powerful and the weak."]]],
["Racism and equality","race colour tribe nations","49:13;30:22;4:1;17:70",[["m2564c","Allah does not look at your faces or your wealth. He looks at your hearts and your deeds."]]],
["Slavery","freeing slaves captives","90:12-13;24:33;4:92;2:177;9:60;58:3;47:4;4:36",[["b30","They are your brothers. Feed them what you eat, dress them in what you wear and do not burden them beyond their strength."],["b6715","Whoever frees a slave, Allah frees him from the Fire, limb for limb."]]],
["Brotherhood and unity","ummah community division","49:10;3:103;8:46;8:63;6:159;59:9-10",[["b6011","The believers are like one body. When one part hurts, the whole body feels it."]]],
["Making peace","reconciliation conflict resolution","49:9-10;8:61;4:114;4:128;8:1",[["b2692","The one who makes peace between people by saying good things is not a liar."]]],
["War and fighting","jihad battle qital peace","2:190-194;22:39-40;8:60-61;4:75;2:216;9:5-6;60:8-9;4:90",[["b3014","The Prophet ﷺ condemned the killing of women and children in war."]]],
["Jihad","striving struggle","29:69;25:52;22:78;9:41;49:15;29:6;61:10-11",[["b5972","A man asked to go out to fight. The Prophet ﷺ asked if his parents were alive, then told him to strive in serving them."]]],
["Migration","hijrah refugees leaving home immigration","4:97-100;59:8-9;16:41;8:72-74;29:56",[["b10","The true emigrant is the one who leaves what Allah has forbidden."]]],
["Refugees and asylum","protection shelter strangers","9:6;59:8-9;8:72",[["b3171","Umm Hani gave a man protection, and the Prophet ﷺ honoured it."]]],
["Travellers","wayfarer journey travel","2:177;17:26;29:20;30:9;4:101;43:13-14",[["b5429","Travel is a kind of hardship. When you have done what you went for, hurry back to your family."]]],
["Freedom of religion","compulsion force belief","2:256;10:99;18:29;88:21-22;109:6",[]],
["Poets and speech in public","poetry media news","26:224-227;49:6;24:19;17:36",[]],
["Rumours and news","social media fake news verify","49:6;24:12;24:15-19;4:83;17:36",[]],
["Martyrs","shahid dying for allah","3:169-171;2:154;4:69;22:58",[]]]],
["Creation",[
["Creation of the universe","big bang heavens earth science space","21:30;41:9-12;51:47;7:54;11:7;65:12;50:38",[]],
["Creation of humans","adam clay evolution","15:26-29;23:12-14;32:7-9;4:1;76:1-2;95:4;96:2;71:14",[]],
["Sun, moon and stars","astronomy planets orbit","36:38-40;10:5;21:33;6:97;25:61;55:5;67:5;91:1-2",[["b1057","The sun and the moon do not eclipse for anyone's death or life. They are two of the signs of Allah, so pray when you see it."]]],
["Mountains","earth pegs","78:6-7;16:15;31:10;27:88;20:105-107;21:31",[]],
["The sea","ocean ships waves","16:14;24:40;25:53;55:19-22;31:31;18:109",[]],
["Wind and rain","weather clouds thunder storm","30:48;24:43;13:12-13;15:22;7:57;35:9",[["m899b","When the wind blew hard the Prophet ﷺ asked Allah for the good in it and for protection from its harm."]]],
["Animals","creatures birds cattle","6:38;24:45;16:5-8;24:41;67:19;11:6;36:71-73",[["b3318","A woman entered the Fire because of a cat she tied up and neither fed nor let go to find its own food."]]],
["Birds","flying hoopoe crow","67:19;16:79;27:16;27:20-28;5:31;105:3-4;24:41",[["b6129","The Prophet ﷺ used to ask a little boy about his small pet bird."]]],
["Insects","ant bee spider fly mosquito","27:18-19;16:68-69;29:41;22:73;2:26;7:133",[["b3019","A prophet had a nest of ants burned after one bit him. Allah asked him why he burned a nation that glorifies Him for the bite of one ant."]]],
["The environment","climate earth corruption nature pollution","30:41;7:56;2:205;55:7-10;6:141;7:31;28:77",[]],
["Farming","agriculture crops seeds planting harvest","56:63-64;6:141;36:33-35;2:261;80:24-32;18:32-42;68:17-33",[["b2320","Whatever a person, bird or animal eats from something you planted is charity for you."]]],
["Trees","garden shade","14:24-26;24:35;36:80;55:6;31:27;28:30;7:19",[["b2320","Whoever plants a tree is rewarded for all that is eaten from it."]]],
["Day and night","time hours","17:12;25:62;28:71-73;3:190;36:37;91:3-4;92:1-2",[]],
["Time","age years wasting time","103:1-3;23:112-115;22:47;32:5;59:18;10:45",[["b6412","Two blessings that many people waste are health and free time."]]],
["Iron and metals","industry tools","57:25;34:10-13;18:96",[]],
["Jinn","shaytan unseen beings","72:1-15;51:56;55:15;15:27;46:29-32;6:128",[["m2814a","Everyone has a companion from the jinn with him. Allah helped the Prophet ﷺ against his, so it only told him to do good."]]],
["Satan","shaytan iblis devil whispers","7:11-22;35:6;2:168;14:22;114:1-6;7:200-201;17:61-65;15:39-42;4:76",[["b7171","Satan flows through a person the way blood does."]]],
["Colours and beauty","art beauty adornment","35:27-28;7:32;16:6;30:22;50:6;37:6;16:13",[["m91a","Allah is beautiful and loves beauty."]]]]],
["The Hereafter",[
["Death","dying funeral","3:185;62:8;4:78;21:35;23:99-100;31:34;39:42;56:83-87;6:93;63:10-11",[["b6514","Three things follow a dead person to the grave: his family, his wealth and his deeds. Only his deeds stay."],["m1631","When a person dies his deeds end except for three: lasting charity, knowledge that benefits and a good child who prays for him."]]],
["The grave","barzakh burial between death and resurrection","23:100;102:1-2;40:46;80:21-22;5:31;36:51-52",[["b1378","The Prophet ﷺ passed two graves whose people were being punished, one for spreading tales and the other for not keeping himself clean of urine."]]],
["The Last Hour","signs end times gog magog yajuj majuj","7:187;47:18;18:94-99;21:96-97;27:82;54:1;33:63;43:61",[["b7064","Before the Hour knowledge will be taken away, ignorance will spread and there will be much killing."],["b6171","A man asked when the Hour would come. The Prophet ﷺ asked him, \"What have you prepared for it?\""]]],
["Resurrection","qiyamah rising life after death","36:78-79;22:5-7;75:1-4;99:1-8;50:15;17:49-51;30:19",[["b6524","You will meet Allah barefoot, unclothed and on foot."]]],
["Day of Judgement","accountability reckoning qiyamah yawm","1:4;82:17-19;99:6-8;80:33-37;21:47;18:49;17:13-14;69:18-29",[["m2581","The truly bankrupt will come with prayer, fasting and zakah, yet having wronged people. His good deeds will be given to them."],["b6479","Allah will shade seven kinds of people that Day, among them the one who remembers Allah and weeps."]]],
["The scales","deeds weighed mizan","21:47;7:8-9;101:6-9;23:102-103;99:7-8;18:105",[["b7563","Subhanallahi wa bihamdihi, Subhanallahil Azim are heavy on the scale."]]],
["Intercession","shafaah","2:255;20:109;21:28;19:87;34:23;10:3",[["b7474","Every prophet was given a dua that is answered. The Prophet ﷺ kept his to intercede for his people on the Day of Resurrection."]]],
["Paradise","jannah heaven garden","3:133;32:17;47:15;56:10-38;55:46-78;9:72;13:35;50:31-35;76:12-22;43:70-73",[["b7498","Allah has prepared for His righteous servants what no eye has seen, no ear has heard and no heart has imagined."]]],
["Hellfire","jahannam hell punishment","4:56;66:6;74:26-30;104:4-9;78:21-30;15:43-44;39:71-72;67:6-8;101:8-11",[["b6561","The lightest punishment in the Fire is an ember under a man's foot that makes his brain boil."]]],
["Reward for good deeds","good works ajr hasanat","6:160;99:7-8;4:40;16:97;18:30;2:261;4:124",[["b7501","If you intend a good deed and cannot do it, it is written as one. If you do it, it is written as ten and up to seven hundred."]]]]],
["Prophets and people",[
["Adam","first human hawwa eve","2:30-38;7:11-25;20:115-123;3:59;5:27-31",[["b3326","When Allah created Adam He told him to greet the angels with salam, and it became the greeting of his children."]]],
["Nuh","noah ark flood","71:1-28;11:25-48;23:23-29;29:14;54:9-15",[]],
["Ibrahim","abraham friend of allah","2:124-132;6:74-83;14:35-41;21:51-71;37:83-113;60:4;4:125",[["m2369a","A man called the Prophet ﷺ the best of creation, and he answered, \"That is Ibrahim.\""]]],
["Ismail and Ishaq","ishmael isaac","19:54-55;37:100-113;2:127;14:39;21:85",[]],
["Lut","lot","7:80-84;11:77-83;15:57-75;26:160-175",[]],
["Yusuf","joseph dreams brothers egypt","12:3-101",[["b3490","Asked who was the most honourable of people, the Prophet ﷺ named the one most mindful of Allah, then Yusuf."]]],
["Ayyub","job patience illness","21:83-84;38:41-44",[["b3391","Gold locusts fell on Ayyub while he bathed and he gathered them, saying he could never do without the blessing of Allah."]]],
["Musa","moses pharaoh firaun red sea","20:9-98;28:3-43;26:10-68;7:103-155;18:60-82;79:15-26",[["b4799","Musa was a shy man, and Allah cleared him of what people said about him."]]],
["Harun","aaron","20:29-36;19:53;28:34-35;7:142",[]],
["Khidr","teacher of musa knowledge","18:60-82",[["b3402","He was called Al-Khidr because he sat on bare white land and it turned green."]]],
["Dawud","david psalms","38:17-26;34:10-11;2:251;21:78-80",[["b1974","The fast of Dawud was to fast one day and leave the next."]]],
["Sulayman","solomon queen of sheba bilqis","27:15-44;34:12-14;38:30-40;21:81-82",[]],
["Yunus","jonah whale fish","37:139-148;21:87-88;10:98;68:48-50",[["b3416","None of you should say that I am better than Yunus."]]],
["Zakariyya and Yahya","zechariah john","19:2-15;3:37-41;21:89-90",[]],
["Maryam","mary mother of isa","19:16-34;3:35-37;3:42-47;66:12",[["b3815","The best of the women of her time was Maryam."]]],
["Isa","jesus messiah christ son of mary","3:45-59;19:27-36;5:110-118;4:157-159;4:171-172;61:6;43:57-61",[["b3442","The Prophet ﷺ said he is the nearest of people to the son of Maryam, and there was no prophet between them."]]],
["Hud and Salih","aad ad thamud","11:50-68;7:65-79;26:123-158;89:6-9;91:11-15",[["b1035","The people of Aad were destroyed by the west wind."]]],
["Shuayb","madyan shuaib","7:85-93;11:84-95;26:176-190",[]],
["Idris and Ilyas","enoch elijah elisha","19:56-57;37:123-132;6:85-86;38:48",[]],
["Luqman","advice to his son wisdom","31:12-19",[["b4776","When the companions worried about mixing faith with wrong, the Prophet ﷺ pointed them to what Luqman told his son: shirk is a great wrong."]]],
["Dhul Qarnayn","two horned gog magog wall","18:83-98",[]],
["People of the Cave","kahf sleepers","18:9-26",[]],
["Qarun","korah wealth arrogance","28:76-82",[]],
["Pharaoh","firaun tyrant","28:4-6;79:17-26;40:36-37;10:90-92;66:11",[]],
["Asiyah","wife of pharaoh","66:11;28:9",[]],
["Children of Israel","bani israel jews","2:40-61;17:4-8;5:12-13;45:16;61:5-6",[]],
["The Companions","sahabah muhajirun ansar","9:100;48:18;48:29;59:8-9;9:117",[["b3673","Do not insult my companions. Gold the size of Uhud given by one of you would not equal a handful given by one of them."]]],
["Abu Lahab","enemies of islam","111:1-5",[]],
["The elephant army","abraha year of the elephant","105:1-5",[]],
["Badr and Uhud","battles hunayn trench khandaq","3:123-126;8:9-12;3:152-155;9:25-26;33:9-11",[]],
["Isra and Miraj","night journey ascension aqsa jerusalem","17:1;53:13-18",[["b3207","The Prophet ﷺ told of the night he was taken up through the heavens, met the prophets and was given the five prayers."]]]]]
];
(()=>{
let EN=null,at=null,q='',top0=0;
const flat=TOPICS.flatMap(([c,T],i)=>T.map((t,j)=>({id:i+'.'+j,n:t[0],s:t[1],p:t[2].split(';').map(x=>{const[s,r]=x.split(':'),[a,b]=r.split('-').map(Number);return[+s,a,b||a]}),h:t[3]})));
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’‘`]/g,'').replace(/[^a-z]+/g,' ').trim();
const STOP=new Set('what does did do is are was the a an of in on to and or for about say says said quran allah god islam my i can we how why who it that with'.split(' '));
const stem=w=>{const x=w.replace(/(ies|ing|ed|es|s)$/,'');return x.length>3?x:w};
const words=t=>{const w=norm(t).split(' ').filter(Boolean),k=w.filter(x=>!STOP.has(x));return(k.length?k:w)};
const hit=(ws,w)=>w.length<4?ws.some(x=>x===w||x===w+'s'):ws.some(x=>x.startsWith(stem(w)));
flat.forEach(t=>{t.nw=norm(t.n).split(' ');t.sw=norm(t.s).split(' ')});
const find=ks=>flat.map(t=>({t,r:ks.every(k=>hit(t.nw,k))?2:ks.every(k=>hit(t.nw,k)||hit(t.sw,k))?1:0})).filter(x=>x.r).sort((a,b)=>b.r-a.r).map(x=>x.t);
const surahsOf=t=>[...new Set(t.p.map(x=>x[0]))];
const hl=(t,ks)=>esc(t).replace(/[A-Za-z][A-Za-z'’]*/g,w=>ks.some(k=>hit([norm(w)],k))?`<mark>${w}</mark>`:w);
const btn=t=>`<button class="tpt" data-t="${t.id}"><b>${esc(t.n)}</b><small>${t.p.length} passage${t.p.length>1?'s':''}${t.h.length?` · ${t.h.length} hadith`:''}</small></button>`;
const src=i=>i[0]==='b'?['Sahih al-Bukhari '+i.slice(1),'https://sunnah.com/bukhari:'+i.slice(1)]:['Sahih Muslim '+i.slice(1),'https://sunnah.com/muslim:'+i.slice(1)];

window.topicsSheet=()=>{stopList();if(window.hushNow)hushNow();
  const sh=document.createElement('div');sh.className='sheet';
  sh.innerHTML=`<div class="tp"><div class="tph"><button class="tpb" data-back aria-label="Back to all topics" hidden>‹</button><h3 tabindex="-1">Topics</h3><button class="go" data-ok>Done</button></div>
    <div class="tpq"><input type="search" id="tpi" placeholder="What does the Quran say about…" aria-label="Search a topic or a word" autocomplete="off" enterkeyhint="search"></div><div id="tpv"></div></div>`;
  document.body.append(sh);const box=sh.firstChild,v=sh.querySelector('#tpv'),inp=sh.querySelector('#tpi'),head=sh.querySelector('h3');inp.value=q;
  let on=null,run=0,more=30;const off=()=>{if(on){on.classList.remove('on');on.textContent='▶'}on=null;v.querySelectorAll('.now').forEach(x=>x.classList.remove('now'));stopList()};
  const frame=t=>{off();box.classList.toggle('one',!!t);head.textContent=t||'Topics';sh.querySelector('[data-back]').hidden=!t};
  const list=async()=>{at=null;frame();const me=++run,ks=words(q);
    if(!ks.length){v.innerHTML=TOPICS.map(([c,T],i)=>`<details class="tgr" name="tp"><summary><span class="nm">${esc(c)}<small>${T.length} topics</small></span><i class="ch" aria-hidden="true">›</i></summary><div class="tpg">${flat.filter(t=>t.id.startsWith(i+'.')).map(btn).join('')}</div></details>`).join('')+'<p class="tpn">These are the ayat and hadith on each topic. For a ruling on your own situation, ask a scholar.</p>';return}
    const T=find(ks);v.innerHTML=(T.length?`<div class="tpg">${T.slice(0,12).map(btn).join('')}</div>`:'')+'<div id="tpw"><p class="tpn">Searching the whole Quran…</p></div>';
    try{EN=EN||await fetch('/quran/data/en.json').then(r=>{if(!r.ok)throw 0;return r.json()})}catch(e){if(me===run)v.querySelector('#tpw').innerHTML='<p class="tpn">The word search needs a connection the first time. Please try again.</p>';return}
    if(me!==run)return;const R=[];EN.forEach((A,s)=>A.forEach((x,a)=>{const w=norm(x).split(' ');if(ks.every(k=>hit(w,k)))R.push([s+1,a+1])}));
    const say=ks.join(' '),n=new Set(R.map(x=>x[0])).size;
    v.querySelector('#tpw').innerHTML=R.length?`<h4>${R.length} ${R.length>1?'ayat':'ayah'} in ${n} surah${n>1?'s':''} with “${esc(say)}” or a word like it</h4>${R.slice(0,more).map(([s,a])=>`<button class="tpr" data-open="${s}:${a}"><small>${esc(M(s)[1])} ${a}</small>${hl(EN[s-1][a-1],ks)}</button>`).join('')}${R.length>more?`<button class="quiet" data-more>Show more</button>`:''}`
      :`<p class="tpn">${T.length?`The translation does not use the word “${esc(say)}”. The topic${T.length>1?'s':''} above ${T.length>1?'are':'is'} the closest.`:`The Quran does not mention “${esc(say)}” by name in this translation. Try a broader word, such as food, animals or wealth.`}</p>`};
  const one=async id=>{const t=flat.find(x=>x.id===id);if(!t)return;at=id;const me=++run;frame(t.n);box.scrollTop=0;if(window.track)track('topic-'+norm(t.n).replace(/ /g,'-'));
    const S=surahsOf(t);v.innerHTML=`<p class="tpn">In ${S.map(s=>esc(M(s)[1])).join(', ')}</p>`+(t.n==='Despair and suicide'?'<p class="tpc">If you are thinking about ending your life, please do not stay alone with it. Call someone you trust now, or <a class="link" href="https://findahelpline.com" target="_blank" rel="noopener">find a free helpline in your country</a>.</p>':'')+'<div id="tpp"><p class="tpn">Loading…</p></div>'
      +(t.h.length?`<h4>Hadith, in short</h4>${t.h.map(([i,g])=>{const[n,u]=src(i);return`<div class="tph1"><p>${esc(g)}</p><a class="link" href="${u}" target="_blank" rel="noopener">${n} ›</a></div>`}).join('')}`:'');
    try{const D={};await Promise.all(S.map(async s=>{D[s]=await surah(s)}));if(me!==run)return;
      v.querySelector('#tpp').innerHTML=t.p.map(([s,a,b],i)=>{const N=b-a+1,k=N>5?3:N,ay=x=>`<div class="tpa" data-a="${s}:${x}"><p class="qr" lang="ar" dir="rtl">${D[s][x-1][0]} <span class="no">${x.toLocaleString('ar-EG')}</span></p><p class="en">${esc(D[s][x-1][1])}</p></div>`,R=[...Array(N).keys()].map(y=>ay(a+y));
        return`<section class="tps" data-p="${i}"><div class="tpt1"><b>${esc(M(s)[1])} ${a}${b>a?' to '+b:''}</b><button data-hear="${s}:${a}:${b}" aria-label="Listen to ${esc(M(s)[1])} ${a}">▶</button><button data-open="${s}:${a}">Mushaf</button></div>${R.slice(0,k).join('')}${N>k?(N>20?`<button class="quiet" data-open="${s}:${a}">Read all ${N} ayat in the mushaf</button>`:`<div hidden>${R.slice(k).join('')}</div><button class="quiet" data-all>Show all ${N} ayat</button>`):''}</section>`}).join('')}
    catch(e){if(me===run)v.querySelector('#tpp').innerHTML='<p class="tpn">These ayat could not load. Check your connection and try again.</p>'}};
  const back=()=>{list();box.scrollTop=top0},close=()=>{off();run++;sh.remove()};
  let d;inp.oninput=()=>{q=inp.value;more=30;clearTimeout(d);d=setTimeout(list,220)};inp.onkeydown=e=>{if(e.key==='Enter')inp.blur()};
  sh.addEventListener('toggle',e=>{if(e.target.open)sh.querySelectorAll('.tgr[open]').forEach(x=>{if(x!==e.target)x.open=false})},true);
  sh.onclick=e=>{const g=s=>e.target.closest(s);if(e.target===sh||g('[data-ok]')){close();return}
    if(g('[data-back]')){back();return}
    if(g('[data-more]')){more+=60;const y=box.scrollTop;list().then(()=>box.scrollTop=y);return}
    let b=g('[data-t]');if(b){top0=box.scrollTop;one(b.dataset.t);return}
    b=g('[data-all]');if(b){b.previousElementSibling.hidden=false;b.remove();return}
    b=g('[data-open]');if(b){if(!PAGES){toast('One moment, the Quran is loading.');return}close();openAt(PG[b.dataset.open],b.dataset.open);return}
    b=g('[data-hear]');if(b){const same=b===on;off();if(same)return;on=b;b.classList.add('on');b.textContent='⏸';const[s,a,z]=b.dataset.hear.split(':').map(Number),it=[];for(let i=a;i<=z;i++)it.push({s,a:i});
      playList(it,i=>{if(on!==b)return;v.querySelectorAll('.now').forEach(x=>x.classList.remove('now'));const x=b.closest('.tps').querySelector(`[data-a="${s}:${it[i].a}"]`);if(x)x.classList.add('now')},ok=>{if(on!==b)return;off();if(!ok)toast('The recitation could not play. Check your connection.')})}};
  at?one(at):list()};
})();
