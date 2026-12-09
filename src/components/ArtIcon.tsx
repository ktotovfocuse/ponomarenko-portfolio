import type { Filter } from '../content'

export function ArtIcon({ name }: { name: Filter | 'telegram' | 'mail' | 'resume' | 'projects' | 'processes' | 'about' }) {
  return <img className="art-icon" src={`${import.meta.env.BASE_URL}art/${name}-mini.webp`}
    alt="" width="32" height="32" decoding="async" />
}
