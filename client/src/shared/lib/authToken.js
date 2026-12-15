// Set once by AuthTokenBridge so non-React code (the API layer) can read the Clerk session token.
let getter = null

export function setTokenGetter(fn) {
  getter = fn
}

export async function getAuthToken() {
  return getter ? getter() : null
}
