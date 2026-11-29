# 🍔 Burger House Telegram Bot

Node.js, Express.js va Telegraf.js asosidagi oddiy Telegram bot (long polling).

## Imkoniyatlar

- `/start` — "🍔 Burger House'ga xush kelibsiz!" xabari
- 🍔 Menyu — burgerlar va narxlar
- 📞 Bog‘lanish — telefon va ish vaqti
- 📍 Manzil — manzil
- `GET /` — `Bot is running`

## Lokal ishga tushirish

1. Telegramda [@BotFather](https://t.me/BotFather) orqali bot yarating va tokenni oling.
2. Paketlarni o‘rnating:
   ```bash
   npm install
   ```
3. Botni ishga tushiring:
   ```bash
   # Linux / macOS
   BOT_TOKEN=sizning_tokeningiz npm start

   # Windows (PowerShell)
   $env:BOT_TOKEN="sizning_tokeningiz"; npm start
   ```

## Render'ga deploy qilish

1. Loyihani GitHub'ga yuklang (`.env` yuklanmaydi — `.gitignore`da bor).
2. [Render](https://render.com) → **New** → **Web Service** → repozitoriyni tanlang.
3. Sozlamalar:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. **Environment** bo‘limida `BOT_TOKEN` o‘zgaruvchisini qo‘shing.
5. **Deploy** tugmasini bosing.

(Yoki `render.yaml` orqali **Blueprint** sifatida deploy qilishingiz mumkin.)

## Eslatma

Render'ning bepul rejasida servis 15 daqiqa so‘rov bo‘lmasa uxlab qoladi va bot javob bermay qo‘yadi. Uni uyg‘oq saqlash uchun [UptimeRobot](https://uptimerobot.com) kabi xizmat bilan `GET /` manzilini har 5 daqiqada ping qiling.

## Ma'lumotlarni o‘zgartirish

Menyu, telefon va manzil matnlari `index.js` ichida — to‘g‘ridan-to‘g‘ri tahrirlang.
