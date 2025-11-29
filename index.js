const { Client, GatewayIntentBits } = require("discord.js");

// ================= BOT SETUP ================= //
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// ================= KEYWORD CLIPS ================= //
const clips = {
  "bellingham": "https://youtu.be/qU5hUMf317c?si=-i8iesMoBxrphTsQ"
};

// Reply clip automatically when keyword is said
client.on("messageCreate", (msg) => {
  if (msg.author.bot) return;

  const text = msg.content.toLowerCase();
  for (const keyword in clips) {
    if (text.includes(keyword)) {
      msg.reply(`Here’s the **${keyword}** clip 👉 ${clips[keyword]}`);
    }
  }
});

// ================= RESPONSE SYSTEM ================= //
let waitingForYouTubeConfirmation = new Set();

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  const content = message.content.toLowerCase();

  // If user asks how to get clips
  if (
    content.includes("how do i find a clip") || 
    content.includes("how to find clips") || 
    content.includes("where to get clips")
  ) {
    message.reply(
      "**You can get clips from our server here:**\n" +
      "📁 <#1401774116037460009>\n" +
      "📁 <#1224706551357378564>\n" +
      "📁 <#1287796821527105667>\n" +
      "📁 <#1277973737517482128>\n\n" +
      "🔥 **Best option:** <#1413930461922721943> (No7am Vault)\n\n" +
      "Would you like the YouTube clips channel link as well? (yes/no)"
    );

    waitingForYouTubeConfirmation.add(message.author.id);
    return;
  }

  // If user answers yes/no
  if (waitingForYouTubeConfirmation.has(message.author.id)) {
    if (content.includes("yes") || content.includes("yea") || content.includes("ya") || content.includes("sure")) {
      message.reply("Here you go 🎥 https://www.youtube.com/@no7amclips");
    } else {
      message.reply("No problem! Ask anytime 😄");
    }
    waitingForYouTubeConfirmation.delete(message.author.id);
  }
});

// ================= LOGIN BOT ================= //
client.on("ready", () => {
  console.log(`🚀 Bot logged in as ${client.user.tag}`);
});
require("dotenv").config();
client.login(process.env.TOKEN);

