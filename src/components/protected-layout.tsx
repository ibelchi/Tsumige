import { useQuery, useQueryClient } from '@tanstack/react-query'
import { repairPlaying } from '@/lib/playing-sync'
import { Navigate, Outlet } from 'react-router-dom'
import { AppShell } from '@/components/app-shell'
import { useAuth } from '@/lib/auth'
import { useAccess } from '@/lib/access'

export function ProtectedLayout() {
  const { session } = useAuth()
  const { loading, error, canEdit } = useAccess()
  const client = useQueryClient()
  const owner = session?.user.id
  const repair = useQuery({
    queryKey: ['playing-repair', owner, new Date().getFullYear()],
    enabled: Boolean(owner && canEdit),
    queryFn: () => repairPlaying(owner!, () => client.invalidateQueries({
      predicate: query => query.queryKey[0] !== 'playing-repair',
    })),
    retry: 1,
  })
  if (session && loading) return <p role="status" className="p-6">Comprovant permisos…</p>
  if (session && error) return <p role="alert" className="p-6">{error.message}</p>
  return session ? <AppShell>{repair.error && <p role="alert">{repair.error.message} <button type="button" onClick={() => void repair.refetch()}>Torna-ho a provar</button></p>}<Outlet /></AppShell> : <Navigate to="/auth" replace />
}
