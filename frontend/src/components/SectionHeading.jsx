export default function SectionHeading({ eyebrow, title, accent }) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title} <span>{accent}</span></h2>
    </div>
  )
}
