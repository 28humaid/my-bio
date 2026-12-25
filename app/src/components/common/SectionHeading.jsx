/** Heading with a dark rule underneath */
export default function SectionHeading({ as: Tag = 'h2', children }) {
  return (
    <div className="border-b-2 border-forest pb-2">
      <Tag className="heading text-[22px] text-forest sm:text-2xl">{children}</Tag>
    </div>
  )
}
