/**
 * Runtime identity for this fork.
 *
 * A packaged fork installs over a dependency of a different name, so a bot's
 * startup log cannot otherwise answer "which library is actually loaded?".
 * One line, once, on first import:
 *
 *   [ JUNEBEILEYS ] v1.0.0 · base=7.0.0-rc14
 *
 * This is the only addition to upstream in this commit — it prints and does
 * nothing else. Silence it with JUNEBEILEYS_QUIET_BANNER=1.
 */
import { createRequire } from 'node:module';
const requireFromHere = createRequire(import.meta.url);
let pkg = {};
try {
    // lib/Utils/version.js -> ../../package.json
    pkg = requireFromHere('../../package.json');
}
catch {
    // never let identity break the socket
}
export const LIB_NAME = pkg.name || 'junebeileys';
export const LIB_VERSION = pkg.version || '0.0.0';
export const BASE_VERSION = (pkg.juneBase || '').match(/baileys@([^ ]+)/)?.[1] || 'unknown';
let printed = false;
export const logRuntimeBanner = () => {
    if (printed)
        return;
    printed = true;
    if (/^(1|true|yes|on)$/i.test(String(process.env.JUNEBEILEYS_QUIET_BANNER || '')))
        return;
    console.log(`[ ${LIB_NAME.toUpperCase()} ] v${LIB_VERSION} · base=${BASE_VERSION}`);
};
//# sourceMappingURL=version.js.map