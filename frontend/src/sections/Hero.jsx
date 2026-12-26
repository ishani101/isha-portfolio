import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Sparkles, Code2, Braces, Database } from 'lucide-react'
import Orb from '../components/Orb'
import { profile } from '../data'

const rise = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' }
}

const floatTransition = {
  duration: 5,
  repeat: Infinity,
  repeatType: 'mirror',
  ease: 'easeInOut'
}

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
      <div className="hero-grid container">
        <div className="hero-copy">
          <motion.p className="eyebrow hero-eyebrow" variants={rise} initial="hidden" animate="show" transition={{ delay: .12, duration: .7 }}>
            <span className="status-dot" /> HELLO, I'M ISHA <Sparkles size={14} />
          </motion.p>
          <motion.div className="hero-kicker" initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .25 }}>
            <span className="kicker-line" /> DIGITAL CREATOR · DEVELOPER
          </motion.div>
          <motion.h1 variants={rise} initial="hidden" animate="show" transition={{ duration: .9, delay: .28 }}>
            Code with<br /><span className="serif-word">purpose.</span><br /><span className="hero-last">Create with <i>heart.</i></span>
          </motion.h1>
          <motion.div className="hero-role-chip" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .58 }}>
            <span className="role-chip-icon"><Code2 size={14} /></span>
            <span>FULL STACK DEVELOPER</span>
            <span className="role-chip-dot">✦</span>
            <span className="role-chip-location">{profile.location}</span>
          </motion.div>
          <motion.p className="hero-description" variants={rise} initial="hidden" animate="show" transition={{ delay: .66, duration: .7 }}>
            I'm <strong>{profile.name}</strong>, a {profile.role} who turns ideas into responsive, thoughtful and engaging web experiences.
          </motion.p>
          <motion.div className="hero-actions" variants={rise} initial="hidden" animate="show" transition={{ delay: .78 }}>
            <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href={profile.resume} download>Resume <Download size={16} /></a>
          </motion.div>
          <motion.div className="hero-meta" variants={rise} initial="hidden" animate="show" transition={{ delay: .9 }}>
            <span>REACT.JS · NODE.JS · MONGODB</span><span>{profile.location.toUpperCase()}</span>
          </motion.div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .82, rotate: -7 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.15, delay: .3, ease: 'easeOut' }}>
          <motion.div className="portrait-orbit orbit-a" animate={{ rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="portrait-orbit orbit-b" animate={{ rotate: -360 }} transition={{ duration: 58, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="portrait-frame" animate={{ y: [0, -10, 0] }} transition={floatTransition}>
            <img src="/images/isha-profile.jpg" alt="Isha Bhalala" />
          </motion.div>
          <motion.div className="portrait-sticker sticker-top" animate={{ y: [0, -8, 0], rotate: [7, 10, 7] }} transition={{ ...floatTransition, duration: 4.5 }}>CREATIVE<br />MINDSET <span>✳</span></motion.div>
          <motion.div className="portrait-sticker sticker-bottom" animate={{ y: [0, 7, 0], rotate: [-6, -3, -6] }} transition={{ ...floatTransition, duration: 5.5 }}><b>FULL STACK</b><br />DEVELOPER · INDIA</motion.div>
          <div className="orb-wrap"><Orb /></div>
          <motion.div className="floating-tech tech-react" animate={{ y: [0, -9, 0], rotate: [0, 5, 0] }} transition={floatTransition}><Braces size={15} /> REACT</motion.div>
          <motion.div className="floating-tech tech-node" animate={{ y: [0, 8, 0], rotate: [0, -4, 0] }} transition={{ ...floatTransition, duration: 6 }}><Database size={15} /> NODE.JS</motion.div>
          <span className="sparkle sparkle-one">✦</span><span className="sparkle sparkle-two">✳</span>
        </motion.div>
      </div>
      <motion.a className="scroll-cue" href="#about" animate={{ y: [0, 6, 0], opacity: [.65, 1, .65] }} transition={{ duration: 2.2, repeat: Infinity }}><ArrowDown size={15} /> SCROLL TO EXPLORE</motion.a>
    </section>
  )
}
