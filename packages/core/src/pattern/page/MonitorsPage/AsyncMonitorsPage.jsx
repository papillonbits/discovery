import { lazy, Suspense } from 'react'
import { propTypes } from './MonitorsPage.prop'

const LazyMonitorsPage = lazy(() => import('./MonitorsPage'))

export function AsyncMonitorsPage() {
  return (
    <Suspense fallback={null}>
      <LazyMonitorsPage />
    </Suspense>
  )
}

AsyncMonitorsPage.propTypes = propTypes
