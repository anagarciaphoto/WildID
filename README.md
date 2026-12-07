## Setup: Connect Your Free Google Gemini API Key

This app uses a **Bring Your Own Key (BYOK)** setup so your API key stays private in your own browser.

### 1. Get a Free Key
1. Go to [Google AI Studio](https://aistudio.google.com) and sign in with your Google account (no credit card required for the free tier).
2. Open **Get API key** (or **Dashboard → API Keys**) and select **Create API key**.
3. Copy the generated key (`AIza...`) and keep it private.

### 2. Connect It in the App
1. Tap the top setup banner, or scroll to the bottom of the **Identify** tab and open **About & privacy → AI connection**.
2. Leave **Provider** set to **Google Gemini** and paste your key into **API key**.
3. Tap **Save**, then **Test connection**. A reply of `"OK"` confirms it is ready.
4. **Model fallback:** The app defaults to `gemini-3.5-flash`. If the test says that model isn't available, tap **Find models**, choose an active **Flash** model from the list, tap **Save**, and test again.
