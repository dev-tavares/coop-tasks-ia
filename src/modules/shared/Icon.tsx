const paths = {
  check: 'm5 12 5 5L19 7',
  close: 'M6 6l12 12M6 18 18 6',
  plus: 'M12 4v16M4 12h16',
  back: 'm15 6-6 6 6 6',
  next: 'm9 6 6 6-6 6',
  calendar: 'M8 3v4m8-4v4M3 10h18M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3Z',
  profile: 'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21a8 7 0 0 1 16 0',
  space: 'M3 10l9-7 9 7v9q0 2-2 2H5q-2 0-2-2ZM10 21v-7h4v7',
  edit: 'm4 16 13-13 4 4L8 20l-5 1ZM14 6l4 4',
  trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  exit: 'M10 4H4v16h6M9 12h12m-5-5 5 5-5 5',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
}

export function Icon({ name, size = 22 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={name === 'more' ? 3.5 : 1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>
}

export function Brand() {
  return <span className="brand"><img src="/favicon.svg" alt="" width="32" height="32" /><b>coop</b> tasks</span>
}
