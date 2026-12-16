import { useState } from 'react'
import { useAuth } from './modules/authentication'
import { ProfileScreen, getInitials } from './modules/users'
import { HouseholdScreen, type Household } from './modules/household'
import { BottomSheet, Brand, Icon } from './modules/shared'

type HeaderProps = { mine: string; partner?: string; open: () => void }

export function AppHeader({ mine, partner, open }: HeaderProps) {
  return <header className="topbar">
    <a href="/" aria-label="Coop Tasks início"><Brand /></a>
    <button className="avatars" onClick={open} aria-haspopup="dialog"
      aria-label={['Configurações', mine, partner].filter(Boolean).join(', ')}>
      <span className="me">{mine ? getInitials(mine) : <Icon name="profile" size={18} />}</span>
      <span className="partner">{partner ? getInitials(partner) : <Icon name="profile" size={18} />}</span>
    </button>
  </header>
}

const titles = { home: 'Configurações', profile: 'Meu perfil', space: 'Nosso espaço' }

type SettingsProps = {
  space?: Household | null
  refresh: () => Promise<void>
  onNameSaved: (name: string) => void
  close: () => void
}

export function Settings({ space, refresh, onNameSaved, close }: SettingsProps) {
  const { user, signOut } = useAuth()
  const [pane, setPane] = useState<keyof typeof titles>('home')
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)
  return <BottomSheet title={titles[pane]} close={close} busy={busy}>
    {pane === 'home' ? <>
      <p>{user?.email}</p>
      <button className="option" onClick={() => setPane('profile')}><Icon name="profile" />Meu perfil<Icon name="next" /></button>
      {space && <button className="option" onClick={() => { setPane('space'); void refresh() }}><Icon name="space" />Nosso espaço<Icon name="next" /></button>}
      <button className="option danger" disabled={busy} onClick={async () => {
        setBusy(true)
        try { await signOut() } catch { setError(true); setBusy(false) }
      }}><Icon name="exit" />Sair da conta</button>
      {error && <p role="alert" className="error">Não foi possível sair. Tente novamente.</p>}
    </> : <>
      {pane === 'profile' ? <ProfileScreen onSaved={onNameSaved} /> : <HouseholdScreen household={space ?? null} refresh={refresh} />}
      <button className="cancel" onClick={() => setPane('home')}>Voltar</button>
    </>}
  </BottomSheet>
}
