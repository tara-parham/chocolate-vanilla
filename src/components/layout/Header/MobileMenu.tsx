import type { ReactNode } from 'react'
import { Menu, X } from 'lucide-react'
import useDisclosure from './useDisclosure'

export default function MobileMenu({ children }: { children: ReactNode }) {
  const { open, container, trigger, toggle } = useDisclosure()
  const Icon = open ? X : Menu

  return (
    <div ref={container} className="relative min-[64.0625rem]:hidden">
      <button
        ref={trigger}
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-controls="mobile-menu"
        aria-expanded={open}
        onClick={toggle}
        className="grid size-11 cursor-pointer place-items-center rounded-lg text-chocolate
          transition-colors hover:bg-vanilla active:bg-warm-gray aria-expanded:bg-vanilla"
      >
        <Icon size={24} aria-hidden="true" />
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute top-full right-0 z-10 mt-2 rounded-xl border border-warm-gray
          bg-white p-1.5 shadow-sm"
      >
        {children}
      </div>
    </div>
  )
}
