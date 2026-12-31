// Safe wrappers: browser storage can be blocked or contain bad data.
export function readStorage(storage, key, fallback) {
  try {
    return JSON.parse(storage.getItem(`relivio:${key}`)) ?? fallback
  } catch {
    return fallback
  }
}

export function writeStorage(storage, key, value) {
  try {
    storage.setItem(`relivio:${key}`, JSON.stringify(value))
  } catch {
    // Storage is unavailable, so the value lasts only until refresh.
  }
}
