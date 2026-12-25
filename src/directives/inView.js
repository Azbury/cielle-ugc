// v-in-view: plays the SVG animations in motion.css while an element is
// on screen. Elements stay in their finished state without JS, during
// prerendering, and for visitors who prefer reduced motion.
//
// v-in-view:stagger does the same, but elements that come into view together
// start one after another, in page order.

// Artwork starts once it is clear of the bottom 15% of the screen, plus a brief
// pause, so visitors see the beginning without looking at an empty space
const VIEW_MARGIN = '0px 0px -15% 0px'
// A staggered list fills the screen, so its last item sits close to the bottom
const STAGGER_MARGIN = '0px 0px -3% 0px'
const START_DELAY = 150
const STAGGER = 250

const waiting = new Set()
let queueTimer = null

const byPageOrder = (a, b) =>
  a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1

function playNext() {
  const [next] = [...waiting].sort(byPageOrder)
  if (!next) {
    queueTimer = null
    return
  }
  waiting.delete(next)
  next._inViewPlayed = true
  next.classList.add('in-view')
  queueTimer = setTimeout(playNext, STAGGER)
}

export const vInView = {
  mounted(el, { arg }) {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    el.classList.add('motion-ready')
    el._inViewObserver = new IntersectionObserver(
      (entries) => {
        clearTimeout(el._inViewTimer)
        waiting.delete(el)
        if (!entries.at(-1).isIntersecting) {
          el.classList.remove('in-view')
        } else if (arg === 'stagger' && !el._inViewPlayed) {
          waiting.add(el)
          queueTimer ??= setTimeout(playNext, START_DELAY)
        } else {
          el._inViewTimer = setTimeout(() => el.classList.add('in-view'), START_DELAY)
        }
      },
      { rootMargin: arg === 'stagger' ? STAGGER_MARGIN : VIEW_MARGIN, threshold: 0.3 },
    )
    el._inViewObserver.observe(el)
  },
  unmounted(el) {
    el._inViewObserver?.disconnect()
    clearTimeout(el._inViewTimer)
    waiting.delete(el)
  },
}
