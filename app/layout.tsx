import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FeedbackRoute AI — Route Customer Feedback Automatically',
  description: 'AI-powered feedback classification and routing for customer success teams. Categorize, score priority, and route feedback to the right team instantly.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d8417d1d-62a9-4440-a762-53acf93fad2b"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
