import type { SupabaseClient } from '@supabase/supabase-js'

export type Task = {
  id: string
  household_id: string
  title: string
  task_date: string
  created_by: string
  created_at: string
  completed_by: string | null
  completed_at: string | null
}

export type TaskProgress = { completed: number; total: number; percent: number }
export type NewTask = { householdId: string; userId: string; title: string; taskDate: string }
export type TaskChanges = { title?: string; taskDate?: string }

const TASK_COLUMNS = 'id, household_id, title, task_date, created_by, created_at, completed_by, completed_at'

export function isTaskDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [year, month, day] = value.split('-').map(Number)
  const parsed = new Date(Date.UTC(year, month - 1, day))
  return parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day
}

export function getLocalTaskDate(date = new Date()): string {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function normalizeTaskTitle(title: string): string {
  const normalized = title.trim()
  if (normalized.length < 1 || normalized.length > 120) throw new Error('Use um título entre 1 e 120 caracteres.')
  return normalized
}

export function calculateTaskProgress(tasks: Pick<Task, 'completed_at'>[]): TaskProgress {
  const completed = tasks.filter((task) => task.completed_at !== null).length
  const total = tasks.length
  return { completed, total, percent: total === 0 ? 0 : Math.round((completed / total) * 100) }
}

function assertTaskDate(taskDate: string) {
  if (!isTaskDate(taskDate)) throw new Error('Informe uma data válida para a tarefa.')
}

export async function listTasks(client: SupabaseClient, householdId: string, taskDate: string): Promise<Task[]> {
  assertTaskDate(taskDate)
  const { data, error } = await client.from('tasks').select(TASK_COLUMNS)
    .eq('household_id', householdId).eq('task_date', taskDate).order('created_at').order('id')
  if (error) throw new Error('Não foi possível carregar as tarefas. Tente novamente.')
  return (data ?? []) as Task[]
}

export async function createTask(client: SupabaseClient, input: NewTask): Promise<Task> {
  const title = normalizeTaskTitle(input.title)
  assertTaskDate(input.taskDate)
  const { data, error } = await client.from('tasks').insert({
    household_id: input.householdId,
    created_by: input.userId,
    title,
    task_date: input.taskDate,
  }).select(TASK_COLUMNS).single()
  if (error || !data) throw new Error('Não foi possível criar a tarefa. Confira seu acesso ao espaço.')
  return data as Task
}

export async function updateTask(client: SupabaseClient, householdId: string, taskId: string, changes: TaskChanges): Promise<Task> {
  const values: { title?: string; task_date?: string } = {}
  if (changes.title !== undefined) values.title = normalizeTaskTitle(changes.title)
  if (changes.taskDate !== undefined) {
    assertTaskDate(changes.taskDate)
    values.task_date = changes.taskDate
  }
  if (Object.keys(values).length === 0) throw new Error('Nenhuma alteração informada.')

  const { data, error } = await client.from('tasks').update(values)
    .eq('household_id', householdId).eq('id', taskId).select(TASK_COLUMNS).single()
  if (error || !data) throw new Error('Não foi possível atualizar a tarefa. Ela pode não existir ou você não tem acesso.')
  return data as Task
}

export async function deleteTask(client: SupabaseClient, householdId: string, taskId: string): Promise<void> {
  const { data, error } = await client.from('tasks').delete()
    .eq('household_id', householdId).eq('id', taskId).select('id').maybeSingle()
  if (error || !data) throw new Error('Não foi possível excluir a tarefa. Ela pode não existir ou você não tem acesso.')
}

async function transitionTask(client: SupabaseClient, rpc: 'complete_task' | 'reopen_task', taskId: string): Promise<Task> {
  const { data, error } = await client.rpc(rpc, { p_task_id: taskId })
  if (error || !data) throw new Error('Não foi possível atualizar o estado da tarefa. Confira seu acesso ao espaço.')
  return data as Task
}

export function completeTask(client: SupabaseClient, taskId: string): Promise<Task> {
  return transitionTask(client, 'complete_task', taskId)
}

export function reopenTask(client: SupabaseClient, taskId: string): Promise<Task> {
  return transitionTask(client, 'reopen_task', taskId)
}
