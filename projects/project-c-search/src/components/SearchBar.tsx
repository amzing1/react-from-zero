interface Props {
  value: string
  onChange: (value: string) => void
  onClear: () => void
}

export function SearchBar({ value, onChange, onClear }: Props) {
  return (
    <div className="search-bar">
      <label className="search-bar__label" htmlFor="user-search">
        搜索用户
      </label>
      <div className="search-bar__field">
        <input
          id="user-search"
          type="search"
          value={value}
          placeholder="输入姓名、邮箱、城市或技能，至少 2 个字符"
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => onChange(event.target.value)}
        />
        {value.length > 0 && (
          <button
            type="button"
            className="search-bar__clear"
            onClick={onClear}
          >
            清空
          </button>
        )}
      </div>
    </div>
  )
}
