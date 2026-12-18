import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'
import { Button } from '@/shared/components/ui/button'

export default function Home() {
  return (
    <>
      <header className="flex items-center justify-end gap-2 p-4">
        <Show when="signed-out">
          <SignInButton mode="modal">
            <Button variant="ghost">Sign in</Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button>Sign up</Button>
          </SignUpButton>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
      <main className="flex min-h-[calc(100vh-4.5rem)] flex-col items-center justify-center gap-4">
        <h1 className="text-3xl font-semibold">Sikshit Bharat</h1>
        <Button>Get started</Button>
      </main>
    </>
  )
}
