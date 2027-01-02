// Work the server does not have yet (such as the eligibility answers given before signing up) waits in
// this browser tab, so a refresh or Google's page load does not lose it. sessionStorage, not
// localStorage: phones are often shared, and this data must not stay behind when the tab is closed.
// Change the number when the shape of the state changes, so an old copy is ignored.
const KEY = 'sikshit-state-2'

export const loadState = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) ?? undefined
  } catch {
    return undefined
  }
}

export const saveState = (state) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Storage can be blocked or full. The app still works until the page is reloaded.
  }
}
