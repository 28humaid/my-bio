import { useState } from 'react'
import SectionHeading from '../components/common/SectionHeading.jsx'
import Lightbox from '../components/gallery/Lightbox.jsx'
import PhotoTile from '../components/gallery/PhotoTile.jsx'
import { photos } from '../data/biodata.js'
import { UI_TEXT } from '../i18n/translations.js'
import useLanguage from '../i18n/useLanguage.js'
import { getPhotoUrl } from '../utils/assets.js'
import { formatText } from '../utils/format.js'

const photoItems = photos.map((photo) => ({ ...photo, url: getPhotoUrl(photo.file) }))
const photoUrls = photoItems.map((photo) => photo.url)

/** Photos side by side; tapping one opens it full screen */
export default function ImagesPage() {
  const { t } = useLanguage()
  const [openIndex, setOpenIndex] = useState(null)

  const total = photoItems.length
  if (total === 0) {
    return <p className="py-16 text-center text-gold-dark">{t(UI_TEXT.noPhotos)}</p>
  }

  const step = (delta) => setOpenIndex((current) => (current + delta + total) % total)
  const closeLightbox = () => setOpenIndex(null)

  return (
    <section aria-labelledby="section-photos" className="flex flex-col gap-3">
      <SectionHeading>
        <span id="section-photos">{t(UI_TEXT.photographs)}</span>
      </SectionHeading>

      <ul className="grid grid-cols-2 gap-3">
        {photoItems.map((photo, i) => (
          <li key={photo.id}>
            <PhotoTile
              src={photo.url}
              label={`${t(UI_TEXT.openPhoto)}: ${
                (photo.caption && t(photo.caption)) ||
                formatText(t(UI_TEXT.photoCounter), { current: i + 1, total })
              }`}
              onOpen={() => setOpenIndex(i)}
              className="aspect-[9/16] w-full rounded-xl"
            />
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox images={photoUrls} index={openIndex} onClose={closeLightbox} onNavigate={step} />
      )}
    </section>
  )
}
