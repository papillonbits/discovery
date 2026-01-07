import { lazy, Suspense } from 'react'
import { propTypes } from './FilesPage.prop'

const LazyFilesPage = lazy(() => import('./FilesPage'))

export function AsyncFilesPage() {
  return (
    <Suspense fallback={null}>
      <LazyFilesPage />
    </Suspense>
  )
}

AsyncFilesPage.propTypes = propTypes
