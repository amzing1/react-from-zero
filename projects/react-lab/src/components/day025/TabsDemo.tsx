import { useState } from 'react'
import { Tabs } from './Tabs'

// 受控：选中值完全由外部 state 驱动，Tabs 内部不 setState
function ControlledTabs() {
  const [tab, setTab] = useState('tab2')

  return (
    <section>
      <h3>受控：value + onValueChange</h3>
      <button
        onClick={() => setTab((prev) => (prev === 'tab1' ? 'tab2' : 'tab1'))}
      >
        外部切换
      </button>
      <Tabs value={tab} onValueChange={setTab}>
        <Tabs.List>
          <Tabs.Tab value="tab1">tab1</Tabs.Tab>
          <Tabs.Tab value="tab2">tab2</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="tab1">
          <div>tab1 content</div>
        </Tabs.Panel>
        <Tabs.Panel value="tab2">
          <div>tab2 content</div>
        </Tabs.Panel>
      </Tabs>
    </section>
  )
}

// 非受控：defaultValue 只作初始值，之后由 Tabs 内部 state 管理
function UncontrolledTabs() {
  return (
    <section>
      <h3>非受控：defaultValue</h3>
      <Tabs defaultValue="tab1">
        <Tabs.List>
          <Tabs.Tab value="tab1">tab1</Tabs.Tab>
          <Tabs.Tab value="tab2">tab2</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="tab1">
          <div>tab1 content</div>
        </Tabs.Panel>
        <Tabs.Panel value="tab2">
          <div>tab2 content</div>
        </Tabs.Panel>
      </Tabs>
    </section>
  )
}

const TabsDemo = () => {
  return (
    <div>
      <ControlledTabs />
      <UncontrolledTabs />
    </div>
  )
}

export default TabsDemo
