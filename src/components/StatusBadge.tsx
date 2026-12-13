import { LABEL_STATUS } from '../data/konstanta'
import type { StatusBaca } from '../types'

interface StatusBadgeProps {
  status: StatusBaca
}

/** Label kecil berwarna yang menunjukkan status membaca. */
function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`badge badge--${status}`}>{LABEL_STATUS[status]}</span>
}

export default StatusBadge
