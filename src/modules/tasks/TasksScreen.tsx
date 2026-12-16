import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { getSupabaseClient } from '../shared'
import { subscribeToTableChanges } from '../realtime'
import { calculateTaskProgress, createTask, deleteTask, getLocalTaskDate, listTasks, updateTask, completeTask, reopenTask, type Task } from './service'

type Props = { householdId: string; userId: string }

function shiftDate(taskDate: string, amount: number): string {
  const [year, month, day] = taskDate.split('-').map(Number)
  const date = new Date(year, month - 1, day + amount)
  return getLocalTaskDate(date)
}

export function TasksScreen({ householdId, userId }: Props) {
  const [taskDate, setTaskDate] = useState(getLocalTaskDate)
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingTitle, setEditingTitle] = useState('')
  const [editingDate, setEditingDate] = useState('')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [connection, setConnection] = useState<'connecting' | 'connected' | 'disconnected'>('connecting')
  const client = useMemo(() => getSupabaseClient(), [])

  const refresh = useCallback(async () => {
    const result = await listTasks(client, householdId, taskDate)
    setTasks(result)
    setError('')
  }, [client, householdId, taskDate])

  useEffect(() => {
    let active = true
    setLoading(true)
    listTasks(client, householdId, taskDate)
      .then((result) => { if (active) { setTasks(result); setError('') } })
      .catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : 'Não foi possível carregar as tarefas.') })
      .finally(() => { if (active) setLoading(false) })

    const unsubscribe = subscribeToTableChanges(client, {
      channelName: `household-tasks:${householdId}`,
      tableName: 'tasks',
      filter: `household_id=eq.${householdId}`,
    }, {
      onChange: () => { if (active) void refresh().catch(() => setError('Falha ao sincronizar. Atualize para tentar novamente.')) },
      onConnectionChange: (state) => { if (active) setConnection(state) },
    })
    return () => { active = false; unsubscribe() }
  }, [client, householdId, taskDate, refresh])

  async function run(action: () => Promise<unknown>) {
    setBusy(true)
    setError('')
    try { await action(); await refresh() }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Não foi possível concluir a ação.') }
    finally { setBusy(false) }
  }

  async function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextTitle = title
    await run(async () => {
      await createTask(client, { householdId, userId, title: nextTitle, taskDate })
      setTitle('')
    })
  }

  async function saveEdit(taskId: string) {
    await run(async () => {
      await updateTask(client, householdId, taskId, { title: editingTitle, taskDate: editingDate })
      setEditingId(null)
    })
  }

  async function remove(taskId: string) {
    await run(() => deleteTask(client, householdId, taskId))
  }

  const progress = calculateTaskProgress(tasks)
  const pending = tasks.filter((task) => task.completed_at === null)
  const completed = tasks.filter((task) => task.completed_at !== null)
  const isToday = taskDate === getLocalTaskDate()

  return (
    <section className="tasks-card" aria-labelledby="tasks-title">
      <div className="tasks-heading">
        <div><p className="tasks-kicker">NOSSO DIA</p><h2 id="tasks-title">Tarefas compartilhadas</h2></div>
        <span className={`sync-state ${connection}`}><i />{connection === 'connected' ? 'Sincronizado' : connection === 'connecting' ? 'Conectando' : 'Offline'}</span>
      </div>
      <div className="task-date-row">
        <button className="date-step" type="button" aria-label="Dia anterior" onClick={() => setTaskDate((date) => shiftDate(date, -1))}>‹</button>
        <label htmlFor="task-date">{isToday ? 'Hoje' : 'Escolher dia'}<input id="task-date" type="date" required value={taskDate} onChange={(event) => { if (event.target.value) setTaskDate(event.target.value) }} /></label>
        <button className="date-step" type="button" aria-label="Próximo dia" onClick={() => setTaskDate((date) => shiftDate(date, 1))}>›</button>
        {!isToday && <button className="text-button today-button" type="button" onClick={() => setTaskDate(getLocalTaskDate())}>Hoje</button>}
      </div>
      <div className="progress-summary" role="progressbar" aria-label="Progresso diário" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress.percent} aria-valuetext={`${progress.completed} de ${progress.total} tarefas concluídas`}>
        <div className="progress-copy"><strong>{progress.completed}<span>/{progress.total}</span></strong><span> concluídas</span><b>{progress.percent}%</b></div>
        <div className="progress-track"><span style={{ width: `${progress.percent}%` }} /></div>
      </div>
      <form className="task-create" onSubmit={(event) => void addTask(event)}>
        <label className="sr-only" htmlFor="new-task">Nova tarefa</label>
        <input id="new-task" value={title} maxLength={120} onChange={(event) => setTitle(event.target.value)} placeholder="O que precisa ser feito?" />
        <button type="submit" disabled={busy || title.trim().length === 0}>Adicionar</button>
      </form>
      {error && <p className="form-message error" role="alert">{error}</p>}
      {loading ? <p className="tasks-empty">Carregando tarefas…</p> : (
        <>
          <div className="task-list" aria-label="Tarefas pendentes">
            {pending.map((task) => <article className="task-row" key={task.id}>
              <button className="task-check" type="button" aria-label={`Concluir ${task.title}`} disabled={busy} onClick={() => void run(() => completeTask(client, task.id))} />
              {editingId === task.id ? <form className="task-edit" onSubmit={(event) => { event.preventDefault(); void saveEdit(task.id) }}><input aria-label="Editar nome da tarefa" maxLength={120} value={editingTitle} onChange={(event) => setEditingTitle(event.target.value)} autoFocus /><input aria-label="Editar data da tarefa" type="date" required value={editingDate} onChange={(event) => setEditingDate(event.target.value)} /><button type="submit" disabled={busy}>Salvar</button><button type="button" onClick={() => setEditingId(null)}>Cancelar</button></form> : <><span className="task-title">{task.title}</span><div className="task-actions"><button type="button" aria-label={`Editar ${task.title}`} onClick={() => { setEditingId(task.id); setEditingTitle(task.title); setEditingDate(task.task_date) }}>Editar</button><button type="button" aria-label={`Excluir ${task.title}`} disabled={busy} onClick={() => { if (window.confirm(`Excluir a tarefa “${task.title}”?`)) void remove(task.id) }}>Excluir</button></div></>}
            </article>)}
          </div>
          {completed.length > 0 && <div className="completed-list"><h3>Feitas</h3>{completed.map((task) => <article className="task-row completed-task" key={task.id}>
            <button className="task-check checked" type="button" aria-label={`Reabrir ${task.title}`} disabled={busy} onClick={() => void run(() => reopenTask(client, task.id))}>✓</button>
            {editingId === task.id ? <form className="task-edit" onSubmit={(event) => { event.preventDefault(); void saveEdit(task.id) }}><input aria-label="Editar nome da tarefa" maxLength={120} value={editingTitle} onChange={(event) => setEditingTitle(event.target.value)} autoFocus /><input aria-label="Editar data da tarefa" type="date" required value={editingDate} onChange={(event) => setEditingDate(event.target.value)} /><button type="submit" disabled={busy}>Salvar</button><button type="button" onClick={() => setEditingId(null)}>Cancelar</button></form> : <><span className="task-title">{task.title}</span><span className="completion-credit">{task.completed_by === userId ? 'Você concluiu' : 'Sua pessoa concluiu'}</span><div className="task-actions"><button type="button" aria-label={`Editar ${task.title}`} onClick={() => { setEditingId(task.id); setEditingTitle(task.title); setEditingDate(task.task_date) }}>Editar</button><button type="button" aria-label={`Excluir ${task.title}`} disabled={busy} onClick={() => { if (window.confirm(`Excluir a tarefa “${task.title}”?`)) void remove(task.id) }}>Excluir</button></div></>}
          </article>)}</div>}
          {tasks.length === 0 && <p className="tasks-empty">Dia livre por enquanto. Adicione a primeira tarefa.</p>}
        </>
      )}
    </section>
  )
}
