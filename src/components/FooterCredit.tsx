'use client'

import { usePathname } from 'next/navigation'

/**
 * "Website by หมาสนุก": on the home page "Website" links to fundamental.co.th and "หมาสนุก"
 * to dogsanook.com; elsewhere it is plain text, since the same links in the footer of every
 * page read as a sitewide link scheme to Google. Both links look like the text around them.
 */
export function FooterCredit() {
  if (usePathname() !== '/') return <>Website by หมาสนุก</>
  return (
    <>
      <a href="https://fundamental.co.th" className="site-footer__credit">
        Website
      </a>{' '}
      by{' '}
      <a href="https://dogsanook.com" className="site-footer__credit">
        หมาสนุก
      </a>
    </>
  )
}
