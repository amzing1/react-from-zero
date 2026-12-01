import type { ReactNode } from "react";

type AlertProps =
  | { variant: 'info'; children: ReactNode }
  | { variant: 'warn'; children: ReactNode; actionLabel: string; onAction: () => void }

function Alert(props: AlertProps) {
  switch (props.variant) {
    case 'info':
      return <div className="alert alert--info">{props.children}</div>
    case 'warn':
      return (
        <div className="alert alert--warn">
          {props.children}
          <button onClick={props.onAction}>{props.actionLabel}</button>
        </div>
      )
    default: {
      const exhaustive: never = props
      return exhaustive
    }
  }
}

export default Alert;