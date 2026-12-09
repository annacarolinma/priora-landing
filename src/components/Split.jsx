import Pic from './Pic.jsx'
import { gsap, useGsap } from '../lib/gsap.js'

export default function Split({ id, rev = false, eyebrow, title, items, img, alt }) {
  const root = useGsap((el) => {
    gsap.from(el.querySelector('.shot'), { y: 56, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el.querySelector('.shot'), start: 'top 90%' } })
    gsap.fromTo(el.querySelector('.shot img'), { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el.querySelector('.shot img'), start: 'top bottom', end: 'bottom top', scrub: true } })
    el.querySelectorAll('.checks li').forEach((li, i) => {
      gsap.from(li, { x: -24, opacity: 0, duration: 0.7, delay: i * 0.08, ease: 'power2.out', scrollTrigger: { trigger: li, start: 'top 92%' } })
    })
  })
  return (
    <section id={id} ref={root}>
      <div className={rev ? 'wrap split rev' : 'wrap split'}>
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <ul className="checks">
            {items.map(([b, rest]) => (
              <li key={b}><b>{b}</b>{rest}</li>
            ))}
          </ul>
        </div>
        <div className="shot"><Pic src={img} loading="lazy" alt={alt} /></div>
      </div>
    </section>
  )
}
