import { lazy, Suspense } from 'react'
import { propTypes } from './PipelinesPage.prop'

const LazyPipelinesPage = lazy(() => import('./PipelinesPage'))

export function AsyncPipelinesPage() {
  return (
    <Suspense fallback={null}>
      <LazyPipelinesPage />
    </Suspense>
  )
}

AsyncPipelinesPage.propTypes = propTypes
