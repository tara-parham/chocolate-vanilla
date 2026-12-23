import { useState } from 'react'
import { Check, ChevronDown, MapPin } from 'lucide-react'
import { locations } from '../../../data/locations'
import useDisclosure from './useDisclosure'

export default function LocationSelector() {
  const [selected, setSelected] = useState(locations[0])
  const { open, container, trigger, close, toggle } = useDisclosure()

  return (
    <div ref={container} className="relative shrink-0 max-md:min-w-0 max-md:flex-1 md:max-[64.0625rem]:mr-auto">
      <button
        type="button"
        ref={trigger}
        aria-expanded={open}
        aria-controls="locations"
        onClick={toggle}
        className="flex h-11 w-full cursor-pointer items-center gap-2 rounded-lg px-2
          text-sm font-medium text-chocolate transition-colors hover:bg-vanilla
          active:bg-warm-gray aria-expanded:bg-vanilla max-md:gap-1 max-md:px-1 sm:px-3 sm:text-[0.9375rem]"
      >
        <MapPin size={20} aria-hidden="true" className="shrink-0" />
        <span className="truncate">{selected}</span>
        <ChevronDown size={16} aria-hidden="true" className="ml-auto shrink-0" />
      </button>
      <ul
        id="locations"
        hidden={!open}
        aria-label="Locations"
        className="absolute top-full left-0 z-10 mt-2 max-h-[60dvh] w-56 overflow-y-auto
          rounded-xl border border-warm-gray bg-white p-1.5 shadow-sm"
      >
        {locations.map(location => (
          <li key={location}>
            <button
              type="button"
              aria-pressed={selected === location}
              onClick={() => {
                setSelected(location)
                close()
              }}
              className="flex min-h-11 w-full cursor-pointer items-center justify-between
                rounded-md px-3 text-sm hover:bg-vanilla active:bg-warm-gray
                aria-pressed:font-semibold aria-pressed:text-chocolate"
            >
              {location}
              {selected === location && <Check size={18} aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
