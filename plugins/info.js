import { config } from '../config.js'

export default {
  command: ['info'],
  run: async (m) => {
    let text = `
🤖 INFO BOT

Nama Bot : ${config.botName}
Prefix   : ${config.prefix}
Owner    : ${config.ownerName}

Azertyy bot versi gratis 🚀
`
    m.reply(text)
  }
}
