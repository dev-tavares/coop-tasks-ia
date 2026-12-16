import './mascot.css'

type Progress = { completed: number; total: number; percent: number }

export function mascotPose({ total, completed, percent }: Progress) {
  if (!total) return 'rest'
  if (!completed) return 'sleep'
  if (completed === total) return 'hug'
  if (percent <= 25) return 'wake'
  return percent <= 50 ? 'together' : 'cheer'
}

type Pose = ReturnType<typeof mascotPose>

function Bird({ peach, pose }: { peach?: boolean; pose: Pose }) {
  const hug = pose === 'hug'
  const eye = pose === 'sleep' ? 'M0 0q3 4 6 0' : 'M0 0q3-5 6 0'
  const open = pose === 'rest' || pose === 'wake'
  return <g transform={peach ? 'translate(160 3) scale(-1 1)' : undefined}>
    <g className={peach ? 'bird rosy' : 'bird'}>
      <g transform={hug ? 'translate(3 0) rotate(6 55 51)' : undefined}>
        <path className="plumage" d="M32 51C31 37 43 20 59 20C75 20 84 33 84 48C84 64 72 73 57 73C42 73 31 63 32 51Z" />
        <g strokeWidth="1.7">
          {open ? <>
            <circle cx="55" cy="39" r="1.55" fill="currentColor" stroke="none" />
            {pose === 'wake' ? <path d="M67 39q3-5 6 0" /> : <circle cx="70" cy="39" r="1.55" fill="currentColor" stroke="none" />}
          </> : <><path d={eye} transform="translate(52 39)" /><path d={eye} transform="translate(67 39)" /></>}
        </g>
        <g stroke="none">
          <ellipse cx="51" cy="44" rx="3.6" ry="2.1" fill="var(--accent)" opacity=".46"/>
          <ellipse cx="74" cy="44" rx="3.6" ry="2.1" fill="var(--accent)" opacity=".46"/>
          <path fill="#efb658" d="M60 42q3-2 6 0l-2 3q-1 2-2 0Z"/>
        </g>
        <path className="plumage wing" d={pose === 'cheer'
          ? 'M33 45C23 33 17 39 21 45C13 47 22 61 39 55'
          : 'M33 45Q23 50 29 54C23 60 42 66 45 51'} />
        {hug && peach && <path className="plumage" d="M66 59Q79 48 92 54Q93 57 88 60Q75 68 66 59Z"/>}
      </g>
      <path d="M49 74l.6-2m3.5 2-.4-2m8.3 2 .5-2m3.5 2-.5-2" stroke="#bd9d66" strokeWidth="3"/>
    </g>
  </g>
}

export function CoupleMascot(progress: Progress) {
  const pose = mascotPose(progress)
  return <svg className={'mascot ' + pose} viewBox="0 0 160 84" aria-hidden="true"
    fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="#785b39" strokeWidth="3.4" d="M17 65Q80 86 143 65" />
    <g fill="#879c6d">
      {[false,true].map(right => <g key={String(right)} transform={right ? 'translate(160 0) scale(-1 1)' : undefined}>
        <path d="M18 66Q-1 63 3 55Q13 53 18 66M18 67Q15 78 7 76Q5 68 18 67M21 64Q12 51 17 49Q25 50 21 64"/>
      </g>)}
    </g>
    <Bird pose={pose}/><Bird pose={pose} peach/>
    {pose === 'sleep' ? <path d="M74 15h6l-6 6h6m3-17h8l-8 8h8" stroke="#71815a" strokeWidth="2"/> :
      <path className="heart" fill="var(--accent)" d="M84 19C82 18 70 7 77 3Q81 1 84 6Q89 0 92 5Q95 10 84 19Z"/>}
    {(pose === 'cheer' || pose === 'hug') && <path className="sparkles" d="M20 30v9m-4-5h8m113-9v10m-5-5h10M40 11l3 5m80-7-4 5" stroke="#d39450" strokeWidth="2.5" />}
  </svg>
}
