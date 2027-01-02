const { BaseEvent } = require("@src/structures");

module.exports = class Event extends BaseEvent {
  constructor() {
    super({ name: "trackEnd", player: true });
  }

  /**
   * Execute function for this event
   * @param {import("@lib/index").DiscordClient} client
   * @param {import("lavalink-client").Player} player
   * @param {import("lavalink-client").Track} track
   * @returns {Promise<void>}
   */
  async execute(client, player, _track) {
    /** @type {import("discord.js").TextBasedChannel} */
    const channel = client.channels.cache.get(player.textChannelId);
    if (!channel) return;

    try {
      const message = await channel.messages.fetch({
        id: player.getData("messageId"),
        force: true,
      });
      if (message) await message.delete();
    } catch (error) {
      if (client.config.debug) {
        client.logger.debug("Failed to delete message after track end", error);
      }
    }
  }
};
