import { InstancesTemplate } from '../../template/InstancesTemplate'
import { propTypes } from './InstancesPage.prop'

export function InstancesPage() {
  return <InstancesTemplate />
}

InstancesPage.propTypes = propTypes

// Default export is required to use with React.lazy()
export default InstancesPage
