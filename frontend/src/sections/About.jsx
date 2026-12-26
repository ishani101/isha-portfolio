import { motion } from 'framer-motion'
import { ArrowUpRight, Heart, Code2, Layers3, Sparkles, Lightbulb } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data'

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 }
}

const valueItems = [
  { icon: Code2, title: 'Thoughtful development', detail: 'Clean, responsive interfaces', number: '01' },
  { icon: Layers3, title: 'Full-stack mindset', detail: 'Frontend to backend workflows', number: '02' },
  { icon: Heart, title: 'Always learning', detail: 'Curiosity-led improvement', number: '03' }
]

export default function About() {
  return (
    <section className="section content-section about-section" id="about">
      <div className="container">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="A curious mind with" accent="a builder's heart." />
        <div className="about-grid">
          <motion.div
            className="about-note"
            initial={{ opacity: 0, rotate: -8, scale: .92, y: 35 }}
            whileInView={{ opacity: 1, rotate: -2, scale: 1, y: 0 }}
            viewport={{ once: true, amount: .35 }}
            transition={{ duration: .8, ease: 'easeOut' }}
            whileHover={{ rotate: 0, y: -7, transition: { duration: .25 } }}
          >
            <span className="note-flower">✿</span>
            <span className="note-label"><Sparkles size={12} /> MY CREATIVE NOTE</span>
            <p>Thoughtful code.<br /><em>Meaningful</em> experiences.</p>
            <small>— ISHA BHALALA</small>
            <span className="note-orbit note-orbit-one" />
            <span className="note-orbit note-orbit-two" />
          </motion.div>
          <motion.div
            className="about-body"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: .25 }}
            variants={{ visible: { transition: { staggerChildren: .16 } } }}
          >
            <motion.div className="about-intro-tag" variants={reveal}><Lightbulb size={15} /> CURIOUS BY NATURE, BUILDER BY CHOICE</motion.div>
            <motion.p className="about-lead" variants={reveal}>I'm a Full Stack Developer based in Surat, Gujarat. I love bringing ideas to life through clean interfaces and reliable functionality.</motion.p>
            <motion.p variants={reveal}>{profile.summary}</motion.p>
            <motion.p variants={reveal}>I enjoy learning, solving problems, collaborating with people and continuously improving the way I build for the web.</motion.p>
            <motion.a className="text-link" href="#contact" variants={reveal}>Let's create something meaningful <ArrowUpRight size={16} /></motion.a>
          </motion.div>
        </div>
        <motion.div
          className="about-values"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: .2 }}
          variants={{ visible: { transition: { staggerChildren: .13 } } }}
        >
          {valueItems.map(({ icon: Icon, title, detail, number }) => (
            <motion.div
              className="about-value-card"
              key={number}
              variants={{ hidden: { opacity: 0, y: 28, scale: .96 }, visible: { opacity: 1, y: 0, scale: 1 } }}
              transition={{ duration: .55, ease: 'easeOut' }}
              whileHover={{ y: -8, borderColor: 'rgba(242,169,198,.55)' }}
            >
              <span className="value-number">{number}</span>
              <span className="value-icon"><Icon size={19} /></span>
              <strong>{title}</strong>
              <small>{detail}</small>
              <span className="value-arrow"><ArrowUpRight size={15} /></span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
