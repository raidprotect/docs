import React, {useEffect, useMemo, useState, type ReactNode} from 'react'
import clsx from 'clsx'
import Layout from '@theme/Layout'
import Translate, {translate} from '@docusaurus/Translate'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'

import ClusterGrid from '@site/src/components/status/ClusterGrid'
import SupportCta from '@site/src/components/docs/SupportCta'
import GuildLookup from '@site/src/components/status/GuildLookup'
import {locate} from '@site/src/components/status/lookup'
import {deriveGlobalState, type GlobalState} from '@site/src/components/status/types'
import {useFleetStatus} from '@site/src/components/status/useFleetStatus'
import shared from '@site/src/components/landing/styles/shared.module.css'
import styles from './status.module.css'

type View = Exclude<GlobalState, 'unknown'> | 'loading' | 'unavailable'

const TONES: Record<View, string> = {operational: 'operational', disruption: 'degraded', outage: 'down', loading: 'neutral', unavailable: 'neutral'}

function heading(view: View): [string, string] {
    switch (view) {
        case 'operational':
            return [
                translate({id: 'status.operational.title', message: 'RaidProtect fonctionne normalement', description: 'Status page: main heading, everything works'}),
                translate({id: 'status.operational.text', message: 'Le bot est en ligne partout. Vous pouvez aussi vérifier votre serveur.', description: 'Status page: text under the heading, everything works'}),
            ]
        case 'disruption':
            return [
                translate({id: 'status.disruption.title', message: 'RaidProtect est perturbé sur certains serveurs', description: 'Status page: main heading, part of the bot is down'}),
                translate({id: 'status.disruption.text', message: 'Le bot peut répondre lentement ou ne pas répondre du tout. Vérifiez si votre serveur est concerné.', description: 'Status page: text under the heading, part of the bot is down'}),
            ]
        case 'outage':
            return [
                translate({id: 'status.outage.title', message: 'RaidProtect est en panne', description: 'Status page: main heading, outage'}),
                translate({id: 'status.outage.text', message: 'Le bot ne répond sur aucun serveur pour le moment.', description: 'Status page: text under the heading, outage'}),
            ]
        case 'loading':
            return [
                translate({id: 'status.loading.title', message: 'État de RaidProtect', description: 'Status page: main heading while loading'}),
                translate({id: 'status.loading.text', message: 'On vérifie si le bot est en ligne…', description: 'Status page: text under the heading while loading'}),
            ]
        default:
            return [
                translate({id: 'status.unavailable.title', message: 'Statut indisponible', description: 'Status page: main heading when the status cannot be read'}),
                translate({id: 'status.unavailable.text', message: "On n'arrive pas à lire l'état de RaidProtect. Le bot peut très bien fonctionner : réessayez dans quelques instants.", description: 'Status page: text under the heading when the status cannot be read'}),
            ]
    }
}

export default function StatusPage(): ReactNode {
    const {siteConfig, i18n} = useDocusaurusContext()
    const {data, loading, lastOkAt} = useFleetStatus(String(siteConfig.customFields?.statusApiUrl ?? ''))
    const clusters = data?.clusters.filter((c) => c.id !== 'unassigned') ?? []
    const locale = i18n.currentLocale
    const number = new Intl.NumberFormat(locale)

    const state = data ? deriveGlobalState(data.clusters) : 'unknown'
    const view: View = state !== 'unknown' ? state : loading ? 'loading' : 'unavailable'
    const [title, text] = heading(view)

    // Nouveau rendu toutes les 5 s, pour que l'âge des données reste juste.
    const [, setTick] = useState(0)
    useEffect(() => {
        if (lastOkAt === null) return undefined
        const timer = setInterval(() => !document.hidden && setTick((t) => t + 1), 5000)
        return () => clearInterval(timer)
    }, [lastOkAt])
    const sinceLastOk = lastOkAt === null ? 0 : Math.round((Date.now() - lastOkAt) / 1000)
    const age = (data?.stale ? (data.ageSeconds ?? 0) : 0) + (sinceLastOk > 90 ? sinceLastOk : 0)

    const [guildId, setGuildId] = useState<string | null>(null)
    const located = useMemo(() => (guildId ? locate(guildId, data) : null), [guildId, data])

    return (
        <Layout
            title={translate({id: 'status.head.title', message: 'Statut de RaidProtect', description: 'Status page: browser tab title'})}
            description={translate({id: 'status.head.description', message: 'RaidProtect est-il en ligne ? Suivez son état en direct et vérifiez si votre serveur Discord est concerné par une panne.', description: 'Status page: meta description'})}>
            <main className={clsx(shared.landing, styles.page, styles[`tone_${TONES[view]}`])}>
                <div className={shared.container}>
                    <header className={styles.hero}>
                        <div>
                            <div role="status">
                                <h1 className={styles.title}>{title}</h1>
                                <p className={styles.intro}>{text}</p>
                            </div>
                            {view !== 'unavailable' && <GuildLookup fleet={data} located={located} onReset={() => setGuildId(null)} onFound={setGuildId} />}
                        </div>
                        <div className={styles.beacon} aria-hidden="true">
                            <span className={styles.ring} />
                            <span className={styles.ring} />
                            <span className={styles.core}>
                                <img src="/img/rp-mark.svg" alt="" />
                            </span>
                        </div>
                    </header>

                    {data && (
                        <>
                            <dl className={styles.totals}>
                                <div>
                                    <dd>{number.format(data.totals.guilds)}</dd>
                                    <dt>
                                        <Translate id="status.totals.guilds" description="Status page: servers currently connected">serveurs connectés</Translate>
                                    </dt>
                                </div>
                                <div>
                                    <dd>{number.format(data.totals.members)}</dd>
                                    <dt>
                                        <Translate id="status.totals.members" description="Status page: members of the connected servers">membres sur ces serveurs</Translate>
                                    </dt>
                                </div>
                                <div>
                                    <dd>
                                        {number.format(clusters.filter((c) => c.state === 'operational').length)}
                                        <span> / {number.format(clusters.length)}</span>
                                    </dd>
                                    <dt>
                                        <Translate id="status.totals.clusters" description="Status page: online clusters over all clusters">clusters en ligne</Translate>
                                    </dt>
                                </div>
                            </dl>

                            <section>
                                <h2 className={styles.sectionTitle}>
                                    <Translate id="status.clusters.title" description="Status page: heading of the clusters section">Le détail par cluster</Translate>
                                </h2>
                                <p className={styles.sectionText}>
                                    <Translate id="status.clusters.text" description="Status page: explains shards and clusters">
                                        Chaque cluster fait tourner le bot pour une partie des serveurs.
                                    </Translate>{' '}
                                    {!data.complete && (
                                        <>
                                            <Translate id="status.partial" description="Status page: note when some clusters have not answered yet">Vue partielle : certains clusters n'ont pas encore répondu.</Translate>{' '}
                                        </>
                                    )}
                                    {age > 0 ? (
                                        <Translate id="status.stale" description="Status page: age of the data" values={{seconds: number.format(age)}}>
                                            {'Ces données datent de {seconds} secondes.'}
                                        </Translate>
                                    ) : (
                                        <Translate id="status.refresh" description="Status page: refresh interval">La page se met à jour toutes les 30 secondes.</Translate>
                                    )}
                                </p>
                                <ClusterGrid clusters={data.clusters} locale={locale} hitShard={located?.shard ?? null} />
                            </section>
                        </>
                    )}

                    <SupportCta />
                </div>
            </main>
        </Layout>
    )
}
