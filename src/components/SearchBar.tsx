
type SearchBarProps = {
  value: string
  onChange: (value: string) => void
}

function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <section className="toolbar">
      <input
        type="search"
        placeholder="Filter followed players..."
        aria-label="Filter followed players"
        value={value}
        onChange={event => onChange(event.target.value)}
      />
    </section>
  )
}

export default SearchBar
