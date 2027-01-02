const chalk = require("chalk");
const { table } = require("table");

/**
 * A function to log Welcome Message
 * @param {import("@src/lib").DiscordClient} client
 * @returns {void}
 * @example client.helpers.loadWelcome();
 */
function loadWelcome(client) {
  // ansi colors with escape
  const esc = "\u001b[0m";
  const red = "\u001b[31m";
  const blue = "\u001b[36m";
  const green = "\u001b[32m";
  const white = "\u001b[37m";
  const yellow = "\u001b[33m";

  let vanity = [
    `y     __`,
    `y  ."\`  \`".`,
    `y /   /\\   \\`,
    `y|    \\/    | b_                      _               _           _  g______`,
    `y \\   ()   / b| |__   ___  _ __   ___| | ___  ___ ___| |__   ___ | |_g\\ \\ \\ \\ `,
    `y  '.____.'  b| '_ \\ / _ \\| '_ \\ / _ \\ |/ _ \\/ __/ __| '_ \\ / _ \\| __|g\\ \\ \\ \\ `,
    `y   {_.="}   b| | | | (_) | |_) |  __/ |  __/\\__ \\__ \\ |_) | (_) | |_  g) ) ) )`,
    `y   {_.="}   b|_| |_|\\___/| .__/ \\___|_|\\___||___/___/_.__/ \\___/ \\__|g/ / / /`,
    `y   \`-..-\`   r============b|_|r========================================g/_/_/_/`,
  ].join("\n");

  vanity = vanity
    .replace(/r/g, red)
    .replace(/g/g, green)
    .replace(/b/g, blue)
    .replace(/y/g, yellow)
    .replace(/w/g, white)
    .replace(/e/g, esc);

  /** @type {import("table").TableUserConfig} */
  const config = {
    columnDefault: {
      alignment: "center",
      width: 72,
    },
    border: client.utils.getTableBorder("cyanBright"),
    drawHorizontalLine: (lineIndex, rowCount) => lineIndex === 0 || lineIndex === rowCount,
  };

  const data = [
    [""],
    [`Welcome to ${chalk.yellowBright(client.pkg.name.toUpperCase())} Project`],
    [`Running on nodejs version ${chalk.green(process.version)}`],
    [`Package version ${chalk.yellow(client.pkg.version)}`],
    [`Coded by ${chalk.cyan(client.pkg.author)}`],
    [""],
  ];

  console.log(vanity);
  console.log(table(data, config));
}

module.exports = { loadWelcome };
