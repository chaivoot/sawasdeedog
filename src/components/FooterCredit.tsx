'use client'

import { usePathname } from 'next/navigation'

/**
 * "หมาสนุก" links to dogsanook.com from the home page only; elsewhere it is plain text,
 * since the same link in the footer of every page reads as a sitewide link scheme to Google.
 */
export function FooterCredit() {
  if (usePathname() !== '/') return <>หมาสนุก</>
  return (
    <a href="https://dogsanook.com" className="site-footer__credit">
      หมาสนุก
    </a>
  )
}
