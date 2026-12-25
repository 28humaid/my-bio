import useLanguage from '../../i18n/useLanguage.js'
import { DetailList } from '../details/DetailRows.jsx'
import FamilyMemberCard from './FamilyMemberCard.jsx'

/** A generation (Grandparents, Parents, Siblings): a shaded label above its rows */
export default function FamilyGroup({ group }) {
  const { t } = useLanguage()
  const headingId = `family-${group.id}`

  return (
    <section aria-labelledby={headingId}>
      <h3 id={headingId} className="eyebrow bg-cream-dark px-2.5 py-1.5">
        {t(group.title)}
      </h3>
      <DetailList>
        {group.members.map((member) => (
          <FamilyMemberCard key={member.id} member={member} />
        ))}
      </DetailList>
    </section>
  )
}
