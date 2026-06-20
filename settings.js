
const fs = require("fs");
const chalk = require("chalk")

global.BOT_TOKEN = "8058542693:AAGixP17c3SFTCXf6JYFf6pH4JnlBIVPHu0" // create bot here https://t.me/Botfather and get bot token
global.BOT_NAME = "- 𝑰𝑻𝑺 »𝙁𝘼𝙑𝙄𝙆𝙄𝙉  CRASH BOT»࿅ 𓈪" //your bot name
global.OWNER_NAME = "https://t.me/Y4_30" //your name with sign @
global.OWNER = ["https://t.me/Y4_30", "https://t.me/Y4_30"] // Make sure the username is correct so that the special owner features can be used.
global.DEVELOPER = ["8215401093"] //developer telegram id to operate addprem delprem and listprem
global.pp = 'https://files.catbox.moe/ztcirt.png' //your bot pp


//approval
global.GROUP_ID = -1002519151479; // Replace with your group ID
global.CHANNEL_ID =  -1002519151479; // Replace with your channel ID
global.GROUP_LINK = "https://t.me/VikingYT12"; // Replace with your group link
global.CHANNEL_INVITE_LINK = "https://t.me/Y4_30"; // Replace with your private channel invite link
global.WHATSAPP_LINK = "https://wa.me/967736223320"; // Replace with your group link
global.YOUTUBE_LINK = "https://t.me/Y4_30"; // Replace with your youtube link
global.INSTAGRAM_LINK = "https://t.me/Y4_30"; // Replace with your ig link

global.owner = global.owner = ['+967736223320'] //owner whatsapp

const {
   english
} = require("./lib");
global.language = english
global.lang = language

let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(chalk.redBright(`Update ${__filename}`))
delete require.cache[file]
require(file)
})