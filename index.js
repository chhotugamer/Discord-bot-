const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.on('ready', () => {
  console.log(`Logged in as ${client.user.tag}!`);
});

client.on('messageCreate', (msg) => {
  if (msg.content === 'ping') {
    msg.reply('pong');
  }
});

client.login MTU4MTkxNzc3ODYwNzIxMDY1OA.Gtv05P.K2EWQ-IzhmLJ_1DJ1aMicEcIDu0xZYKJNVYrV8
