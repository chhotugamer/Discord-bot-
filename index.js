const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  PermissionsBitField,
} = require("discord.js");

const TOKEN = "MTU4MTkxNzc3ODYwNzIxMDY1OA.GarYAV.BHRbPosK0ew-FXxILa-HgbjybaO8SG4nLkfrC8";
const PREFIX = "!";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

// अलग-अलग रेडीमेड फोटो लिंक्स (आप अपनी पसंद के फोटो URL भी जोड़ सकते हैं)
const PHOTO_GALLERY = {
  nature: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1000",
  gaming: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1000",
  space: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1000",
  cat: "https://cataas.com/cat",
  dog: "https://dog.ceo/api/breeds/image/random",
};

client.once("ready", () => {
  console.log(`✅ Bot online as ${client.user.tag}`);
  client.user.setActivity(`${PREFIX}help | Ready`, { type: 0 });
});

client.on("messageCreate", async (message) => {
  if (message.author.bot || !message.guild) return;
  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/\s+/);
  const command = args.shift().toLowerCase();

  try {
    // 1. Help Command
    if (command === "help") {
      const helpEmbed = new EmbedBuilder()
        .setColor(0x5865f2)
        .setTitle("🤖 Bot Commands List")
        .setDescription(`Prefix: \`${PREFIX}\``)
        .addFields(
          {
            name: "🖼️ Photo & Media",
            value: "`!photo nature` | `!photo gaming` | `!photo space` | `!cat` | `!dog` | `!avatar [@user]`",
          },
          {
            name: "📊 Info & Utility",
            value: "`!ping` | `!serverinfo` | `!say <message>`",
          },
          {
            name: "🛡️ Moderation",
            value: "`!clear <1-100>` | `!kick @user [reason]`",
          }
        )
        .setFooter({ text: `Requested by ${message.author.username}` })
        .setTimestamp();

      await message.reply({ embeds: [helpEmbed] });
    }

    // 2. Ping Command
    else if (command === "ping") {
      const latency = Math.round(client.ws.ping);
      await message.reply(`🏓 Pong! Bot latency: **${latency}ms**`);
    }

    // 3. Server Info Command
    else if (command === "serverinfo") {
      const infoEmbed = new EmbedBuilder()
        .setColor(0x00b0f4)
        .setTitle(`📌 ${message.guild.name}`)
        .setThumbnail(message.guild.iconURL({ dynamic: true }) || null)
        .addFields(
          { name: "👑 Owner ID", value: `\`${message.guild.ownerId}\``, inline: true },
          { name: "👥 Members", value: `\`${message.guild.memberCount}\``, inline: true },
          { name: "🆔 Server ID", value: `\`${message.guild.id}\``, inline: false }
        );

      await message.reply({ embeds: [infoEmbed] });
    }

    // 4. Photo Command (!photo nature / gaming / space)
    else if (command === "photo") {
      const topic = (args[0] || "nature").toLowerCase();
      const url = PHOTO_GALLERY[topic];

      if (!url) {
        return message.reply(
          "⚠️ उपलब्ध फोटो कैटेगरी: `nature`, `gaming`, `space`। उदाहरण: `!photo nature`"
        );
      }

      const photoEmbed = new EmbedBuilder()
        .setColor(0x2ecc71)
        .setTitle(`🖼️ ${topic.toUpperCase()} Photo`)
        .setImage(url)
        .setFooter({ text: `Requested by ${message.author.username}` });

      await message.reply({ embeds: [photoEmbed] });
    }

    // 5. Cat Photo Command (!cat)
    else if (command === "cat") {
      const uniqueCatUrl = `${PHOTO_GALLERY.cat}?t=${Date.now()}`;
      const catEmbed = new EmbedBuilder()
        .setColor(0xf39c12)
        .setTitle("🐱 Cute Cat")
        .setImage(uniqueCatUrl);

      await message.reply({ embeds: [catEmbed] });
    }

    // 6. Dog Photo Command (!dog)
    else if (command === "dog") {
      const res = await fetch(PHOTO_GALLERY.dog);
      const data = await res.json();

      const dogEmbed = new EmbedBuilder()
        .setColor(0xe67e22)
        .setTitle("🐶 Cute Dog")
        .setImage(data.message);

      await message.reply({ embeds: [dogEmbed] });
    }

    // 7. User Avatar Command (!avatar)
    else if (command === "avatar") {
      const targetUser = message.mentions.users.first() || message.author;
      const avatarEmbed = new EmbedBuilder()
        .setColor(0x9b59b6)
        .setTitle(`🖼️ ${targetUser.username}'s Avatar`)
        .setImage(targetUser.displayAvatarURL({ size: 1024, dynamic: true }));

      await message.reply({ embeds: [avatarEmbed] });
    }

    // 8. Say Command (!say hello)
    else if (command === "say") {
      const textToSay = args.join(" ");
      if (!textToSay) {
        return message.reply(`⚠️ कुछ लिखो तो सही! उदाहरण: \`${PREFIX}say Namaste\``);
      }
      await message.channel.send(textToSay);
    }

    // 9. Clear Messages Command (!clear 10)
    else if (command === "clear") {
      if (!message.member.permissions.has(PermissionsBitField.Flags.ManageMessages)) {
        return message.reply("❌ आपके पास मैसेज डिलीट करने की परमिशन नहीं है।");
      }

      const count = parseInt(args[0], 10);
      if (!count || count < 1 || count > 100) {
        return message.reply(`⚠️ 1 से 100 के बीच कोई संख्या लिखें। उदाहरण: \`${PREFIX}clear 10\``);
      }

      const deleted = await message.channel.bulkDelete(count, true);
      const confirmMsg = await message.channel.send(`🧹 **${deleted.size}** मैसेज डिलीट हो गए।`);
      setTimeout(() => confirmMsg.delete().catch(() => {}), 3000);
    }

    // 10. Kick Member Command (!kick @user reason)
    else if (command === "kick") {
      if (!message.member.permissions.has(PermissionsBitField.Flags.KickMembers)) {
        return message.reply("❌ आपके पास किसी मेंबर को किक करने की परमिशन नहीं है।");
      }

      const member = message.mentions.members.first();
      if (!member) {
        return message.reply(`⚠️ किसी यूज़र को मेंशन करें। उदाहरण: \`${PREFIX}kick @user spam\``);
      }

      if (!member.kickable) {
        return message.reply("❌ मैं इस यूज़र को किक नहीं कर सकता (शायद उनकी रोल मेरे या आपसे ऊपर है)।");
      }

      const reason = args.slice(1).join(" ") || "No reason provided";
      await member.kick(reason);
      await message.reply(`👢 **${member.user.tag}** को किक कर दिया गया। कारण: *${reason}*`);
    }
  } catch (err) {
    console.error("Command error:", err);
    await message.reply("⚠️ कमांड चलाते समय कोई दिक्कत आई, कृपया दोबारा कोशिश करें।").catch(() => {});
  }
});

client.login(TOKEN);
