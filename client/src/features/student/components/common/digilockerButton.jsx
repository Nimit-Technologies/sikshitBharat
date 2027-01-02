import { Button } from '@/shared/components/common'

// TODO: fetch the documents when the API supports DigiLocker.
const DigilockerButton = () => (
  <Button variant="outline" className="min-h-11 px-3.5 py-2.5 text-sm desktop:min-h-0" disabled>
    DigiLocker: coming soon
  </Button>
)

export default DigilockerButton
