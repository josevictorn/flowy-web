import { createRouter, RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'

import { routeTree } from './routeTree.gen'

import './index.css'
import { ThemeProvider } from './components/header/mode-toggle/theme-provider'
import { auth } from './lib/auth'

// Create a new router instance
const router = createRouter({
  routeTree,
  context: { authentication: undefined!, user: undefined! },
})

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

function InnerApp() {
  const { data, isPending } = auth.useSession()

  if (isPending) {
    return <div>Loading...</div>
  }

  return (
    <ThemeProvider defaultTheme="system">
      <RouterProvider
        router={router}
        context={{ authentication: data?.session, user: data?.user }}
      />
    </ThemeProvider>
  )
}

// Render the app
const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)

  root.render(
    <StrictMode>
      <InnerApp />
    </StrictMode>,
  )
}
