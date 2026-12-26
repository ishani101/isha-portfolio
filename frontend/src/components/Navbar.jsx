import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#work'], ['Journey', '#experience'], ['Contact', '#contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav-wrap">
      <nav className="navbar container">
        <a className="brand" href="#home" onClick={() => setOpen(false)}><span className="brand-mark">IB</span><span>isha<span className="brand-dot">.</span></span></a>
        <div className="nav-links">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div>
        <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setOpen(v => !v)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>{open && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </motion.div>}</AnimatePresence>
    </header>
  )
}
