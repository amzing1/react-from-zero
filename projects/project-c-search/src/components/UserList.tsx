import type { User } from '@/types'
import { UserCard } from './UserCard'

export function UserList({ users }: { users: User[] }) {
  return (
    <ul className="user-list">
      {users.map((user) => (
        <li key={user.id}>
          <UserCard user={user} />
        </li>
      ))}
    </ul>
  )
}
