// Telegram-бот POIZON.BY.
// Делает одну вещь, но делает её полностью сам: открывает Mini App для пользователя.
// Никакой настройки в @BotFather для кнопки уже не нужно — кнопка меню
// устанавливается прямо из кода при старте (setChatMenuButton).

const { Telegraf, Markup } = require('telegraf');

function createBot(token, miniAppUrl) {
  const bot = new Telegraf(token);

  bot.start(async (ctx) => {
    await ctx.reply(
      'Добро пожаловать в POIZON.BY 👟\nДоставка товаров с Poizon в Беларусь.\n\nНажмите кнопку ниже, чтобы открыть каталог:',
      Markup.inlineKeyboard([
        Markup.button.webApp('🛍 Открыть магазин', miniAppUrl),
      ])
    );
  });

  bot.command('shop', (ctx) => {
    ctx.reply(
      'Открыть магазин:',
      Markup.inlineKeyboard([Markup.button.webApp('🛍 Открыть магазин', miniAppUrl)])
    );
  });

  bot.command('help', (ctx) => {
    ctx.reply('/start — открыть магазин\n/shop — то же самое, если кнопка пропала из чата');
  });

  // Постоянная кнопка слева от поля ввода — настраивается из кода,
  // поэтому BotFather не нужно трогать руками вообще.
  bot.telegram.setChatMenuButton({
    menu_button: { type: 'web_app', text: 'Магазин', web_app: { url: miniAppUrl } },
  }).catch((err) => console.warn('Не удалось установить кнопку меню:', err.message));

  bot.catch((err, ctx) => {
    console.error('Ошибка бота на обновлении', ctx.updateType, err);
  });

  return bot;
}

module.exports = { createBot };
