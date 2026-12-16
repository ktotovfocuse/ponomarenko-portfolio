import type { Filter } from '../content'

type Miniature = Filter | 'all' | 'telegram' | 'mail' | 'resume' | 'laurel'
  | 'research' | 'book' | 'layers' | 'code' | 'delivery' | 'team' | 'meeting' | 'desk'
  | 'airplane' | 'hh' | 'figma' | 'envelope' | 'parcel'
  | 'milk' | 'shampoo' | 'bandages' | 'drill'

export function ArtIcon({ name, className = 'art-icon' }: { name: Miniature; className?: string }) {
  return <img data-art={name} className={className} src={`${import.meta.env.BASE_URL}art/miniatures/${name}.webp`}
    alt="" width="32" height="32" decoding="async" />
}
