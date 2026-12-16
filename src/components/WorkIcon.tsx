const paths = {
  research: 'M8 16H5l-3 3V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v2M6 7h8M6 11h3M20 15a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0Zm-1.3 3.2L22 22',
  book: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M8 15l3 3 5-5',
  layers: 'M9 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M3 8h18M11 11l4 11 2-5 5-2Z',
  code: 'M3 3h7v7H3zM3 14h7v7H3zM14 14h7v7h-7zM17.5 2l4.5 4.5-4.5 4.5L13 6.5z',
  rocket: 'M12 2c3 2 6 3 9 3v6c0 5-4 9-9 11-5-2-9-6-9-11V5c3 0 6-1 9-3Zm-4 10 3 3 5-6',
  team: 'M14 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM2 21a8 7 0 0 1 16 0M17 4a4 4 0 0 1 0 8m1 3q4 1 4 6',
}

export function WorkIcon({ name }: { name: keyof typeof paths }) {
  return <span className="work-icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  </span>
}
