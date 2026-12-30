import { getErrorMessage } from '@/shared/lib/apiError'
import Notice from './notice'

// Announces a failed request. Shows nothing without an `error`.
const ErrorNotice = ({ error }) =>
  error ? (
    <div role="alert">
      <Notice tone="danger">{getErrorMessage(error)}</Notice>
    </div>
  ) : null

export default ErrorNotice
