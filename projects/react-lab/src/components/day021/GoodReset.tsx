import { useState } from 'react'
import ProfileEditor from './ProfileEditor'
import { PROFILES } from './data/profiles'

const GoodReset = () => {
  const [selectedId, setSelectedId] = useState(PROFILES[0]!.id)
  const selected = PROFILES.find((profile) => profile.id === selectedId)!

  console.log('[GoodReset] render', selectedId)

  return (
    <section>
      <h3>✅ key 重置：切换用户 = 卸载重建，无 Effect</h3>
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
      <ProfileEditor key={selected.id} profile={selected} />
    </section>
  )
}

export default GoodReset
