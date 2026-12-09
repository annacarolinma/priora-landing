import { useEffect, useState } from 'react'

const LINKS = [
  ['problema', 'Problema'],
  ['como', 'Como funciona'],
  ['resultado', 'Resultado'],
  ['plataforma', 'Plataforma'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const els = LINKS.map(([id]) => document.getElementById(id)).filter(Boolean)
    if (!els.length || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -55% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <nav className={open ? 'open' : ''}>
      <div className="wrap nav-in">
        <a className="brand" href="#topo" aria-label="Priora, início" onClick={close}>
          <img src="/logo.svg" alt="" width="18" height="36" />
          <span>PRIORA</span>
        </a>
        <div className="links" id="menu">
          {LINKS.map(([id, label]) => (
            <a key={id} href={'#' + id} className={active === id ? 'on' : ''} onClick={close}>
              {label}
            </a>
          ))}
          <a className="links-cta" href="#contato" onClick={close}>Sobre o projeto</a>
        </div>
        <a className="nav-cta" href="#contato">Sobre o projeto</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <i /><i />
        </button>
      </div>
    </nav>
  )
}
