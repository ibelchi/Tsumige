import { FavoriteIndicator } from '@/components/favorite-indicator'
import { useState, type ReactNode } from 'react'
import { platformName } from '@/lib/platform'
import { BrandLogo } from '@/components/brand-logo'
import { GameRating } from '@/components/game-rating'
import type { Exemplar, FitxaJoc, Valoracio } from '@/lib/database.types'

export function CollectionCard({ game, copy, rating = null, onOpen }: { game: FitxaJoc; copy: Exemplar; rating?: Valoracio | null; onOpen: () => void }) {
  return <GameCard game={game} rating={rating} favorite={copy.favorit} onOpen={onOpen}><p className="mt-1 text-sm text-muted-foreground">{copy.format === 'fisic' ? 'Físic' : 'Digital'}</p></GameCard>
}

export function CollectionCover({ game, favorite, onOpen }: { game: FitxaJoc; favorite: boolean; onOpen: () => void }) {
  const image = game.portada_visual_url ?? game.portada_url
  const [failedImage, setFailedImage] = useState<string | null>(null)
  return <button type="button" onClick={onOpen} aria-label={`Obre ${game.nom}${favorite ? ', Joc favorit' : ''}`} className="group relative block min-w-0 overflow-hidden rounded-md border bg-muted text-left shadow-sm transition-[border-color,box-shadow,transform] hover:-translate-y-px hover:border-primary/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transform-none motion-reduce:transition-none">
    <span className="collection-cover-frame relative flex w-full items-center justify-center">
      {image && failedImage !== image
        ? <img src={image} alt="" loading="lazy" onError={() => setFailedImage(image)} className="size-full object-contain" />
        : <span aria-hidden="true" className="line-clamp-6 px-2 text-center text-xs font-medium leading-snug text-muted-foreground [overflow-wrap:anywhere]">{game.nom}</span>}
      {favorite && <FavoriteIndicator className="absolute right-1.5 top-1.5 mt-0 size-8 rounded-full bg-background/90 p-1.5 shadow-sm" />}
    </span>
  </button>
}

export function GameCard({ game, rating = null, onOpen, children, footer, entry = false, favorite = false }: {
  game: FitxaJoc; rating?: Valoracio | null; onOpen: () => void; children?: ReactNode; footer?: ReactNode; entry?: boolean; favorite?: boolean
}) {
  const Heading = entry ? 'h3' : 'h2'
  return <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border bg-card">
    <button type="button" onClick={onOpen} className="grid min-h-48 w-full flex-1 grid-cols-[40%_minmax(0,1fr)] gap-4 p-4 text-left transition-colors hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-ring sm:gap-5 sm:p-5">
      <div className="flex min-w-0 items-center justify-center">
        {(game.portada_visual_url ?? game.portada_url) ? <img src={game.portada_visual_url ?? game.portada_url!} alt="" loading="lazy" className="max-h-52 w-full object-contain" /> : <BrandLogo className="w-12" />}
      </div>
      <div className="flex min-w-0 flex-col justify-center py-1">
        <Heading className="flex items-start gap-2 text-base font-semibold leading-snug tracking-tight">{favorite && <FavoriteIndicator />}<span className="min-w-0 [overflow-wrap:anywhere]">{game.nom}</span></Heading>
        <p className="mt-2 text-sm leading-5 text-muted-foreground [overflow-wrap:anywhere]">{platformName(game.plataforma)}</p>
        {children}
        {rating && <div className="mt-5"><GameRating rating={rating} className="text-4xl leading-none" /></div>}
        {entry && <span className="mt-3 text-xs underline">Entrada de log</span>}
      </div>
    </button>
    {(footer || entry) && <div className="flex min-h-15 items-center border-t px-4 py-2 sm:px-5">{footer}</div>}
  </article>
}


export function CollectionListRow({game,copy,rating,onOpen}: {game: FitxaJoc; copy: Exemplar; rating: Valoracio | null; onOpen: () => void}) {
  const image = game.portada_visual_url ?? game.portada_url
  const [failedImage, setFailedImage] = useState<string | null>(null)
  return <article><button type="button" onClick={onOpen} className="grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 text-left hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
    <span className="flex h-14 w-10 items-center justify-center">{image && failedImage !== image ? <img src={image} alt="" loading="lazy" onError={() => setFailedImage(image)} className="h-full w-full object-contain" /> : <BrandLogo className="w-6" />}</span>
    <div className="min-w-0"><h2 className="flex items-start gap-2 text-sm font-medium">{copy.favorit && <FavoriteIndicator />}<span className="min-w-0 [overflow-wrap:anywhere]">{game.nom}</span></h2><p className="mt-1 text-xs leading-5 text-muted-foreground [overflow-wrap:anywhere]">{platformName(game.plataforma)} · {copy.format === 'fisic' ? 'Físic' : 'Digital'}{copy.regio ? ` · ${copy.regio}` : ''}{copy.no_localitzat ? ' · No localitzat' : ''}{copy.reproduccio ? ' · Reproducció' : ''}</p></div>
    {rating && <GameRating rating={rating} className="text-2xl" />}
  </button></article>
}
