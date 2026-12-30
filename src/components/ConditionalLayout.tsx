"use client"
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Header from './Header'
import Footer from './Footer'
import StickyCTA from './StickyCTA'
import QuickDock from './QuickDock'
import { trackEvent } from '@/lib/analytics'

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  // One delegated listener counts taps on every phone link on the site
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="tel:"]')
      if (link) trackEvent('phone_click', { phone_number: link.getAttribute('href')!.slice(4), page_path: location.pathname })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  if (pathname.startsWith('/admin')) return <>{children}</>
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <StickyCTA />
      <QuickDock />
    </>
  )
}
