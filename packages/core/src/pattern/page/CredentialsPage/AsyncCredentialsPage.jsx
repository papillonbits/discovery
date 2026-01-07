import { lazy, Suspense } from 'react'
import { propTypes } from './CredentialsPage.prop'

const LazyCredentialsPage = lazy(() => import('./CredentialsPage'))

export function AsyncCredentialsPage() {
  return (
    <Suspense fallback={null}>
      <LazyCredentialsPage />
    </Suspense>
  )
}

AsyncCredentialsPage.propTypes = propTypes
