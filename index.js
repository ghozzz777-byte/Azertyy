import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { config } from './config.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// load plugins
const plugins = []

const pluginPath = path.join(__dirname, 'plugins')
for (const file of fs.readdirSync(pluginPath)) {
  if (file.endsWith('.js')) {
    const plugin = await import(`./plugins/${file}`)
    plugins.push(plugin.default)
  }
}

console.log(`🤖 ${config.botName} siap!`)
console.log(`📦 Plugin dimuat: ${plugins.length}`)

// simulasi message (TEST)
async function simulateMessage(text) {
  const m = {
    text,
    reply: (msg) => console.log('BOT:', msg)
  }

  const cmd = text.slice(config.prefix.length).trim().split(/ +/)[0]

  for (const p of plugins) {
    if (p.command.includes(cmd)) {
      await p.run(m)
    }
  }
}

// TEST MANUAL
simulateMessage('.ping')
simulateMessage('.menu')
simulateMessage('.owner')
simulateMessage('.info')
simulateMessage('.runtime')

