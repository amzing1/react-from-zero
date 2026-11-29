import DerivedLab from './DerivedLab'
import EffectEventLab from './EffectEventLab'
import NotifyLab from './NotifyLab'
import ResetLab from './ResetLab'

const EffectAuditLab = () => {
  return (
    <div>
      <h2>Day 021 · 你可能不需要 Effect</h2>
      <p>
        打开控制台，对照 render 次数与 Effect 日志。开发环境 StrictMode
        会让日志成对出现，属正常现象。
      </p>
      <DerivedLab />
      <ResetLab />
      <NotifyLab />
      <EffectEventLab />
    </div>
  )
}

export default EffectAuditLab
