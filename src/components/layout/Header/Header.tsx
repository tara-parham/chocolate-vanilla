import { Plus, UserRound } from 'lucide-react'
import Button from '../../ui/Button'
import LocationSelector from './LocationSelector'
import MobileMenu from './MobileMenu'
import SearchBar from './SearchBar'

export default function Header() {
  const login = (
    <Button variant="ghost" icon={UserRound}>
      Login / Sign Up
    </Button>
  )

  return (
    <header className="border-b border-warm-gray bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3
        [reading-flow:flex-visual] max-md:gap-x-2 max-md:px-3 sm:px-6 min-[64.0625rem]:min-h-19 min-[64.0625rem]:flex-nowrap xl:gap-x-6 xl:px-8">
        <a
          href="/"
          className="flex h-11 w-16 shrink-0 items-center justify-center
            overflow-hidden rounded-md min-[64.0625rem]:h-12 min-[64.0625rem]:w-52"
        >
          <picture className="shrink-0">
            <source media="(min-width: 64.0625rem)" srcSet="/Images/logo.png" width="1408" height="768" />
            <img
              src="/Images/logo-icon.png"
              width="741"
              height="768"
              alt="Chocolate Vanilla"
              className="h-27 w-auto max-w-none min-[64.0625rem]:h-35"
            />
          </picture>
        </a>

        <div className="contents min-[64.0625rem]:grid min-[64.0625rem]:flex-1
          min-[64.0625rem]:grid-cols-[auto_1fr] min-[64.0625rem]:items-center min-[64.0625rem]:gap-4 xl:gap-6">
          <LocationSelector />
          <SearchBar />
        </div>

        <div className="hidden min-[64.0625rem]:block">{login}</div>
        <Button icon={Plus} className="max-[64.0625rem]:px-3 max-[64.0625rem]:text-sm">
          <span className="hidden min-[28rem]:inline">Post an Ad</span>
          <span className="min-[28rem]:hidden">Sell</span>
        </Button>
        <MobileMenu>{login}</MobileMenu>
      </div>
    </header>
  )
}
