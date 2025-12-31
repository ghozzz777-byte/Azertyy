import { config } from '../config.js'

export default {
  command: ['owner'],
  run: async (m) => {
    let text = `
👑 OWNER BOT
Nama : ${config.ownerName}
Nomor: ${config.ownerNumber}
`
    m.reply(text)
  }
}

