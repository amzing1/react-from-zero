import { useState } from 'react'
import type { Profile } from './data/profiles'
import ProfileForm from './ProfileForm'

interface Props {
  profile: Profile
}

// ✅ key 重置版：没有重置 Effect，草稿初始值直接来自 prop
const ProfileEditor = ({ profile }: Props) => {
  const [draftTitle, setDraftTitle] = useState(profile.title)
  const [draftNote, setDraftNote] = useState(profile.note)

  console.log('[GoodProfileEditor] render', profile.id, { draftTitle, draftNote })

  return (
    <ProfileForm
      profile={profile}
      title={draftTitle}
      note={draftNote}
      onTitleChange={setDraftTitle}
      onNoteChange={setDraftNote}
    />
  )
}

export default ProfileEditor
