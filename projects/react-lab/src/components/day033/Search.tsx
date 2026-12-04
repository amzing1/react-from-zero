const Search = ({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) => {
  return (
    <div>
      <input value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}

export default Search
