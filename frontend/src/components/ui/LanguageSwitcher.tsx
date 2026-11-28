import { useTranslation } from 'react-i18next'
import { saveLanguagePreference } from '../../i18n'

const LANGUAGES: { code: string; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'vi', label: 'Tiếng Việt' },
]

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const currentLang = i18n.language

  const toggleLanguage = () => {
    const idx = LANGUAGES.findIndex((l) => l.code === currentLang)
    const newLang = LANGUAGES[(idx + 1) % LANGUAGES.length].code
    i18n.changeLanguage(newLang)
    saveLanguagePreference(newLang)
  }

  return (
    <button
      onClick={toggleLanguage}
      className="px-2 py-1 text-xs font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded transition-colors whitespace-nowrap shrink-0"
      title={t('language.title')}
    >
      {LANGUAGES.find((l) => l.code === currentLang)?.label ?? 'EN'}
    </button>
  )
}
