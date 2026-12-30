import React, {type ReactNode} from 'react'
import clsx from 'clsx'
import {translate} from '@docusaurus/Translate'
import {usePluralForm} from '@docusaurus/theme-common'
import {clusterName, clusterStateLabel} from './labels'
import {clusterView, type ClusterInfo} from './types'
import styles from '@site/src/pages/status.module.css'

/** Durée dans la plus grande unité utile : « 12 jours », « 5 heures », « 3 minutes ». */
function uptime(startedAt: string, locale: string): string | null {
    const minutes = Math.floor((Date.now() - Date.parse(startedAt)) / 60_000)
    if (!(minutes >= 0)) return null
    const [value, unit] = minutes >= 2880 ? [minutes / 1440, 'day'] : minutes >= 60 ? [minutes / 60, 'hour'] : [Math.max(minutes, 1), 'minute']
    return new Intl.NumberFormat(locale, {style: 'unit', unit, unitDisplay: 'long'}).format(Math.floor(value))
}

const MARKS = {operational: '', restarting: '', degraded: '!', down: '×'}

export default function ClusterGrid({clusters, locale, hitShard}: {clusters: ClusterInfo[]; locale: string; hitShard: number | null}): ReactNode {
    const {selectMessage} = usePluralForm()
    const number = new Intl.NumberFormat(locale)

    return (
        <ul className={styles.clusters}>
            {clusters.map((cluster) => {
                const {id, shards, members, startedAt} = cluster
                const state = clusterView(cluster)
                const duration = startedAt && (state === 'operational' || state === 'degraded') ? uptime(startedAt, locale) : null
                const guilds = shards.reduce((sum, s) => sum + s.guilds, 0)
                return (
                    <li key={String(id)}>
                        <div
                            role="group"
                            tabIndex={0}
                            className={clsx(styles.cluster, styles[`tone_${state}`], shards.some((s) => s.id === hitShard) && styles.clusterHit)}
                            onKeyDown={(e) => e.key === 'Escape' && e.currentTarget.blur()}>
                            <span className={styles.mark} aria-hidden="true">
                                {MARKS[state]}
                            </span>
                            {clusterName(id)}
                            <span className={styles.detail}>
                                <strong>{clusterStateLabel(state)}</strong>
                                <span>
                                    {selectMessage(
                                        guilds,
                                        translate({id: 'status.cluster.guilds', message: '{count} serveur|{count} serveurs', description: 'Status page: number of servers in a cluster (singular|plural)'}),
                                    ).replace('{count}', number.format(guilds))}
                                </span>
                                {members !== undefined && (
                                    <span>
                                        {selectMessage(
                                            members,
                                            translate({id: 'status.cluster.members', message: '{count} membre|{count} membres', description: 'Status page: number of members in a cluster (singular|plural)'}),
                                        ).replace('{count}', number.format(members))}
                                    </span>
                                )}
                                {duration && (
                                    <span>{translate({id: 'status.cluster.uptime', message: 'Uptime : {duration}', description: 'Status page: time since the cluster started, e.g. "Uptime: 12 days"'}, {duration})}</span>
                                )}
                                <span>
                                    {translate(
                                        {id: 'status.cluster.ready', message: 'Shards en ligne : {ready} sur {total}', description: 'Status page: online shards over total shards in a cluster'},
                                        {ready: shards.filter((s) => s.state === 'ready').length, total: shards.length},
                                    )}
                                </span>
                                <span className={styles.shards} aria-hidden="true">
                                    {shards.map((s) => (
                                        <span key={s.id} className={clsx(styles[`shard_${s.state}`], s.id === hitShard && styles.shardHit)}>
                                            {s.id}
                                        </span>
                                    ))}
                                </span>
                            </span>
                        </div>
                    </li>
                )
            })}
        </ul>
    )
}
