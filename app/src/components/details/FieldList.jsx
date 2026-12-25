import { LANGUAGE } from '../../constants/languages.js'
import useLanguage from '../../i18n/useLanguage.js'
import { DetailList, DetailRow } from './DetailRows.jsx'
import LocalizedText from './LocalizedText.jsx'

/** One value, or several (an array) separated by commas. Phone numbers can be tapped to call */
function FieldValue({ field }) {
  const { language } = useLanguage()
  const { value, icon } = field

  if (Array.isArray(value)) {
    const comma = language === LANGUAGE.URDU ? '، ' : ', '
    return value.map((item, i) => (
      <span key={item.en}>
        {i > 0 && comma}
        <LocalizedText entry={item} />
      </span>
    ))
  }

  if (icon === 'phone') {
    return (
      <a href={`tel:${value.en}`} className="font-semibold underline underline-offset-4">
        <LocalizedText entry={value} />
      </a>
    )
  }

  return <LocalizedText entry={value} />
}

/** Label/value rows */
export default function FieldList({ fields }) {
  const { t } = useLanguage()

  return (
    <DetailList>
      {fields.map((field) => (
        <DetailRow key={field.id} label={t(field.label)}>
          <FieldValue field={field} />
        </DetailRow>
      ))}
    </DetailList>
  )
}
