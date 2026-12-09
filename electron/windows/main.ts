import { app, BrowserWindow } from 'electron'
import { APP_URL } from '../server/index.ts'

let win: BrowserWindow | undefined

// 标记应用是否正在退出，用来区分「关窗隐藏」和「退出时真关窗」
let quitting = false

app.on('before-quit', () => {
  quitting = true
})

// 打开 welcome 窗口；已存在时只显示并聚焦
export function openMainWindow() {
  if (win) {
    win.show()
    win.focus()
    return win
  }

  const window = new BrowserWindow({
    title: 'jieguan',
    width: 1280,
    height: 720,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  })
  win = window

  // 关窗只是隐藏，进程与托盘继续存活
  window.on('close', (event) => {
    if (quitting)
      return
    event.preventDefault()
    window.hide()
  })

  window.on('closed', () => {
    win = undefined
  })

  void window.loadURL(APP_URL)

  return window
}
