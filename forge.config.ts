import type { ForgeConfig } from '@electron-forge/shared-types'
import MakerZIP from '@electron-forge/maker-zip'

export default {
  makers: [
    new MakerZIP({}, ['win32']),
  ],
} satisfies ForgeConfig
