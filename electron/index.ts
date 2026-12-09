import { app, dialog } from 'electron'
import { startServer } from './server/index.ts'
import { createTray } from './tray/index.ts'
import { openMainWindow } from './windows/main.ts'

// 单实例
if (!app.requestSingleInstanceLock()) {
  app.quit()
}
else {
  app.on('second-instance', () => openMainWindow())

  app.whenReady()
    .then(async () => {
      // 启动渲染服务
      await startServer()

      // 创建常驻托盘
      createTray()
    })
    .catch((error: unknown) => {
      // 启动失败必须让用户看见，否则就是一个没有托盘、没有窗口的僵尸进程
      const message = error instanceof Error
        ? error.message
        : String(error)
      dialog.showErrorBox('Startup Failed', message)
      app.quit()
    })
}
