import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { skills, languages } from '../data'

export default function Skills() {
  return (
    <section className="section content-section skills-section" id="skills">
      <div className="container">
        <SectionHeading eyebrow="MY TOOLKIT" title="Technologies I" accent="work with." />
        <p className="section-intro">A growing toolkit for creating complete, user-friendly digital experiences.</p>
        <div className="skills-grid">
          {skills.map((skill, i) => <motion.div className="skill-card" key={skill.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .045 }} whileHover={{ y: -7, rotate: i % 2 ? 1 : -1 }}>
            <div className="skill-card-top"><span className="skill-index">{String(i + 1).padStart(2, '0')}</span><span className="skill-group">{skill.group}</span></div>
            <strong>{skill.name}</strong>
            <div className="skill-track"><motion.span initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: .2 + i * .04 }} /></div>
          </motion.div>)}
        </div>
        <div className="language-strip"><span className="language-title">LANGUAGES</span>{languages.map(language => <span className="language-pill" key={language}>{language}</span>)}</div>
      </div>
    </section>
  )
}
