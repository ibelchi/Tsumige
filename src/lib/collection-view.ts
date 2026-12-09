export type CollectionView = 'list' | 'cards' | 'covers'
let visitView: CollectionView = 'cards'

function validView(value: string | null): value is CollectionView {
  return value === 'list' || value === 'cards' || value === 'covers'
}

export function initialCollectionView(explicit: string | null): CollectionView {
  if (validView(explicit)) return explicit
  try {
    const stored = window.localStorage.getItem('tsumige.collection.view')
    if (validView(stored)) return stored

    // Migra la preferència Detallat/Portades i la subvista antiga Llista/Galeria.
    const oldDisplay = window.localStorage.getItem('tsumige.collection.display-mode')
    const oldView = window.sessionStorage.getItem('tsumige.collection.view')
    const migrated = oldDisplay === 'covers' ? 'covers' : validView(oldView) && oldView !== 'covers' ? oldView : 'cards'
    if (oldDisplay === 'covers' || oldDisplay === 'detailed' || validView(oldView)) {
      window.localStorage.setItem('tsumige.collection.view', migrated)
      return migrated
    }
  } catch { /* En absència de Storage, s’utilitza la preferència de la visita. */ }
  return visitView
}
export function rememberCollectionView(view: CollectionView) {
  visitView = view
  try { window.localStorage.setItem('tsumige.collection.view', view) } catch { /* Preferència de la visita en memòria. */ }
}
