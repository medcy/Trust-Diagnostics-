# Trust Diagnostics — Website Handoff & Sheet Setup

Because this is a static website (`HTML/CSS/JS`) that runs in any browser without needing a backend server, configuration is stored in **`config.js`** instead of a server-side `.env` file.

When handing this folder over, the new owner only needs to edit **`config.js`**:

```js
window.APP_CONFIG = {
  SHEET_WEBHOOK_URL: "PASTE_THEIR_URL_HERE",
  WHATSAPP_NUMBER: "919866958413"
};
```

---

## Option 1: Connect Their Google Sheet
1. Open their Google Sheet (or upload their `.xlsx` file to Google Drive and open it as a Google Sheet).
2. Click **Extensions → Apps Script**.
3. Paste the code from `google-apps-script.gs` and click **Save**.
4. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. Copy the **Web app URL** and paste it into `SHEET_WEBHOOK_URL` inside `config.js`.

---

## Option 2: Connect Their Microsoft Excel Sheet (Excel Online / OneDrive)
1. Upload their `.xlsx` file to **OneDrive** or **SharePoint** and format the appointment columns as an **Excel Table** (`Timestamp`, `Source`, `Patient Name`, `Phone Number`, `Test / Package`, `Visit Type / Slot`, `Address / Notes`).
2. Open **Microsoft Power Automate** (`make.powerautomate.com`) → **Create → Instant cloud flow**.
3. Choose trigger: **When an HTTP request is received**.
4. Add action: **Excel Online (Business) → Add a row into a table**, and map the JSON fields (`source`, `name`, `phone`, `test`, `visitType` / `slot`, `address`).
5. Save the flow, copy the generated **HTTP POST URL**, and paste it into `SHEET_WEBHOOK_URL` inside `config.js`.
