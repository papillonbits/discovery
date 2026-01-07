import { DashboardTemplate } from '../../template/DashboardTemplate'
import { propTypes } from './DashboardPage.prop'

export function DashboardPage() {
  return <DashboardTemplate />
}

DashboardPage.propTypes = propTypes

// Default export is required to use with React.lazy()
export default DashboardPage
