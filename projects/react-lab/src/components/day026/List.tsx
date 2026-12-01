import type { ListProps } from './types'

const List = <T extends { id: string },>(props: ListProps<T>) => {
  if (props.items.length === 0) {
    return <>{props.empty ?? '暂无数据'}</>
  }

  return (
    <ul>
      {props.items.map((item) => (
        <li key={item.id}>{props.renderItem(item)}</li>
      ))}
    </ul>
  )
}

export default List
