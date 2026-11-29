import type { Profile } from './data/profiles'

interface Props {
  profile: Profile
  title: string
  note: string
  onTitleChange: (value: string) => void
  onNoteChange: (value: string) => void
}

const ProfileForm = ({
  profile,
  title,
  note,
  onTitleChange,
  onNoteChange,
}: Props) => {
  return (
    <div>
      <h4>
        {profile.name}（{profile.id}）
      </h4>
      <div>
        <label>
          标题
          <input
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          备注
          <textarea
            value={note}
            onChange={(event) => onNoteChange(event.target.value)}
          />
        </label>
      </div>
    </div>
  )
}

export default ProfileForm
