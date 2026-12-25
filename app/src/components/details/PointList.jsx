import useLanguage from '../../i18n/useLanguage.js'
import { DetailList, DetailRow } from './DetailRows.jsx'

/** Short statements as label/value rows, followed by an optional closing note */
export default function PointList({ points, note }) {
  const { t } = useLanguage()

  return (
    <div className="flex flex-col gap-4">
      <DetailList>
        {points.map((point) => (
          <DetailRow key={point.id} label={t(point.label)}>
            {t(point.text)}
          </DetailRow>
        ))}
      </DetailList>

      {note && (
        <p className="heading text-center text-[19px] text-forest italic sm:text-[21px]">{t(note)}</p>
      )}
    </div>
  )
}
