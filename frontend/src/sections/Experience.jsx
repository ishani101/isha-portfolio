import { motion } from 'framer-motion'
import { BriefcaseBusiness, GraduationCap } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { experience, education } from '../data'

export default function Experience() {
  return (
    <section className="section content-section experience-section" id="experience">
      <div className="container">
        <SectionHeading eyebrow="MY JOURNEY" title="Learning, building" accent="and growing." />
        <div className="journey-columns">
          <div className="journey-column"><div className="journey-label"><BriefcaseBusiness size={18} /> EXPERIENCE</div><div className="timeline">
            {experience.map((item, i) => <motion.div className="timeline-item" key={item.company} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}>
              <div className="timeline-period">{item.period}</div><div className="timeline-dot" /><div className="timeline-content"><h3>{item.role}</h3><h4>{item.company}</h4><p>{item.description}</p></div>
            </motion.div>)}
          </div></div>
          <div className="journey-column education-column"><div className="journey-label"><GraduationCap size={18} /> EDUCATION</div><div className="education-list">
            {education.map((item, i) => <motion.article className="education-card" key={item.qualification} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }}>
              <span className="education-period">{item.period}</span><h3>{item.qualification}</h3><h4>{item.institute}</h4><p>{item.detail}</p>
            </motion.article>)}
          </div></div>
        </div>
      </div>
    </section>
  )
}
