import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FavoriteIndicator({ className }: { className?: string }) {
  return <span role="img" aria-label="Joc favorit" className={cn('mt-[0.1em] inline-flex size-5 shrink-0 text-[#996515]', className)}><Star aria-hidden="true" className="size-full fill-current" strokeWidth={1.5} /></span>
}
