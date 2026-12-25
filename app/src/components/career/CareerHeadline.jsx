import { UI_TEXT } from '../../i18n/translations.js'
import useLanguage from '../../i18n/useLanguage.js'
import { formatText } from '../../utils/format.js'
import { DetailList, DetailNote, DetailRow } from '../details/DetailRows.jsx'

/**
 * Career & Education as label/value rows.
 * The section heading itself comes from DetailsPage, like every other section.
 */
export default function CareerHeadline({ career }) {
  const { t } = useLanguage()
  const { profession, organisation, workingSince, location, education = [], linkedinUrl } = career

  return (
    <DetailList>
      <DetailRow label={t(UI_TEXT.career.profession)}>{t(profession)}</DetailRow>
      <DetailRow label={t(UI_TEXT.career.company)}>{t(organisation)}</DetailRow>
      <DetailRow label={t(UI_TEXT.career.workingSince)}>{t(workingSince)}</DetailRow>
      <DetailRow label={t(UI_TEXT.career.location)}>{t(location)}</DetailRow>

      {/* Education, most recent first */}
      {education.map((item) => (
        <DetailRow key={item.id} label={t(item.label)}>
          {t(item.degree)}
          <DetailNote>
            {t(item.institution)} · {formatText(t(UI_TEXT.passedIn), { year: item.year })}
          </DetailNote>
        </DetailRow>
      ))}

      {linkedinUrl && (
        <DetailRow label="LinkedIn">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-4"
          >
            {t(UI_TEXT.viewProfile)}
            <span className="sr-only"> {t(UI_TEXT.opensInNewTab)}</span>
          </a>
        </DetailRow>
      )}
    </DetailList>
  )
}
