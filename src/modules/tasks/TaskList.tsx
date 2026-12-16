import { Icon } from '../shared'
import type { Task } from './service'

type ListProps = {
  tasks: Task[]
  busy: boolean
  userId: string
  names?: Record<string, string>
  toggle: (task: Task) => void
  options: (task: Task) => void
}

function TaskItem({ task, busy, toggle, options, names, userId }: Omit<ListProps, 'tasks'> & { task: Task }) {
  const done = Boolean(task.completed_at)
  const author = task.completed_by
  const mine = author === userId
  const name = author && (names?.[author] || (mine ? 'Você' : 'Par'))
  return <li className={done ? 'finished' : ''}>
    <button className="icon-button toggle" data-task={task.id} role="checkbox" aria-checked={done}
      aria-label={`${done ? 'Reabrir' : 'Concluir'} ${task.title}`}
      disabled={busy} onClick={() => toggle(task)}>
      <span><Icon name="check" size={17} /></span>
    </button>
    <span className="task-title">{task.title}</span>
    <button className={done && name ? 'credit' : 'icon-button'} disabled={busy}
      aria-label={`Ações de ${task.title}${done && name ? ', concluída por ' + name : ''}`}
      aria-haspopup="dialog" onClick={() => options(task)}>
      {done && name ? <span className={mine ? 'badge me' : 'badge partner'} title={name}>{name}</span> : <Icon name="more" />}
    </button>
  </li>
}

export function TaskList({ tasks, ...props }: ListProps) {
  const pending: Task[] = []
  const done: Task[] = []
  for (const task of tasks) {
    if (task.completed_at) done.push(task)
    else pending.push(task)
  }
  return <>
    <section className="group" aria-label="A fazer">
      <h2>A fazer</h2>
      {pending.length ? <ul>{pending.map(task => <TaskItem key={task.id} task={task} {...props} />)}</ul>
        : <p>{done.length ? 'Tudo feito!' : 'Nenhuma tarefa para este dia.'}</p>}
    </section>
    {done.length > 0 && <section className="group" aria-label="Feitas">
      <h2>Feitas</h2>
      <ul>{done.map(task => <TaskItem key={task.id} task={task} {...props} />)}</ul>
    </section>}
  </>
}
