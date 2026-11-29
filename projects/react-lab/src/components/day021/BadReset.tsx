import { useState } from 'react'
import BadProfileEditor from './BadProfileEditor'
import { PROFILES } from './data/profiles'

const BadReset = () => {
  const [selectedId, setSelectedId] = useState(PROFILES[0]!.id)
  const selected = PROFILES.find((profile) => profile.id === selectedId)!

  console.log('[BadReset] render', selectedId)

  return (
    <section>
      <h3>❌ Effect 重置：切换用户后草稿先闪旧值</h3>
      <select
        value={selectedId}
        onChange={(event) => setSelectedId(event.target.value)}
      >
        {PROFILES.map((profile) => (
          <option key={profile.id} value={profile.id}>
            {profile.name}
          </option>
        ))}
      </select>
      <BadProfileEditor profile={selected} />
    </section>
  )
}

export default BadReset
