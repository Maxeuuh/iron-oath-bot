import 'dotenv/config';
import { REST, Routes, SlashCommandBuilder } from 'discord.js';

const commands = [
  new SlashCommandBuilder()
    .setName('link')
    .setDescription('Lier ton compte site avec Discord via un code')
    .addStringOption(o => o.setName('code').setDescription('Code affiché sur le site').setRequired(true)),
  new SlashCommandBuilder()
    .setName('inv')
    .setDescription('Afficher ton inventaire'),
  new SlashCommandBuilder()
    .setName('add')
    .setDescription('Ajouter des ressources à ton inventaire')
    .addStringOption(o => o.setName('ressource').setDescription('Nom de la ressource').setRequired(true))
    .addIntegerOption(o => o.setName('stacks').setDescription('Nombre de stacks (64)'))
    .addIntegerOption(o => o.setName('unites').setDescription('Unités supplémentaires')),
  new SlashCommandBuilder()
    .setName('remove')
    .setDescription('Retirer des ressources de ton inventaire')
    .addStringOption(o => o.setName('ressource').setDescription('Nom de la ressource').setRequired(true))
    .addIntegerOption(o => o.setName('stacks').setDescription('Nombre de stacks (64)'))
    .addIntegerOption(o => o.setName('unites').setDescription('Unités supplémentaires'))
].map(c => c.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

await rest.put(
  Routes.applicationGuildCommands(process.env.DISCORD_APP_ID, process.env.DISCORD_GUILD_ID),
  { body: commands }
);

console.log('✅ Slash commands enregistrées.');
