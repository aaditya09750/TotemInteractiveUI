import HeaderBehavior from './HeaderBehavior'
import { TotemLogo } from '@/components/shared'

/**
 * Header — Server shell passing server-rendered <TotemLogo /> instances
 * into <HeaderBehavior /> for smooth scroll-morphing floating navigation.
 */
export default function Header() {
  return (
    <HeaderBehavior
      desktopLogo={<TotemLogo size={34} subtitle="BY TOTEM INTERACTIVE" />}
      mobileLogo={<TotemLogo size={30} subtitle="" />}
    />
  )
}
