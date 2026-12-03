import type { User } from '@/types'

export function UserCard({ user }: { user: User }) {
  return (
    <article className="user-card">
      <div className="user-card__avatar" aria-hidden="true">
        {user.name.slice(0, 1)}
      </div>
      <div className="user-card__body">
        <div className="user-card__heading">
          <h2>{user.name}</h2>
          <span className="user-card__role">{user.role}</span>
        </div>
        <p className="user-card__meta">
          {user.city} · <a href={`mailto:${user.email}`}>{user.email}</a>
        </p>
        <ul className="user-card__tags">
          {user.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
