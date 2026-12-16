import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react'
import { Icon, getSupabaseClient } from '../shared'
import { subscribeToTableChanges } from '../realtime'
import { calculateTaskProgress, createTask, deleteTask, getLocalTaskDate, listTasks, updateTask, completeTask, reopenTask, type Task } from './service'

import { DailyProgress, DateNavigator, DayHeading } from './DayOverview'
import { TaskList } from './TaskList'
import { TaskEditor } from './TaskEditor'

type Props = { householdId: string; userId: string; names?: Record<string, string> }

export function TasksScreen({ householdId, userId, names }: Props) {
  const [taskDate, setDate] = useState(getLocalTaskDate)
  const [tasks, setTasks] = useState<Task[]>([])
  // undefined closes the sheet, null creates a task, a record opens its actions.
  const [editor, setEditor] = useState<Task | null>()
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [connection, setConnection] = useState<'connecting' | 'connected' | 'disconnected'>('connecting')
  const client = getSupabaseClient()
  const request = useRef(0)
  const [syncError, setSyncError] = useState('')

  const refresh = useCallback(async () => {
    const id = ++request.current
    try {
      const result = await listTasks(client, householdId, taskDate)
      if (id === request.current) {
        setTasks(result)
        setSyncError('')
      }
    } catch {
      if (id === request.current) setSyncError('Não foi possível atualizar as tarefas.')
    } finally {
      if (id === request.current) setLoading(false)
    }
  }, [client, householdId, taskDate])

  const onTasksChanged = useEffectEvent(() => { void refresh() })

  useEffect(() => {
    void refresh()
    return () => { request.current++ }
  }, [refresh])

  useEffect(() => {
    return subscribeToTableChanges(client, {
      channelName: `household-tasks:${householdId}`,
      tableName: 'tasks',
      filter: `household_id=eq.${householdId}`,
    }, { onChange: onTasksChanged, onConnectionChange: setConnection })
  }, [client, householdId])

  function selectDay(day: string) {
    if (taskDate === day) return
    request.current++
    setLoading(true)
    setError('')
    setSyncError('')
    setTasks([])
    setDate(day)
  }

  async function toggle(task: Task) {
    const restoreFocus = document.activeElement?.matches('.toggle:focus-visible')
    setBusy(true)
    setError('')
    try {
      const transition = task.completed_at ? reopenTask : completeTask
      await transition(client, task.id)
      await refresh()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível atualizar a tarefa.')
    } finally {
      setBusy(false)
      if (restoreFocus) requestAnimationFrame(() => {
        if (document.activeElement === document.body) {
          document.querySelector<HTMLButtonElement>(`[data-task="${CSS.escape(task.id)}"]`)?.focus()
        }
      })
    }
  }

  const progress = calculateTaskProgress(tasks)
  return <section className="planner" aria-label="Tarefas do casal">
    <DayHeading progress={progress} />
    <DateNavigator value={taskDate} change={selectDay} disabled={busy} />
    {taskDate !== getLocalTaskDate() && <button className="today" disabled={busy} onClick={() => selectDay(getLocalTaskDate())}>Voltar para hoje</button>}
    {connection === 'disconnected' && <p role="status">Conexão interrompida. Tentando reconectar…</p>}
    {syncError && <p role="alert" className="error">{syncError} <button onClick={refresh}>Tentar novamente</button></p>}
    {error && <p role="alert" className="error">{error}</p>}
    {loading ? <p className="loading-state">Carregando tarefas…</p> : (!syncError || tasks.length > 0) && <>
      <DailyProgress {...progress} />
      <TaskList tasks={tasks} userId={userId} names={names} busy={busy} toggle={toggle} options={setEditor} />
    </>}
    <div className="action-bar">
      <button className="primary-button" disabled={busy} onClick={() => setEditor(null)}><Icon name="plus" />Nova tarefa</button>
    </div>
    {editor !== undefined && <TaskEditor task={editor} day={taskDate}
      creator={editor && names?.[editor.created_by] || (editor?.created_by === userId ? 'você' : 'outra pessoa')}
      close={() => setEditor(undefined)}
      save={async (title, date) => {
        if (editor) await updateTask(client, householdId, editor.id, { title, taskDate: date })
        else await createTask(client, { householdId, userId, title, taskDate: date })
        if (date === taskDate) await refresh()
        else selectDay(date)
      }}
      remove={async () => {
        if (editor) await deleteTask(client, householdId, editor.id)
        await refresh()
      }}
    />}
  </section>
}
