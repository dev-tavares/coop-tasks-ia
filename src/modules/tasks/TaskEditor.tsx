import { useState } from 'react'
import { BottomSheet, Icon } from '../shared'
import type { Task } from './service'

type Props = {
  task: Task | null
  creator: string
  day: string
  close: () => void
  save: (title: string, date: string) => Promise<void>
  remove: () => Promise<void>
}

export function TaskEditor({ task, creator, day, close, save, remove }: Props) {
  const [mode, setMode] = useState<'options' | 'edit' | 'delete'>(task ? 'options' : 'edit')
  const [title, setTitle] = useState(task?.title ?? '')
  const [date, setDate] = useState(task?.task_date ?? day)
  const [busy, setBusy] = useState(false)
  const [exiting, setExiting] = useState(false)
  const [error, setError] = useState('')

  async function submit() {
    setBusy(true)
    try {
      if (mode === 'delete') await remove()
      else await save(title, date)
      setExiting(true)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Tente novamente.')
      setBusy(false)
    }
  }

  const heading = mode === 'delete' ? 'Excluir tarefa?' : mode === 'options' ? 'Opções da tarefa' : task ? 'Editar tarefa' : 'Nova tarefa'
  return <BottomSheet title={heading} close={close} busy={busy} exiting={exiting}>
    {mode !== 'edit' && <p className="selected-task">{task?.title}</p>}
    {mode === 'options' ? <>
      <p>Criada por {creator}</p>
      <button className="option" onClick={() => setMode('edit')}><Icon name="edit" />Editar</button>
      <button className="option danger" onClick={() => setMode('delete')}><Icon name="trash" />Excluir</button>
    </> : <form onSubmit={event => { event.preventDefault(); void submit() }}>
      {mode === 'edit' ? <>
        <label>Tarefa<input required autoFocus maxLength={120} placeholder="O que vamos fazer?" value={title} onChange={e => setTitle(e.target.value)} /></label>
        <label>Data<input required type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
      </> : <p>Ela será removida para os dois. Não é possível desfazer.</p>}
      {error && <p role="alert" className="error">{error}</p>}
      <button className={mode === 'delete' ? 'primary-button destructive' : 'primary-button'}
        disabled={busy || (mode === 'edit' && !title.trim())}>
        {busy ? 'Aguarde…' : mode === 'delete' ? 'Excluir tarefa' : task ? 'Salvar alterações' : 'Criar tarefa'}
      </button>
      <button type="button" className="cancel" disabled={busy} onClick={() => setExiting(true)}>Cancelar</button>
    </form>}
  </BottomSheet>
}
