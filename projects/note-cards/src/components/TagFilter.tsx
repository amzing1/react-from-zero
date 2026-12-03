import styles from './TagFilter.module.scss'
interface Props {
  tags: string[]
  selected: string[]
  toggleSelected: (id: string) => void
}

const TagFilter = ({ tags, selected, toggleSelected }: Props) => {
  return (
    <div className={styles['tag-filter']}>
      {tags.map((v) => (
        <button
          type="button"
          key={v}
          aria-pressed={selected.includes(v)}
          className={`${styles['tag-item']} ${selected.includes(v) ? styles['active'] : ''}`}
          onClick={() => toggleSelected(v)}
        >
          {v}
        </button>
      ))}
    </div>
  )
}

export default TagFilter
