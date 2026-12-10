import { useLayoutEffect, useRef } from 'react'
import { gsap, REDUCE, whenRevealed } from '../lib/motion'

export default function ServiceTitle({ lines, as: Tag = 'h2', className = '', label, id }) {
  const ref = useRef(null)
  const signature = lines.join('|')
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    let live = true
    let resizeFrame
    const fit = () => {
      if (!live || !root.clientWidth) return
      root.style.fontSize = ''
      for (let attempt = 0; attempt < 5; attempt++) {
        const needed = Math.max(...[...root.querySelectorAll('.line > span')].map((line) => line.scrollWidth))
        if (needed <= root.clientWidth) break
        root.style.fontSize = `${parseFloat(getComputedStyle(root).fontSize) * root.clientWidth / needed * .97}px`
      }
    }
    const resized = () => { cancelAnimationFrame(resizeFrame); resizeFrame = requestAnimationFrame(fit) }
    fit()
    document.fonts?.ready.then(resized)
    window.addEventListener('resize', resized)
    const ctx = gsap.context(() => {}, root)
    const cancel = REDUCE ? () => {} : whenRevealed(() => ctx.add(() => {
      gsap.fromTo(root.querySelectorAll('.line > span'), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: .09, ease: 'expo.out', scrollTrigger: { trigger: root, start: 'top 92%', once: true } })
    }))
    return () => { live = false; cancelAnimationFrame(resizeFrame); window.removeEventListener('resize', resized); cancel(); ctx.revert() }
  }, [signature])
  return <Tag ref={ref} id={id} className={className} aria-label={label}>{lines.map((line) => <span className="line" key={line}><span>{line}</span></span>)}</Tag>
}
