import { useEffect, useState } from 'react'
import type { Profile } from './data/profiles'
import ProfileForm from './ProfileForm'

interface Props {
  profile: Profile
}

// ❌ Effect 重置版：切换 profile 时先渲染旧草稿，Effect 跑完才覆盖
const BadProfileEditor = ({ profile }: Props) => {
  const [draftTitle, setDraftTitle] = useState(profile.title)
  const [draftNote, setDraftNote] = useState(profile.note)

  console.log('[BadProfileEditor] render', profile.id, { draftTitle, draftNote })

  useEffect(() => {
    console.log('[BadProfileEditor] reset effect', profile.id)
    setDraftTitle(profile.title)
    setDraftNote(profile.note)
  }, [profile])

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

export default BadProfileEditor
