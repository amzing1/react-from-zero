import {
  createElement,
  type ComponentPropsWithoutRef,
  type ComponentPropsWithRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react'

type BoxOwnProps = {
  padding?: number
  style?: CSSProperties
  children?: ReactNode
}

type BoxProps<C extends ElementType> = BoxOwnProps & {
  as?: C
} & Omit<ComponentPropsWithoutRef<C>, keyof BoxOwnProps | 'as'>

type RefOf<C extends ElementType> = ComponentPropsWithRef<C>['ref']

function Box<C extends ElementType = 'div'>({
  padding,
  style,
  children,
  as,
  ref,
  ...rest
}: BoxProps<C> & { ref?: RefOf<C> }) {
  const Component = (as ?? 'div') as ElementType
  const mergedStyle = padding === undefined ? style : { ...style, padding }

  // 动态标签的 props 无法在实现内部完全收窄；公共签名仍由 BoxProps<C> 约束。
  return createElement(
    Component,
    { ...rest, ref, style: mergedStyle },
    children,
  )
}

export default Box
