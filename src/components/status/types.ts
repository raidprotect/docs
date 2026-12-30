export type ClusterState = 'operational' | 'degraded' | 'down'
export type ShardState = 'ready' | 'starting' | 'reconnecting' | 'down'

export type ShardInfo = {
    id: number
    state: ShardState
    guilds: number
}

export type ClusterInfo = {
    id: number | 'unassigned'
    state: ClusterState
    /** Absent tant que la gateway ne l'envoie pas. */
    members?: number
    /** Dernier démarrage (ISO 8601). Absent tant que la gateway ne l'envoie pas. */
    startedAt?: string
    shards: ShardInfo[]
}

export type FleetStatus = {
    product: string
    collectedAt: string
    stale: boolean
    ageSeconds?: number
    complete: boolean
    totals: {shards: number; shardsReady: number; guilds: number; members: number}
    clusters: ClusterInfo[]
}

export type GlobalState = 'operational' | 'restart' | 'disruption' | 'outage' | 'unknown'

/** État affiché : l'API ne nomme pas le redémarrage, on le déduit des shards qui démarrent. */
export type ClusterView = ClusterState | 'restarting'

export function clusterView({id, state, shards}: ClusterInfo): ClusterView {
    const starting = shards.some((s) => s.state === 'starting')
    return id !== 'unassigned' && starting && shards.every((s) => s.state === 'ready' || s.state === 'starting') ? 'restarting' : state
}

/** Déduit le bandeau global des états de clusters. */
export function deriveGlobalState(clusters: ClusterInfo[]): GlobalState {
    if (clusters.length === 0) return 'unknown'
    const views = clusters.filter((c) => c.id !== 'unassigned').map(clusterView)
    // Pendant un redémarrage, des shards attendent brièvement leur cluster : ce n'est pas une panne.
    if (views.includes('restarting') && views.every((v) => v === 'operational' || v === 'restarting')) return 'restart'
    if (clusters.every((c) => c.state === 'down')) return 'outage'
    if (clusters.some((c) => c.state !== 'operational')) return 'disruption'
    return 'operational'
}

/** Lit l'en-tête Retry-After (secondes) ; null si absent ou illisible. */
export function parseRetryAfter(value: string | null): number | null {
    if (!value) return null
    const seconds = Number(value)
    if (!Number.isFinite(seconds) || seconds < 0) return null
    return Math.ceil(seconds)
}
