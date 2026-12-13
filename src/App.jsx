import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import PageFallback from './components/PageFallback'
import ScrollToTop from './components/ScrollToTop'
import SiteLayout from './layouts/SiteLayout'
import HomePage from './pages/HomePage'

const AreasPage = lazy(() => import('./pages/AreasPage'))
const SectorPage = lazy(() => import('./pages/SectorPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route
            path="areas"
            element={
              <Suspense fallback={<PageFallback />}>
                <AreasPage />
              </Suspense>
            }
          />
          <Route
            path="scrap-pickup/:slug"
            element={
              <Suspense fallback={<PageFallback />}>
                <SectorPage />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<PageFallback />}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </>
  )
}