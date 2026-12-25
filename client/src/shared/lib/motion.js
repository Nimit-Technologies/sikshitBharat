// Props for the scroll-reveal animation used across the landing page.
// Usage: <motion.div {...reveal({ y: 25 }, { duration: 0.6, delay: 0.1 })} />
// `from` is the offset state to animate out of; each key settles back to 0 (scale to 1).
export function reveal(from = { y: 20 }, { duration = 0.6, delay = 0 } = {}) {
  const settled = Object.fromEntries(Object.keys(from).map((key) => [key, key === 'scale' ? 1 : 0]))

  return {
    initial: { opacity: 0, ...from },
    whileInView: { opacity: 1, ...settled },
    viewport: { once: true },
    transition: delay ? { duration, delay } : { duration },
  }
}
