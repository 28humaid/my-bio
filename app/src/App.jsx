import VerseBanner from './components/layout/VerseBanner.jsx'
import DetailsPage from './pages/DetailsPage.jsx'
// import LanguagePage from './pages/LanguagePage.jsx'

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <VerseBanner />

      <main className="mx-auto w-full max-w-[824px] flex-1 px-5 py-6 sm:px-8 sm:py-12">
        <DetailsPage />
      </main>
    </div>
  )
}
