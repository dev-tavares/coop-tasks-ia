import { useState } from 'react'
import { useAuth } from './modules/authentication'
import { ProfileScreen, getInitials } from './modules/users'
import { HouseholdScreen } from './modules/household'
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

export function Settings({ hasSpace, close }: { hasSpace: boolean; close: () => void }) {
  const { user, signOut } = useAuth()
  const [pane, setPane] = useState<keyof typeof titles>('home')
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)
  return <BottomSheet title={titles[pane]} close={close} busy={busy}>
    {pane === 'home' ? <>
      <p>{user?.email}</p>
      <button className="option" onClick={() => setPane('profile')}><Icon name="profile" />Meu perfil<Icon name="next" /></button>
      {hasSpace && <button className="option" onClick={() => setPane('space')}><Icon name="space" />Nosso espaço<Icon name="next" /></button>}
      <button className="option danger" disabled={busy} onClick={async () => {
        setBusy(true)
        try { await signOut() } catch { setError(true); setBusy(false) }
      }}><Icon name="exit" />Sair da conta</button>
      {error && <p role="alert" className="error">Não foi possível sair. Tente novamente.</p>}
    </> : <>
      {pane === 'profile' ? <ProfileScreen /> : <HouseholdScreen />}
      <button className="cancel" onClick={() => setPane('home')}>Voltar</button>
    </>}
  </BottomSheet>
}
