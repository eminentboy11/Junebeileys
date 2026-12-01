import makeWASocket from './Socket/index'
import { logRuntimeBanner } from './Utils/version'

export * from '../WAProto/index.js'
export * from './Utils/index'
export * from './Types/index'
export * from './Defaults/index'
export * from './WABinary/index'
export * from './WAM/index'
export * from './WAUSync/index'

// announce which build is running the moment the library is imported
logRuntimeBanner()

export type WASocket = ReturnType<typeof makeWASocket>
export { makeWASocket }
export default makeWASocket
