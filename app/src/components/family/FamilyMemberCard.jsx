import { UI_TEXT } from '../../i18n/translations.js'
import useLanguage from '../../i18n/useLanguage.js'
import { DetailNote, DetailRow } from '../details/DetailRows.jsx'

/**
 * One family member as a row. Every field except `relation` is optional:
 * siblings have no name, grandparents have no role or details.
 * `salutation` (Mr., Mrs.) is shown before the name.
 */
export default function FamilyMemberCard({ member }) {
  const { t } = useLanguage()
  const { relation, salutation, name, isLate = false, role, details = [] } = member

  return (
    <DetailRow label={t(relation)}>
      {name && (
        <span className="block">
          {isLate && `${t(UI_TEXT.late)} `}
          {salutation && `${t(salutation)} `}
          {t(name)}
        </span>
      )}

      {role && (name ? <DetailNote>{t(role)}</DetailNote> : <span className="block">{t(role)}</span>)}

      {details.map((detail) => (
        <DetailNote key={detail.en}>{t(detail)}</DetailNote>
      ))}
    </DetailRow>
  )
}
