import { FilesTemplate } from '../../template/FilesTemplate'
import { propTypes } from './FilesPage.prop'

export function FilesPage() {
  return <FilesTemplate />
}

FilesPage.propTypes = propTypes

// Default export is required to use with React.lazy()
export default FilesPage
