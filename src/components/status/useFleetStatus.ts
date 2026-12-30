import {useCallback, useEffect, useRef, useState} from 'react'
import {deriveGlobalState, parseRetryAfter, type FleetStatus} from './types'

const REFRESH_MS = 30_000
// Pendant un redémarrage, au rythme du cache de l'API.
const RESTART_REFRESH_MS = 15_000
// Fenêtre de limitation du kit : Retry-After n'est pas exposé par le CORS, d'où ce repli.
const DEFAULT_RETRY_MS = 60_000
// Un échec isolé peut venir d'un déploiement : on en attend un second avant de l'annoncer.
const CONFIRM_MS = 4_000

/** Notre site répond-il ? Sinon, c'est la connexion du visiteur qui est coupée. */
async function siteReachable(signal: AbortSignal): Promise<boolean> {
    try {
        return (await fetch('/img/rp-mark.svg', {method: 'HEAD', cache: 'no-store', signal})).ok
    } catch {
        return false
    }
}

export type FleetState = {
    /** Dernière réponse valide, conservée si un rafraîchissement échoue. */
    data: FleetStatus | null
    /** `unreachable` : l'API ne répond plus. `unavailable` : URL absente, limite atteinte ou visiteur hors ligne. */
    problem: 'unreachable' | 'unavailable' | null
    loading: boolean
    /** Horodatage (ms) du dernier succès, null tant qu'aucune réponse valide n'est arrivée. */
    lastOkAt: number | null
}

/**
 * Interroge GET {apiUrl}/public/status toutes les 30 s, ou 15 s pendant un redémarrage.
 * Pause quand l'onglet est caché, appel immédiat au retour. Une seule requête
 * à la fois ; sur 429 le prochain appel attend Retry-After.
 */
export function useFleetStatus(apiUrl: string): FleetState & {refreshSeconds: number} {
    const [state, setState] = useState<FleetState>({
        data: null,
        problem: apiUrl ? null : 'unavailable',
        loading: Boolean(apiUrl),
        lastOkAt: null,
    })
    const refresh = state.data && deriveGlobalState(state.data.clusters) === 'restart' ? RESTART_REFRESH_MS : REFRESH_MS
    const inflight = useRef<AbortController | null>(null)
    const retryUntil = useRef(0)
    const failures = useRef(0)
    const confirm = useRef<ReturnType<typeof setTimeout>>(undefined)

    const load = useCallback(async () => {
        if (!apiUrl || inflight.current || Date.now() < retryUntil.current) return
        const controller = new AbortController()
        inflight.current = controller
        try {
            const response = await fetch(`${apiUrl}/public/status`, {
                signal: controller.signal,
                headers: {Accept: 'application/json'},
            })
            if (response.status === 429) {
                const seconds = parseRetryAfter(response.headers.get('Retry-After'))
                retryUntil.current = Date.now() + (seconds === null ? DEFAULT_RETRY_MS : seconds * 1000)
                setState((s) => ({...s, loading: false, problem: s.data ? s.problem : 'unavailable'}))
            } else if (!response.ok) {
                throw new Error(`status ${response.status}`)
            } else {
                const data = (await response.json()) as FleetStatus
                if (!Array.isArray(data.clusters) || !data.totals) throw new Error('bad payload')
                failures.current = 0
                setState({data, problem: null, loading: false, lastOkAt: Date.now()})
            }
        } catch (error) {
            if (controller.signal.aborted) return
            if (++failures.current === 1) {
                confirm.current = setTimeout(() => void load(), CONFIRM_MS)
                return
            }
            const online = await siteReachable(controller.signal)
            if (controller.signal.aborted) return
            setState((s) => (online ? {...s, data: null, loading: false, problem: 'unreachable'} : {...s, loading: false, problem: 'unavailable'}))
        } finally {
            if (inflight.current === controller) inflight.current = null
        }
    }, [apiUrl])

    useEffect(() => {
        if (!apiUrl) return undefined
        const timer = setInterval(() => !document.hidden && void load(), refresh)
        return () => clearInterval(timer)
    }, [apiUrl, load, refresh])

    useEffect(() => {
        if (!apiUrl) return undefined
        const onVisibility = () => {
            if (!document.hidden) void load()
        }
        onVisibility()
        document.addEventListener('visibilitychange', onVisibility)
        return () => {
            document.removeEventListener('visibilitychange', onVisibility)
            clearTimeout(confirm.current)
            inflight.current?.abort()
            inflight.current = null
        }
    }, [apiUrl, load])

    return {...state, refreshSeconds: refresh / 1000}
}
