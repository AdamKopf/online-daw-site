// Ten plik leży w public/ i jest ładowany znacznikiem <script type="module">,
// dzięki czemu Vite nie próbuje go transformować, a importy względne
// (../utils/sdk, ./wimmics/...) trafiają do przeglądarki bez zmian.

import initializeWamHost from "./wimmics/utils/sdk/src/initializeWamHost.js"

let hostPromise = null

function host(ctx) {
  if (!hostPromise) {
    hostPromise = initializeWamHost(ctx)
      .then(([groupId]) => groupId)
      .catch((err) => {
        hostPromise = null
        throw err
      })
  }
  return hostPromise
}

async function createEffect(ctx, key) {
  if (!/^[A-Za-z0-9_-]+$/.test(key)) throw new Error(`zły klucz efektu: ${key}`)
  const groupId = await host(ctx)
  const mod = await import(`./wimmics/${key}/index.js`)
  const instance = await mod.default.createInstance(groupId, ctx)
  return instance
}

window.__wam = { createEffect, initializeWamHost }

export { createEffect, initializeWamHost }
