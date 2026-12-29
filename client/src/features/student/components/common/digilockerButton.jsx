import { Button } from '@/shared/components/common'

const DigilockerButton = ({ isFetched, onFetch }) => (
  <Button
    variant="outline"
    className="min-h-11 px-3.5 py-2.5 text-sm desktop:min-h-0"
    disabled={isFetched}
    onClick={onFetch}
  >
    {isFetched ? 'Fetched from DigiLocker' : 'Fetch from DigiLocker'}
  </Button>
)

export default DigilockerButton
