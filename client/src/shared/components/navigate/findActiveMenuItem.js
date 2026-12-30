// Finds the menu item (and its group) that matches the current URL.
// Uses the same rule as NavLink: `exact` items match only their own path,
// others also match sub-paths. The longest matching path wins.
// Returns { section, item } or null.
export function findActiveMenuItem(menu = [], pathname = '') {
  const path = pathname.replace(/\/+$/, '') || '/'
  let best = null

  for (const group of menu) {
    for (const item of group.items ?? []) {
      const matches = item.exact ? path === item.path : path === item.path || path.startsWith(`${item.path}/`)
      if (matches && (!best || item.path.length > best.item.path.length)) {
        best = { section: group.section, item }
      }
    }
  }
  return best
}
