import {translate} from '@docusaurus/Translate'
import type {ClusterView} from './types'

export function clusterStateLabel(state: ClusterView): string {
    switch (state) {
        case 'operational':
            return translate({id: 'status.state.operational', message: 'En ligne', description: 'Status page: cluster state operational'})
        case 'restarting':
            return translate({id: 'status.state.restarting', message: 'Redémarre', description: 'Status page: cluster state, the cluster is restarting'})
        case 'degraded':
            return translate({id: 'status.state.degraded', message: 'Perturbé', description: 'Status page: cluster state degraded'})
        default:
            return translate({id: 'status.state.down', message: 'Hors ligne', description: 'Status page: cluster state down'})
    }
}

export function clusterName(id: number | 'unassigned'): string {
    if (id === 'unassigned') {
        return translate({id: 'status.cluster.unassigned', message: 'En attente', description: 'Status page: group of shards that no cluster runs yet'})
    }
    return translate({id: 'status.cluster.label', message: 'Cluster {id}', description: 'Status page: cluster name'}, {id})
}
