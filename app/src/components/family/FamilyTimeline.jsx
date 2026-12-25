import FamilyGroup from './FamilyGroup.jsx'

/** Generations listed one below the other */
export default function FamilyTimeline({ groups }) {
  return (
    <div className="flex flex-col gap-3">
      {groups.map((group) => (
        <FamilyGroup key={group.id} group={group} />
      ))}
    </div>
  )
}
