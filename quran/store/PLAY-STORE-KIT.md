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

**Keep that zip safe forever.** Copy it to iCloud Drive or Google Drive. The signing key inside it is the only way to send updates to the app. If it is lost, the app can never be updated.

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
Memorize the Quran half a page a day. Recite along, keep your streak, reflect.

**Full description**

My Quran helps you memorize the Quran a little every day, the way it lasts: slowly, steadily, and with your heart present.

Each day the app gives you half a page of the mushaf, always ending where a thought is complete. You recite along with your favourite reciter in one continuous recitation, three times by default or as many times as you choose, while each ayah lights up as it is recited. Tajweed colours show you where to stretch, merge, hide and echo the sounds. When you finish, a quiet moment shows you the meaning of what you just memorized. Each time you complete a passage, it asks you one question about that passage to sit with, in the spirit of Imam al-Ghazali's inner acts of recitation. You can write what comes to you, and your reflections gather into a journal of your own.

A daily streak keeps you coming back. One lesson a day keeps your flame alight, and every seven days you earn a rest day, so one busy day never undoes your effort.

What you will find inside:
• Half a page a day, ending on a complete thought
• Continuous recitation by eight reciters: Alafasy, Sudais, Abdul Basit, Al-Husary, Al-Minshawi, Al-Shuraim, Al-Shatri and Ar-Rifai
• Recitation speed of 1x, 1.5x or 2x, and 1, 3, 5, 7 or 10 repetitions
• Tajweed colours with a simple colour key
• Start with the surahs you already know and finish what you started
• Read, review and reflect on every surah you carry
• A reflection question for each theme in a surah, with your own journal
• A daily streak with rest days
• Three looks: Night mushaf, Dawn, and Ink and paper
• Cloud save with a private code, so a new phone brings everything back
• Free, with no ads and no sign-up

Quran data provided by Quran Foundation. Arabic text: King Fahd Complex Uthmani text (QuranEnc). English meaning: Saheeh International (Tanzil). Recitation through the Quran Foundation and EveryAyah.

Made by Nafeezie at nowyouhavelanded.com.

**App category:** Education
**Tags:** Quran, Islam, Hifz, Education
**Contact email:** your own email address (it is shown on the store page)
**Website:** https://nowyouhavelanded.com/quran/
**Privacy policy:** https://nowyouhavelanded.com/quran/privacy/
**Terms of use:** https://nowyouhavelanded.com/quran/terms/

## Graphics (all in the quran/store folder of the website)

- App icon, 512 x 512: https://nowyouhavelanded.com/quran/icons/icon-512.png
- Feature graphic, 1024 x 500: https://nowyouhavelanded.com/quran/store/feature-graphic.png
- Phone screenshots, 1080 x 2160:
  - https://nowyouhavelanded.com/quran/store/shot-1.png (your streak and today's portion, Night mushaf)
  - https://nowyouhavelanded.com/quran/store/shot-2.png (recite along, Dawn)
  - https://nowyouhavelanded.com/quran/store/shot-3.png (a quiet moment, Ink and paper)
  - https://nowyouhavelanded.com/quran/store/shot-4.png (choose your reciter)

Open each link on your computer, right-click the picture and choose Save image, then upload it in Play Console.

## Questions Play Console asks

**Content rating questionnaire:** Category: Reference, News, or Educational. Answer **No** to everything (no violence, no user chat, no sharing of location, no purchases). The result will be rated for everyone.

**Target audience:** choose **13 and over**. (Choosing younger ages adds extra rules for apps aimed at children. You can change this later.)

**Ads:** No, the app does not contain ads.

**Data safety:**
- Does your app collect or share user data? **Yes, it collects** (it does not share).
- Data types collected:
  - **App activity > Other actions** (memorization progress and streak, for the cloud save). Purpose: App functionality.
  - **App activity > App interactions** (anonymous visit counts through GoatCounter). Purpose: Analytics.
  - **App activity > Other user-generated content** (the reflections a user chooses to write, included in the cloud save). Purpose: App functionality.
  - Nothing else: no name, email, location, contacts, photos or device IDs.
- Is data encrypted in transit? **Yes.**
- Can users request that their data be deleted? **Yes** (through the contact email; they give their cloud code).
- Is collection optional? Progress is required for the app to work; reflections are optional.

**App access:** All features are available without special access or login.

**Government app / financial features / health:** No.
