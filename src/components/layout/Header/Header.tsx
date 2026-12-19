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
        [reading-flow:flex-visual] sm:px-6 lg:min-h-19 lg:flex-nowrap xl:gap-x-6 xl:px-8">
        <a
          href="/"
          className="mr-auto flex h-11 w-16 shrink-0 items-center justify-center
            overflow-hidden rounded-md lg:mr-0 lg:h-12 lg:w-52"
        >
          <picture className="shrink-0">
            <source media="(min-width: 64rem)" srcSet="/Images/logo.png" width="1408" height="768" />
            <img
              src="/Images/logo-icon.png"
              width="741"
              height="768"
              alt="Chocolate Vanilla"
              className="h-27 w-auto max-w-none lg:h-35"
            />
          </picture>
        </a>

        <div className="order-last grid w-full items-center gap-2 min-[28rem]:grid-cols-[auto_1fr]
          sm:gap-4 lg:order-none lg:w-auto lg:flex-1 xl:gap-6">
          <LocationSelector />
          <SearchBar />
        </div>

        <div className="hidden lg:block">{login}</div>
        <Button icon={Plus} className="max-lg:px-3 max-lg:text-sm">
          Post an Ad
        </Button>
        <MobileMenu>{login}</MobileMenu>
      </div>
    </header>
  )
}
