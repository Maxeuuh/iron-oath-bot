import 'dotenv/config';
import { Client, GatewayIntentBits, Partials, Events } from 'discord.js';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,              // nécessaire pour slash cmds
    GatewayIntentBits.GuildMembers,        // utile pour lier les comptes / rôles
    GatewayIntentBits.GuildMessages,       // utile plus tard si tu veux écouter des messages
    GatewayIntentBits.MessageContent       // utile plus tard
  ],
  partials: [Partials.Channel]
});

client.once(Events.ClientReady, (c) => {
  console.log(`🤖 Connecté en tant que ${c.user.tag}`);
});

// Simple handler pour vérifier que le bot répond
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'inv') {
    await interaction.reply({ content: 'Ton inventaire arrivera ici 👀', ephemeral: true });
  } else if (interaction.commandName === 'link') {
    const code = interaction.options.getString('code');
    await interaction.reply({ content: `Ok, on tentera de lier le code: \`${code}\``, ephemeral: true });
  } else if (interaction.commandName === 'add') {
    await interaction.reply({ content: 'Ajout — bientôt branché à Supabase ✅', ephemeral: true });
  } else if (interaction.commandName === 'remove') {
    await interaction.reply({ content: 'Retrait — bientôt branché à Supabase ✅', ephemeral: true });
  }
});

client.login(process.env.DISCORD_TOKEN);
