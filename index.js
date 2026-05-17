const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

const token = '8999724190:AAG-EAkARJk18YKhEZfDhl1aUASWufAJi54';

const bot = new TelegramBot(token, {
  polling: true
});

// СТАРТ
bot.onText(/\/start/, (msg) => {

  bot.sendMessage(
    msg.chat.id,
    '🚗 Штурман запущен!\n\nВыберите функцию:',
    {
      reply_markup: {
        keyboard: [
          ['🗺️ Маршруты', '⛽ АЗС'],
          ['⚠️ Штрафы', '💸 Расходы'],
          ['🆘 Помощь', '🎙️ AI'],
          ['📍 Геолокация', '📞 Экстренно'],
          ['⭐ PRO']
        ],
        resize_keyboard: true
      }
    }
  );

});

// ОБРАБОТКА КНОПОК
bot.on('message', async (msg) => {

  const text = msg.text;
  const chatId = msg.chat.id;

  // МАРШРУТЫ
  if (text === '🗺️ Маршруты') {

    bot.sendMessage(
      chatId,
      '🛣️ Введите маршрут:\n\nПример:\nМосква → Санкт-Петербург'
    );

  }

  // АЗС
  if (text === '⛽ АЗС') {

    bot.sendMessage(
      chatId,
      '⛽ Поиск АЗС:\n\n• Лукойл\n• Газпром\n• Роснефть\n\n📍 GPS будет добавлен позже.'
    );

  }

  // ШТРАФЫ
  if (text === '⚠️ Штрафы') {

    bot.sendMessage(
      chatId,
      '🚨 Проверка штрафов:\n\nВведите номер автомобиля.'
    );

  }

  // РАСХОДЫ
  if (text === '💸 Расходы') {

    bot.sendMessage(
      chatId,
      '💰 Учёт расходов:\n\n• Топливо\n• Ремонт\n• Парковка\n• Штрафы'
    );

  }

  // ПОМОЩЬ
  if (text === '🆘 Помощь') {

    bot.sendMessage(
      chatId,
      '🆘 Помощь на дороге:\n\n📞 Эвакуатор\n📞 Механик\n📞 Поддержка'
    );

  }

  // AI
  if (text === '🎙️ AI') {

    bot.sendMessage(
      chatId,
      '🤖 AI помощник активирован.\n\nНапишите любой вопрос.'
    );

  }

  // ГЕОЛОКАЦИЯ
  if (text === '📍 Геолокация') {

    bot.sendMessage(
      chatId,
      '📍 Отправьте свою геолокацию.',
      {
        reply_markup: {
          keyboard: [
            [{
              text: '📍 Отправить геолокацию',
              request_location: true
            }]
          ],
          resize_keyboard: true
        }
      }
    );

  }

  // ГЕОЛОКАЦИЯ ПОЛЬЗОВАТЕЛЯ
  if (msg.location) {

    const lat = msg.location.latitude;
    const lon = msg.location.longitude;

    bot.sendMessage(
      chatId,
      `📍 Ваша геолокация:\nШирота: ${lat}\nДолгота: ${lon}`
    );

  }

  // ЭКСТРЕННО
  if (text === '📞 Экстренно') {

    bot.sendMessage(
      chatId,
      '🚨 Экстренные номера:\n\n112 — Служба спасения\n102 — Полиция\n103 — Скорая'
    );

  }

  // PRO
  if (text === '⭐ PRO') {

    bot.sendMessage(
      chatId,
      '⭐ PRO версия:\n\n• AI навигация\n• Автопоиск АЗС\n• Голосовой помощник'
    );

  }

  // AI ОТВЕТ
  if (
    text &&
    !text.startsWith('/') &&
    text !== '🗺️ Маршруты' &&
    text !== '⛽ АЗС' &&
    text !== '⚠️ Штрафы' &&
    text !== '💸 Расходы' &&
    text !== '🆘 Помощь' &&
    text !== '🎙️ AI' &&
    text !== '📍 Геолокация' &&
    text !== '📞 Экстренно' &&
    text !== '⭐ PRO'
  ) {

    bot.sendMessage(
      chatId,
      `🤖 AI ответ:\n\nВы написали:\n${text}`
    );

  }

});

console.log('🚗 Штурман полностью запущен');