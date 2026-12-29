# My Quran on Google Play: your kit

Everything the Play Store asks for is ready. Do these steps on a computer, in order.

## Step 1. Create your Google Play developer account (once)

1. Go to **play.google.com/console** and sign in with the Google account you want to own the app.
2. Choose **Yourself** (a personal account).
3. Pay the one-time registration fee and verify your identity. Google may take a few days to confirm it.

## Step 2. Build the app with PWABuilder (about 10 minutes)

1. Go to **pwabuilder.com**.
2. Type **https://nowyouhavelanded.com/quran/** and press Start.
3. When it finishes checking, click **Package for stores**, then **Android**, then **Generate package**.
4. Fill in these options (open "All settings" to see them all):
   - Package ID: **com.nowyouhavelanded.myquran**
   - App name: **My Quran: Daily Hifz**
   - Launcher name: **My Quran**
   - App version: **1.0.0**, version code **1**
   - Host: **nowyouhavelanded.com**
   - Start URL: **/quran/?source=app**
   - Theme color: **#0b2a26**, background color: **#fbf6ea**
   - Signing key: **Create new** (fill in your name; choose a password and write it down)
5. Click **Download**. You get a zip file.

**Keep that zip safe forever.** Copy it to iCloud Drive or Google Drive. The signing key inside it is needed to send updates to the app. If it is ever lost, Google can reset it through Play Console, but that takes time.

## Step 3. Send Claude the assetlinks file

Inside the zip there is a file called **assetlinks.json**. Open it and paste its contents to Claude. Claude will put it on the website, which proves the app and the site belong together and removes the browser bar at the top of the app.

(After Step 4, Google gives the app a second key fingerprint. Claude will add that one too.)

## Step 4. Create the app in Play Console

1. In Play Console, click **Create app**.
   - App name: **My Quran: Daily Hifz**
   - Default language: English
   - App or game: **App**
   - Free or paid: **Free**
2. Go to **Testing > Closed testing**, create a track, and upload the **.aab** file from the zip.
3. Add at least **12 testers** by their Gmail addresses (family and friends with Android phones). They must stay opted in for **14 days in a row**.
4. After 14 days, apply for **production access**. Google reviews it, and then the app goes public.

## Store listing (copy and paste)

**App name** (30 characters max)
My Quran: Daily Hifz

**Short description** (80 characters max)
Read, memorize and reflect on the Quran, and see what it says on 215 topics.

**Full description** (4000 characters max)

I built My Quran because I want to stop reading the Quran and praying my solat on autopilot. I care more about the quality of what I read, and how well I understand it, than how much of it I read. Little intentional efforts add up.

You open a real mushaf page with tajweed colours, recite along with your reciter and stop wherever you like. The app keeps your place, and tomorrow you go on from the next ayah.

WHAT DOES THE QURAN SAY ABOUT IT?
Look up marriage, inheritance, anger, debt, grief or any of 215 topics. Each one opens with a short note, then shows you the ayat, the surahs they are in and, for most topics, hadith from Bukhari and Muslim. You can also type any word and find every ayah that uses it in the English translation.

SEE HOW MUCH YOU KNOW
The app shows how much of the Quran you have memorized as a percentage. It does the same for each juz and each surah, so you can see how far you have come.

REFLECT ON IT
The reflections follow the themes of each surah, so you come away knowing what it talks about. You may not know the line by line meaning of Suratul Takathur yet, but you will know it is the surah about people who are so busy chasing more that they only stop at the grave. You will know Suratul Humazah as the one about those who mock others and pile up wealth. Just knowing the Quran by its themes is a great achievement.

When you finish a passage, the app asks you one question about it. In Surah Yasin, for example, it asks: "He revives the dead earth and brings grain from it. What in you have you called dead that He has not?"

You can write your answer or just sit with it. I often end mine in prayer. When you come back to review the surah, your words are waiting for you, and you can add what you see in it now. There are 424 questions across all 114 surahs, written in the spirit of Imam al-Ghazali.

YOU ALSO GET
• The whole Quran on standard mushaf pages, by surah or by juz
• Eight reciters, with speed and repeat
• Repeat for a single ayah, and lessons for just one ayah
• A tajweed guide with 25 rules and examples you can hear
• The English meaning, one tap away
• A daily streak with rest days, and a reminder if you want one
• A private journal and cloud save
• Seven looks to choose from

It is free, with no ads and no sign-up.

The topics show you what the texts say. For a ruling on your own situation, please ask a scholar.

Quran data and tajweed page fonts provided by Quran Foundation. Mushaf pages and lettering: King Fahd Complex. Arabic text: King Fahd Complex (QuranEnc). English: Saheeh International (Tanzil). Recitation: Quran Foundation and EveryAyah.

**App category:** Education
**Tags:** Quran, Islam, Hifz, Education
**Contact email:** your own email address (it is shown on the store page)
**Website:** https://nowyouhavelanded.com/quran/
**Privacy policy:** https://nowyouhavelanded.com/quran/privacy/
**Terms of use:** https://nowyouhavelanded.com/quran/terms/

## Graphics (all in the quran/store folder of the website)

- App icon, 512 x 512: https://nowyouhavelanded.com/quran/icons/icon-512.png
- Feature graphic, 1024 x 500: https://nowyouhavelanded.com/quran/store/feature-graphic.png
- Phone screenshots, 1080 x 1920, in this order (retaken 29 Dec 2026, Zellige look):
  - https://nowyouhavelanded.com/quran/store/shot-1.png (Home)
  - https://nowyouhavelanded.com/quran/store/shot-2.png (a mushaf page with tajweed colours)
  - https://nowyouhavelanded.com/quran/store/shot-3.png (Topics)
  - https://nowyouhavelanded.com/quran/store/shot-4.png (memorizing)
  - https://nowyouhavelanded.com/quran/store/shot-5.png (How much I know)
  - https://nowyouhavelanded.com/quran/store/shot-6.png (a reflection question in Surah Yasin)
  - https://nowyouhavelanded.com/quran/store/shot-7.png (the tajweed guide)

Open each link on your computer, right-click the picture and choose Save image, then upload it in Play Console.

## Questions Play Console asks

**Content rating questionnaire:** Category: All other app types. Answer **Yes** to online content (recitation and surahs load from the internet) and **Yes** to news or educational product. Answer **No** to everything else. The result will be rated for everyone.

**Target audience:** choose **13 and over**. (Choosing younger ages adds extra rules for apps aimed at children. You can change this later.)

**Ads:** No, the app does not contain ads.

**Data safety:**
- Does your app collect or share user data? **Yes, it collects** (it does not share).
- Data types collected:
  - **App activity > Other actions** (memorization progress and streak, for the cloud save). Purpose: App functionality.
  - **App activity > App interactions** (anonymous visit counts through GoatCounter). Purpose: Analytics.
  - **App activity > Other user-generated content** (the reflections a user chooses to write, included in the cloud save). Purpose: App functionality.
  - **Location > Approximate location** (GoatCounter estimates it from the IP address). Purpose: Analytics.
  - **Device or other IDs** (from the daily reminder, 27 Dec 2026: the private notification address of a phone, with the hour and time zone, only if the reader turns the reminder on). Collected, not shared, optional. Purpose: App functionality.
  - Nothing else: no name, email, precise location, contacts or photos.
- Is data encrypted in transit? **Yes.**
- Can users request that their data be deleted? **Yes** (through the contact email; they give their cloud code).
- Is collection optional? Progress is required for the app to work; reflections are optional.

**App access:** All features are available without special access or login.

**Government app / financial features / health:** No.
