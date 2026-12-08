{
  "name": "aternosbot",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "start": "node index.js"
  },
  "dependencies": {
    "mineflayer": "^4.20.0"
  }
}
const mineflayer = require('mineflayer');
// 🛡️ Захист від падіння всього JS-процесу
process.on('uncaughtException', (err) => {
  console.log('⚠️ Перехоплено внутрішню помилку:', err.message);
});

process.on('unhandledRejection', (reason) => {
  console.log('⚠️ Перехоплено необроблену помилку:', reason);
});

function createMyBot() {
  console.log('🔄 Спроба підключення до сервера...');
  
  const bot = mineflayer.createBot({
    host: 'uavanilasmp.aternos.me',
    port: 63112,
    username: 'AternosBot',
    version: '1.21.1',
    checkTimeoutInterval: 60 * 1000
  });

  // Вимикаємо фізику одразу при авторизації (проти кіків за рух)
  bot.on('login', () => {
    if (bot.physics) {
      bot.physicsEnabled = false;
    }
  });

  bot.on('spawn', () => {
    console.log('🟢 УРА! Бот успішно зайшов і зафіксувався на сервері!');
    if (bot.physics) {
      bot.physicsEnabled = false;
    }
  });

  bot.on('kicked', (reason) => {
    console.log('❌ Бота кікнули з причини:', typeof reason === 'object' ? JSON.stringify(reason) : reason);
  });

  bot.on('error', (err) => {
    console.log('❌ Помилка мережі/зєднання:', err.message);
  });

  bot.on('end', (reason) => {
    console.log('⚠️ Бот відключився. Причина:', reason);
    console.log('⏳ Чекаємо 10 секунд перед автоматичним перезапуском...');
    
    // Очищаємо об'єкт бота та перезапускаємо через 10 сек
    try {
      bot.removeAllListeners();
    } catch (e) {}

    setTimeout(() => {
      createMyBot();
    }, 10000);
  });
}

// Запуск бота
createMyBot();
