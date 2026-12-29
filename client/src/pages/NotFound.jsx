import { Link } from 'react-router-dom'
import { Button } from '@/shared/components/ui/button'

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <Button asChild className="min-h-11 px-5">
        <Link to="/">Go home</Link>
      </Button>
    </main>
  )
}
