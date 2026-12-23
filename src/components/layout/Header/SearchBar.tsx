import { useRef, useState } from 'react'
import { Search, X } from 'lucide-react'

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const input = useRef<HTMLInputElement>(null)

  return (
    <form
      role="search"
      onSubmit={event => event.preventDefault()}
      className="flex h-11 min-w-0 items-center gap-2.5 rounded-lg border border-warm-gray
        bg-white pl-3.5 text-chocolate transition-colors focus-within:border-chocolate
        focus-within:ring-2 focus-within:ring-chocolate/15 max-[64.0625rem]:order-last max-[64.0625rem]:w-full"
    >
      <Search size={20} aria-hidden="true" className="shrink-0" />
      <input
        ref={input}
        type="search"
        aria-label="Search baking equipment"
        placeholder="Search baking equipment..."
        value={query}
        onChange={event => setQuery(event.target.value)}
        className="h-full min-w-0 flex-1 pr-2 text-base text-espresso outline-none
          placeholder:text-espresso/65 min-[64.0625rem]:text-[0.9375rem] [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            setQuery('')
            input.current?.focus()
          }}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg
            transition-colors hover:text-dark-chocolate active:bg-vanilla"
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </form>
  )
}
