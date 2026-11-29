const express = require('express');
const { Telegraf, Markup } = require('telegraf');

const BOT_TOKEN = process.env.BOT_TOKEN || "8723516859:AAEw5LS89x5cfV5fkpqC4RNBBKovfnKvjrg";
const PORT = process.env.PORT || 5500;

if (!BOT_TOKEN) {
  console.error('Xato: BOT_TOKEN kiritilmagan!');
  process.exit(1);
}

const BTN_MENU = '🍔 Menyu';
const BTN_CONTACT = '📞 Bog‘lanish';
const BTN_ADDRESS = '📍 Manzil';

const bot = new Telegraf(BOT_TOKEN);

const keyboard = Markup.keyboard([[BTN_MENU], [BTN_CONTACT, BTN_ADDRESS]]).resize();

bot.start((ctx) => ctx.reply("🍔 Burger House'ga xush kelibsiz!", keyboard));

bot.hears(BTN_MENU, (ctx) =>
  ctx.reply(
    [
      '🍔 Bizning menyu:',
      '',
      '1. Klassik Burger — 25 000 so‘m',
      '2. Cheeseburger — 28 000 so‘m',
      '3. Double Burger — 38 000 so‘m',
      '4. Chicken Burger — 24 000 so‘m',
    ].join('\n')
  )
);

bot.hears(BTN_CONTACT, (ctx) =>
  ctx.reply('📞 Telefon: +998 90 123 45 67\n🕐 Ish vaqti: 10:00 — 23:00')
);

bot.hears(BTN_ADDRESS, (ctx) =>
  ctx.reply('📍 Manzil: Toshkent shahri, Amir Temur ko‘chasi, 1-uy')
);

bot.catch((err) => console.error('Bot xatosi:', err));

// Long polling
bot.launch().catch((err) => {
  console.error('Botni ishga tushirib bo‘lmadi:', err);
  process.exit(1);
});
console.log('Bot long polling orqali ishga tushdi');

const app = express();
app.get('/', (req, res) => res.send('Bot is running'));
app.listen(PORT, '0.0.0.0', () => console.log(`Server ${PORT}-portda ishlayapti`));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
