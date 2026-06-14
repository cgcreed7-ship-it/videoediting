import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Sora, Outfit, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const sora = Sora({
  variable: '--font-heading',
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
})
const outfit = Outfit({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
})
const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  title: 'Best Video Editing Course in Hyderabad | VideoEditingInHyderabad.com',
  description:
    'Learn professional video editing in Hyderabad. Adobe Premiere Pro, After Effects, DaVinci Resolve training. 100% placement support. Free demo class at Ameerpet.',
  keywords:
    'video editing course hyderabad, video editing training hyderabad, learn video editing ameerpet, adobe premiere pro course hyderabad, after effects training hyderabad, film editing course hyderabad',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
