import './globals.css'

export const metadata = {
  title: 'FocusFlow — Track Your Focus, Own Your Time',
  description:
    'FocusFlow automatically tracks how you spend time on your computer, scores your focus, and gives you insights to work smarter — not longer.',
  keywords: 'time tracker, focus tracker, productivity, app usage, windows',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-canvas text-ink antialiased">{children}</body>
    </html>
  )
}
