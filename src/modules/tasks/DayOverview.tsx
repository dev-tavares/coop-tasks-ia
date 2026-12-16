import { CoupleMascot, Icon } from '../shared'
import { getLocalTaskDate, type TaskProgress } from './service'

type DateProps = { value: string; change: (date: string) => void; disabled: boolean }

export function DateNavigator({ value, change, disabled }: DateProps) {
  const day = new Date(value + 'T12:00:00')
  const today = getLocalTaskDate()
  const label = day.toLocaleDateString('pt-BR', {
    day: 'numeric', month: 'long',
    year: value.slice(0,4) === today.slice(0,4) ? undefined : 'numeric',
  })

  function shift(offset: number) {
    const next = new Date(day)
    next.setDate(day.getDate() + offset)
    change(getLocalTaskDate(next))
  }

  return <nav className="date-nav" aria-label="Data das tarefas">
    <button className="icon-button" disabled={disabled} aria-label="Dia anterior" onClick={() => shift(-1)}>
      <Icon name="back" />
    </button>
    <label className="date-picker">
      <span>{today === value && 'Hoje, '}{label}</span>
      <input type="date" aria-label="Escolher data" value={value} disabled={disabled}
        onChange={e => { if (e.target.value) change(e.target.value) }} />
    </label>
    <button className="icon-button" disabled={disabled} aria-label="Próximo dia" onClick={() => shift(1)}>
      <Icon name="next" />
    </button>
  </nav>
}

export function DayHeading({ progress }: { progress: TaskProgress }) {
  return <div className="day-heading">
    <h1>Nosso dia</h1>
    <CoupleMascot {...progress} />
  </div>
}

export function DailyProgress({ completed, total, percent }: TaskProgress) {
  const label = `${completed} de ${total} concluídas`
  return <div className="progress">
    <span aria-live="polite">{label}</span>
    <div role="progressbar" aria-label="Progresso diário" aria-valuenow={percent} aria-valuetext={label}>
      <div style={{ width: percent + '%' }} />
    </div>
  </div>
}
