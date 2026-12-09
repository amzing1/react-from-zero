import { themeStore as useThemeStore } from './themeStore'

const ThemeLab = () => {
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)
  const dark = theme === 'dark'

  return (
    <section>
      <h3>主题持久化（persist）</h3>
      <button onClick={toggleTheme}>切换主题（当前：{theme}）</button>
      <div
        style={{
          marginTop: 8,
          padding: 16,
          borderRadius: 8,
          border: '1px solid #9ca3af',
          background: dark ? '#1f2937' : '#f3f4f6',
          color: dark ? '#f9fafb' : '#111827',
        }}
      >
        这块容器的配色跟随 theme，刷新页面后应保持。
      </div>
      <p style={{ fontSize: 13 }}>
        验证迁移：DevTools → Application → Local Storage，把{' '}
        <code>react-lab-theme</code> 改成{' '}
        <code>{'{"state":{"mode":"dark"},"version":0}'}</code> 后刷新，应迁移为
        dark。改成非法 JSON 后刷新，应回退 light 且控制台只报错不崩。
      </p>
    </section>
  )
}

export default ThemeLab
