import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const Child1 = () => {
  const [isHover, setIsHover] = useState(false)
  const [pos, setPos] = useState<[number, number]>([0, 0])
  const anchorRef = useRef<HTMLDivElement | null>(null)
  const floatRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (isHover && floatRef.current && anchorRef.current) {
      const floatRect = floatRef.current.getBoundingClientRect()
      const anchorRect = anchorRef.current?.getBoundingClientRect()
      if (window.innerHeight - anchorRect.bottom < floatRect.height) {
        setPos([anchorRect.left, anchorRect.top - floatRect.height])
      } else {
        setPos([anchorRect.left, anchorRect.bottom + floatRect.height])
      }
    } else {
      setPos([0, 0])
    }
  }, [isHover])
  return (
    <div className="w-[20vw] h-screen relative">
      <div
        ref={anchorRef}
        className="absolute bottom-5 left-0 bg-pink-400 text-white w-30 h-30"
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
      >
        hover me
      </div>
      {isHover && (
        <div
          ref={floatRef}
          className={`fixed bg-blue-500 w-50 h-100`}
          style={{
            left: `${pos[0]}px`,
            top: `${pos[1]}px`
          }}
        >
          float
        </div>
      )}
    </div>
  )
}

const Child2 = () => {
  const [isHover, setIsHover] = useState(false)
  const [pos, setPos] = useState<[number, number]>([0, 0])
  const anchorRef = useRef<HTMLDivElement | null>(null)
  const floatRef = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    if (isHover && floatRef.current && anchorRef.current) {
      const floatRect = floatRef.current.getBoundingClientRect()
      const anchorRect = anchorRef.current?.getBoundingClientRect()
      if (window.innerHeight - anchorRect.bottom < floatRect.height) {
        setPos([anchorRect.left, anchorRect.top - floatRect.height])
      } else {
        setPos([anchorRect.left, anchorRect.bottom + floatRect.height])
      }
    } else {
      setPos([0,0])
    }
  }, [isHover])
  return (
    <div className="w-[20vw] h-screen relative">
      <div
        ref={anchorRef}
        className="absolute bottom-5 left-0 bg-pink-400 text-white w-30 h-30"
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
      >
        hover me
      </div>
      {isHover && (
        <div
          ref={floatRef}
          className={`fixed bg-blue-500 w-50 h-100`}
          style={{
            left: `${pos[0]}px`,
            top: `${pos[1]}px`
          }}
        >
          float
        </div>
      )}
    </div>
  )
}

const EffectLab = () => {
  return <div className='flex gap-6'>
    <Child1 />
    <Child2 />
  </div>
}

export default EffectLab