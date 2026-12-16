import { useLayoutEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Icon } from './Icon'

type Props = { title: string; children: ReactNode; close: () => void; busy?: boolean; exiting?: boolean }

export function BottomSheet({ title, children, close, busy, exiting }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  const [dismissed, setDismissed] = useState(false)
  const closing = dismissed || exiting
  function dismiss() {
    if (!busy) setDismissed(true)
  }
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    dialog.querySelector<HTMLInputElement>('input:not([type=date])')?.focus()
    return () => dialog.close()
  }, [])

  useLayoutEffect(() => {
    if (!closing) return
    const animation = ref.current?.getAnimations().find(item => item instanceof CSSAnimation && item.animationName === 'sheet-out')
    if (!animation) return close()
    animation.onfinish = animation.oncancel = close
    return () => { animation.onfinish = animation.oncancel = null }
  }, [closing, close])

  return <dialog ref={ref} className={closing ? 'closing' : ''} aria-labelledby={id} onCancel={event => {
    event.preventDefault()
    dismiss()
  }} onClick={event => {
    if (event.target === event.currentTarget) dismiss()
  }}>
    <div className="sheet">
      <header><h2 id={id}>{title}</h2>
        <button className="icon-button" disabled={busy} aria-label="Fechar" onClick={dismiss}><Icon name="close" /></button>
      </header>
      {children}
    </div>
  </dialog>
}
