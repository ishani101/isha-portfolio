import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Play } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { projects, profile } from '../data'

export default function Projects() {
  return (
    <section className="section content-section projects-section" id="work">
      <div className="container">
        <SectionHeading eyebrow="SELECTED PROJECTS" title="A little of what" accent="I've built." />
        <p className="section-intro">Projects and practical work highlighted in my resume.</p>
        <div className="projects-grid">
          {projects.map((project, i) => <motion.article className={`project-card ${project.color}${project.featured ? ' featured' : ''}`} key={project.number} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12 }} whileHover={{ y: -8 }}>
            <div className={`project-visual${project.image ? ' has-image' : ''}`}>
              <span className="project-number">{project.number}</span>
              {project.image
                ? <img className="project-shot" src={project.image} alt={project.imageAlt || project.title} loading="lazy" />
                : <><div className="project-icon">{project.icon}</div><span className="visual-caption">{project.category}</span></>}
            </div>
            <div className="project-info">
              <p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p>
              <ul className="project-highlights">{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
              <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="project-links">
                <span className="project-link-row">
                  {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}
                  {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <Code2 size={15} /></a>}
                  {project.video && <a href={project.video} target="_blank" rel="noreferrer">Watch demo video <Play size={14} /></a>}
                  {!project.demo && !project.github && !project.video &&<a href={`mailto:${profile.email}?subject=${encodeURIComponent(`Project enquiry: ${project.title}`)}`}>Ask me about this project <ArrowUpRight size={15} /></a>}
                </span>
                <Code2 size={17} />
              </div>
            </div>
          </motion.article>)}
        </div>
      </div>
    </section>
  )
}
