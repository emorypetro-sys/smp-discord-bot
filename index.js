const { Client, GatewayIntentBits } = require('discord.js');
const { status } = require('minecraft-server-util');

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const DISCORD_TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = process.env.CHANNEL_ID;
const MINECRAFT_HOST = process.env.MINECRAFT_HOST;
const MINECRAFT_PORT = 25565;
const MAX_PLAYERS = 20;

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
    updatePlayerCount();
    setInterval(updatePlayerCount, 30000); // every 30s
});

async function updatePlayerCount() {
    try {
        const response = await status(MINECRAFT_HOST, { port: MINECRAFT_PORT });
        const online = response.players.online;

        const channel = await client.channels.fetch(CHANNEL_ID);

        if (channel.isVoiceBased()) {
            await channel.setName(`🟢 SMP Online: ${online}/${MAX_PLAYERS}`);
        } else {
            await channel.send(`Players Online: ${online}/${MAX_PLAYERS}`);
        }

        console.log(`Updated player count: ${online}/${MAX_PLAYERS}`);
    } catch (err) {
        console.log('Error fetching server status:', err);
    }
}

client.login(DISCORD_TOKEN);