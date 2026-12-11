const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { frontendHost } = require('../config.json');

module.exports = {
	data: new SlashCommandBuilder()
		.setName('quotelist')
		.setDescription('Link to list of quotes & IDs'),
	async execute(interaction) {
		const url = new URL('/quotes?server=' + interaction.guildId, frontendHost)
		const embed = new EmbedBuilder()
			.setColor(0x0099FF)
			.setDescription(`Go to ${url} for a list of server specific quotes`);
		await interaction.reply({ embeds: [ embed ] });
	},
};