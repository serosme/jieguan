import path from 'node:path'
import { app, Menu, Tray } from 'electron'
import { openMainWindow } from '../windows/main.ts'

// 图标与模块放在一起，路径不依赖打包后的目录结构
const TRAY_ICON = path.join(import.meta.dirname, 'tray.png')

let tray: Tray | undefined

// 创建常驻托盘：启动后不出现窗口，开窗、重启与退出都由这里的菜单发起
export function createTray() {
  tray = new Tray(TRAY_ICON)
  tray.setToolTip('jieguan')

  tray.setContextMenu(Menu.buildFromTemplate([
    {
      label: 'Open',
      click: () => openMainWindow(),
    },
    { type: 'separator' },
    {
      label: 'Restart',
      click: () => {
        app.relaunch()
        app.quit()
      },
    },
    {
      label: 'Quit',
      click: () => app.quit(),
    },
  ]))

  app.on('will-quit', () => tray?.destroy())
}
