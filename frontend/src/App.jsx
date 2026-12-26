import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

export default function App() {
  return <>
    <div className="ambient-background" aria-hidden="true" />
    <Navbar />
    <main><Hero /><About /><Skills /><Projects /><Experience /><Contact /></main>
    <footer className="footer container">
      <a className="brand" href="#home"><span className="brand-mark">IB</span><span>isha<span className="brand-dot">.</span></span></a>
      <p>Made with care & curiosity · © {new Date().getFullYear()} Isha Bhalala</p>
      <a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={14} /></a>
    </footer>
    <motion.div className="page-grain" aria-hidden="true" />
  </>
}
