const startTime = Date.now()

function formatTime(ms) {
  let s = Math.floor(ms / 1000)
  let m = Math.floor(s / 60)
  let h = Math.floor(m / 60)

  s %= 60
  m %= 60

  return `${h} jam ${m} menit ${s} detik`
}

export default {
  command: ['runtime'],
  run: async (m) => {
    const uptime = Date.now() - startTime
    m.reply(`⏱ Runtime Bot\nAktif selama: ${formatTime(uptime)}`)
  }
}
