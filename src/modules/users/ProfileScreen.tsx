import { useEffect, useState, type FormEvent } from 'react'
import { useAuth } from '../authentication'
import { getSupabaseClient } from '../shared'
import { getInitials, getMyProfile, saveMyProfile, type UserProfile } from './service'

export function ProfileScreen() {
  const { user } = useAuth()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    let active = true
    try {
      if (!user) throw new Error('Entre na sua conta para acessar o perfil.')
      getMyProfile(getSupabaseClient(), user.id).then((result) => {
        if (!active) return
        setProfile(result)
        setName(result?.display_name ?? '')
      }).catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : 'Não foi possível carregar o perfil.')
      }).finally(() => { if (active) setLoading(false) })
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Supabase não configurado.')
      setLoading(false)
    }
    return () => { active = false }
  }, [user])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSaved(false)
    try {
      if (!user) throw new Error('Entre na sua conta para editar o perfil.')
      const result = await saveMyProfile(getSupabaseClient(), user.id, { display_name: name })
      setProfile(result)
      setName(result.display_name)
      setSaved(true)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível salvar o perfil.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <section className="profile-card">Carregando perfil…</section>

  return (
    <section className="profile-card" aria-labelledby="profile-title">
      <div className="profile-heading">
        <div className="avatar" aria-label={profile ? `Iniciais ${getInitials(profile.display_name)}` : 'Novo perfil'}>
          {profile ? getInitials(profile.display_name) : '✳'}
        </div>
        <div>
          <h2 id="profile-title">Seu perfil</h2>
          <p>Como você aparece no espaço compartilhado.</p>
        </div>
      </div>
      <form onSubmit={submit}>
        <label htmlFor="display-name">Nome de exibição</label>
        <input id="display-name" autoComplete="name" maxLength={40} value={name} onChange={(event) => setName(event.target.value)} required />
        {error && <p className="form-message error" role="alert">{error}</p>}
        {saved && <p className="form-message success" role="status">Perfil salvo.</p>}
        <button className="primary-button" type="submit" disabled={saving}>{saving ? 'Salvando…' : 'Salvar perfil'}</button>
      </form>
    </section>
  )
}
