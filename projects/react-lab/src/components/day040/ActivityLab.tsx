import {
  Activity,
  startTransition,
  useEffect,
  useState,
  ViewTransition,
} from 'react'

const Edit = () => {
  console.log('edit log')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    console.log('开始订阅')
    return () => {
      console.log('结束订阅')
    }
  }, [])

  return (
    <div className="h-50vh bg-pink-300 text-blue-500">
      <p>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </p>
      <p>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
      </p>
    </div>
  )
}

const Preview = () => {
  console.log('preview log')
  return <div className="h-50vh bg-blue-300 text-white">Preview page</div>
}

const ActivityLab = () => {
  const [isPrevew, setIsPreview] = useState(true)

  const handleClick = () => {
    startTransition(() => {
      setIsPreview((prev) => !prev)
    })
  }
  return (
    <div>
      <ViewTransition>
        <Activity mode={isPrevew ? 'visible' : 'hidden'}>
          <Preview />
        </Activity>
      </ViewTransition>
      <ViewTransition>
        <Activity mode={isPrevew ? 'hidden' : 'visible'}>
          <Edit />
        </Activity>
      </ViewTransition>

      <button onClick={handleClick}>toggle</button>
    </div>
  )
}

export default ActivityLab
