type HeadingProps = {
  text: string
  accentStart?: number
  accentCount?: number
}

export function HeadingText({ text, accentStart = 0, accentCount = 1 }: HeadingProps) {
  const words = text.split(' ')
  const before = words.slice(0, accentStart).join(' ')
  const accent = words.slice(accentStart, accentStart + accentCount).join(' ')
  const after = words.slice(accentStart + accentCount).join(' ')
  return <span>{before && before + ' '}<span className="heading-accent">{accent}</span>{after && ' ' + after}</span>
}
