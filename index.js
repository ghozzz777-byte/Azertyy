require('./config')
const {
  default: makeWASocket,
  useMultiFileAuthState
} = require('@whiskeysockets/baileys')
const pino = require('pino')
const qrcode = require('qrcode-terminal')

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('./session')

  const sock = makeWASocket({
    logger: pino({ level: 'silent' }),
    auth: state
  })

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', (u) => {
    if (u.qr) qrcode.generate(u.qr, { small: true })
    if (u.connection === 'open') {
      console.log('🤖 Azertyy Bot Online')
    }
  })
}

startBot()