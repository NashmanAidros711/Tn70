

//contact details
global.ownernomer = "1002670694"
global.dev = ["1002670694","1002670694"]
global.ownername = "FAVIKIN"
global.ytname = "FAVIKIN"
global.socialm = "GitHub: FAVIKIN"
global.location = "Egypt, cairo, shopra"

global.ownernumber = '1002670694'  //creator number
global.ownername = 'FAVIKIN' //owner name
global.botname = 'Bot Crash  𝐕9 🌴' //name of the bot

//sticker details
global.packname = '\n\n\n\n\n\n\nSticker By'
global.author = 'FAVIKIN ⚉\n\nContact: 1002670694'

//console view/theme
global.themeemoji = '🪀'
global.wm = "FAVIKIN."

//theme link
global.link = 'https://t.me/Y_20_20'
global.idch = '120363422217202244@newsletter'

global.baileysDB = 'baileysDB.json'
global.botDb = 'database.json'

//prefix
global.prefa = ['','!','.',',','🐤','🗿'] 

global.limitawal = {
    premium: "Infinity",
    free: 20
}

//menu type 
//v1 is image menu, 
//v2 is link + image menu,
//v3 is video menu,
//v4 is call end menu
global.typemenu = 'v1'

// Global Respon
global.mess = {
    success: 'Done✓',
    admin: `\`[ # ]\` This Command Can Only Be Used By Group Admins !`,
    botAdmin: `\`[ # ]\` This Command Can Only Be Used When Bot Becomes Group Admin !`,
    OnlyOwner: `\`[ # ]\` This Command Can Only Be Used By Premium User ! \n\nWant Premium? Chat Developer.\nTelegram: @Y_20_20\nWhatsApp: +967736223320`,
    OnlyGrup: `\`[ # ]\` This Command Can Only Be Used In Group Chat !`,
    private: `\`[ # ]\` This Command Can Only Be Used In Private Chat !`,
    wait: `\`[ # ]\` Wait Wait a minute`,
    notregist: `\`[ # ]\` You are not registered in the Bot Database. Please register first.`,
    premium: `\`[ # ]\` This Command Can Only Be Used By Premium User ! \n\nWant Premium? Chat Developer.\nYouTube: @Y_20_20\nTelegram:@Y_20_20 \nWhatsApp: +967736223320`,
}

// ملف config.js
module.exports = {
    banner: [
        "1002670694@s.whatsapp.net",
        "20@s.whatsapp.net",
        "1002670694@s.whatsapp.net",
        "20@s.whatsapp.net",
        "20@s.whatsapp.net",
        "20@s.whatsapp.net"
    ]
};

let fs = require('fs')
let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(`Update ${__filename}`)
delete require.cache[file]
require(file)
})