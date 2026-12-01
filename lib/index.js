import makeWASocket from './Socket/index.js';
import { logRuntimeBanner } from './Utils/version.js';
export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
// announce which build is running the moment the library is imported
logRuntimeBanner();
export { makeWASocket };
export default makeWASocket;
//# sourceMappingURL=index.js.map