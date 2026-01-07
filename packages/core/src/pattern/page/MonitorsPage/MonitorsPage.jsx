import { MonitorsTemplate } from '../../template/MonitorsTemplate'
import { propTypes } from './MonitorsPage.prop'

export function MonitorsPage() {
  return <MonitorsTemplate />
}

MonitorsPage.propTypes = propTypes

// Default export is required to use with React.lazy()
export default MonitorsPage
