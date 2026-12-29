import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// Every new page opens at the top, or at the section named in the link (/#support-ways).
// Scrolls smoothly within a page and jumps when the page changes.
// Back and forward keep the position the browser restores.
const ScrollToTop = () => {
  const { key, pathname, hash } = useLocation()
  const navigationType = useNavigationType()
  const lastPathname = useRef(null)

  useEffect(() => {
    const isSamePage = lastPathname.current === pathname
    lastPathname.current = pathname

    const isFirstPage = key === 'default'
    if (navigationType === 'POP' && !isFirstPage) return

    const section = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (section) section.scrollIntoView({ behavior: isSamePage ? 'smooth' : 'instant' })
    else if (!isFirstPage) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [key, pathname, hash, navigationType])

  return null
}

export default ScrollToTop
