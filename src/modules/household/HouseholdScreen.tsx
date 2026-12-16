import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../authentication'
import { getSupabaseClient } from '../shared'
import { acceptHouseholdInvite, createHousehold, createHouseholdInvite, getMyHousehold, type Household } from './service'

type Props = { onHouseholdChange?: (household: Household | null) => void }

export function HouseholdScreen({ onHouseholdChange }: Props) {
  const { user } = useAuth()
  const [household, setHousehold] = useState<Household | null>(null)
  const [pendingInvite, setPendingInvite] = useState(() => new URLSearchParams(window.location.search).get('invite') ?? '')
  const [inviteUrl, setInviteUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const refresh = useCallback(async () => {
    if (!user) return
    const result = await getMyHousehold(getSupabaseClient(), user.id)
    setHousehold(result)
    onHouseholdChange?.(result)
  }, [user, onHouseholdChange])

  useEffect(() => {
    let active = true
    if (!user) return
    getMyHousehold(getSupabaseClient(), user.id)
      .then((result) => { if (active) { setHousehold(result); onHouseholdChange?.(result) } })
      .catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : 'Não foi possível carregar o espaço.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [user, onHouseholdChange])

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setError('')
    setNotice('')
    try { await action() }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Não foi possível concluir a ação.') }
    finally { setBusy(false) }
  }

  async function onCreateHousehold() {
    await run(async () => {
      await createHousehold(getSupabaseClient())
      await refresh()
      setNotice('Espaço criado. Agora você pode convidar sua pessoa.')
    })
  }

  async function onCreateInvite() {
    if (!household) return
    await run(async () => {
      const invite = await createHouseholdInvite(getSupabaseClient(), household.id)
      const url = new URL('/', window.location.origin)
      url.searchParams.set('invite', invite.invite_token)
      setInviteUrl(url.toString())
      setNotice(`Convite válido até ${new Date(invite.expires_at).toLocaleDateString('pt-BR')}.`)
    })
  }

  async function onAcceptInvite() {
    await run(async () => {
      await acceptHouseholdInvite(getSupabaseClient(), pendingInvite.trim())
      setPendingInvite('')
      setInviteUrl('')
      window.history.replaceState({}, '', window.location.origin + '/')
      await refresh()
      setNotice('Convite aceito. Seu espaço agora está compartilhado.')
    })
  }

  async function onCopyInvite() {
    if (!inviteUrl) return
    await run(async () => {
      await navigator.clipboard.writeText(inviteUrl)
      setNotice('Link copiado. Envie para sua pessoa.')
    })
  }

  if (loading) return <section className="profile-card">Carregando espaço…</section>

  return (
    <section className="profile-card household-card" aria-labelledby="household-title">
      <div className="profile-heading">
        <div className="avatar" aria-hidden="true">⌂</div>
        <div>
          <h2 id="household-title">Nosso espaço</h2>
          <p>Compartilhe as tarefas com uma pessoa.</p>
        </div>
      </div>

      {household ? (
        <>
          <div className="household-members"><strong>{household.members.length} de 2</strong><span>pessoas neste espaço</span></div>
          {household.members.length < 2 ? (
            <button className="primary-button" type="button" onClick={() => void onCreateInvite()} disabled={busy}>
              {busy ? 'Aguarde…' : 'Criar convite'}
            </button>
          ) : <p className="form-message success">Seu espaço já está completo.</p>}
          {inviteUrl && <div className="invite-share"><label htmlFor="invite-link">Link de convite</label><input id="invite-link" readOnly value={inviteUrl} onFocus={(event) => event.currentTarget.select()} /><button className="text-button" type="button" onClick={() => void onCopyInvite()} disabled={busy}>Copiar link</button></div>}
        </>
      ) : (
        <>
          {pendingInvite ? (
            <div className="invite-accept"><p>Você recebeu um convite para compartilhar um espaço.</p><button className="primary-button" type="button" onClick={() => void onAcceptInvite()} disabled={busy}>{busy ? 'Aguarde…' : 'Aceitar convite'}</button></div>
          ) : (
            <><p className="household-copy">Crie um espaço ou aceite um convite para compartilhar tarefas.</p><button className="primary-button" type="button" onClick={() => void onCreateHousehold()} disabled={busy}>{busy ? 'Aguarde…' : 'Criar meu espaço'}</button><label htmlFor="invite-token">Já recebeu um convite?</label><input id="invite-token" value={pendingInvite} onChange={(event) => setPendingInvite(event.target.value)} placeholder="Cole o link de convite" /><button className="text-button accept-link-button" type="button" disabled={busy || !pendingInvite} onClick={() => void onAcceptInvite()}>Aceitar convite</button></>
          )}
        </>
      )}
      {error && <p className="form-message error" role="alert">{error}</p>}
      {notice && <p className="form-message success" role="status">{notice}</p>}
    </section>
  )
}
