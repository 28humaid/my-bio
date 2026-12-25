import useLanguage from '../../i18n/useLanguage.js'

/**
 * Wraps text so an untranslated value (which falls back to English) reads
 * left-to-right; keeps 6′ 1″ or a phone number in order inside Urdu.
 */
export default function LocalizedText({ entry }) {
  const { language, t } = useLanguage()
  return <bdi dir={entry[language] ? undefined : 'ltr'}>{t(entry)}</bdi>
}
