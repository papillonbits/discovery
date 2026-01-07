import { lazy, Suspense } from 'react'
import { propTypes } from './InstancesPage.prop'

const LazyInstancesPage = lazy(() => import('./InstancesPage'))

export function AsyncInstancesPage() {
  return (
    <Suspense fallback={null}>
      <LazyInstancesPage />
    </Suspense>
  )
}

AsyncInstancesPage.propTypes = propTypes
