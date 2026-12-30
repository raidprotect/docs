import React, {useEffect, useMemo, useState, type ReactNode} from 'react'
import clsx from 'clsx'
import Layout from '@theme/Layout'
import Translate, {translate} from '@docusaurus/Translate'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'

import ClusterGrid from '@site/src/components/status/ClusterGrid'
import SupportCta from '@site/src/components/docs/SupportCta'
import ShieldScene from '@site/src/components/status/ShieldScene'
import GuildLookup from '@site/src/components/status/GuildLookup'
import {locate, type Guild} from '@site/src/components/status/lookup'
import {clusterView, deriveGlobalState, type ClusterView, type GlobalState} from '@site/src/components/status/types'
import {useFleetStatus} from '@site/src/components/status/useFleetStatus'
import shared from '@site/src/components/landing/styles/shared.module.css'
import styles from './status.module.css'

type View = Exclude<GlobalState, 'unknown'> | 'loading' | 'unreachable' | 'unavailable'

const COLORS: Record<ClusterView, string> = {operational: '#5fd39b', restarting: '#8ea1ff', degraded: '#ffab22', down: '#ff5c5c'}
const NEUTRAL = '#8f8ca3'
const unknownSegments = (color: string) => Array.from({length: 26}, () => ({color, fill: 0, pulse: true}))

const TONES: Record<View, ClusterView | 'neutral'> = {operational: 'operational', restart: 'restarting', disruption: 'degraded', outage: 'down', loading: 'neutral', unreachable: 'degraded', unavailable: 'neutral'}

function heading(view: View): [string, string] {
    switch (view) {
        case 'operational':
            return [
                translate({id: 'status.operational.title', message: 'RaidProtect est en ligne', description: 'Status page: main heading, everything works'}),
                translate({id: 'status.operational.text', message: 'Tout fonctionne, sur tous les serveurs.', description: 'Status page: text under the heading, everything works'}),
            ]
        case 'restart':
            return [
                translate({id: 'status.restart.title', message: 'RaidProtect redémarre', description: 'Status page: main heading, the bot is restarting'}),
                translate({id: 'status.restart.text', message: "Le bot revient petit à petit sur tous les serveurs. S'il ne répond pas sur le vôtre, patientez : vous n'avez rien à faire.", description: 'Status page: text under the heading, the bot is restarting'}),
            ]
        case 'disruption':
            return [
                translate({id: 'status.disruption.title', message: 'RaidProtect est perturbé sur certains serveurs', description: 'Status page: main heading, part of the bot is down'}),
                translate({id: 'status.disruption.text', message: 'Le bot peut répondre lentement ou ne pas répondre du tout.', description: 'Status page: text under the heading, part of the bot is down'}),
            ]
        case 'outage':
            return [
                translate({id: 'status.outage.title', message: 'RaidProtect est en panne', description: 'Status page: main heading, outage'}),
                translate({id: 'status.outage.text', message: 'Le bot ne répond sur aucun serveur pour le moment.', description: 'Status page: text under the heading, outage'}),
            ]
        case 'unreachable':
            return [
                translate({id: 'status.unreachable.title', message: 'RaidProtect est perturbé', description: 'Status page: main heading, our API does not answer'}),
                translate({id: 'status.unreachable.text', message: "Nos services ne répondent pas. Le dashboard ne marche sans doute pas, et le bot peut être touché aussi.", description: 'Status page: text under the heading, our API does not answer'}),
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
    const {data, problem, loading, lastOkAt, refreshSeconds} = useFleetStatus(String(siteConfig.customFields?.statusApiUrl ?? ''))
    const clusters = data?.clusters.filter((c) => c.id !== 'unassigned') ?? []
    const locale = i18n.currentLocale
    const number = new Intl.NumberFormat(locale)

    const state = data ? deriveGlobalState(data.clusters) : 'unknown'
    const view: View = state !== 'unknown' ? state : loading ? 'loading' : problem === 'unreachable' ? 'unreachable' : 'unavailable'
    const [title, text] = heading(view)

    const tone = TONES[view]
    const segments = useMemo(
        () =>
            data?.clusters
                .filter((c) => c.id !== 'unassigned')
                .map((c) => {
                    const cluster = clusterView(c)
                    const ready = c.shards.filter((s) => s.state === 'ready').length / Math.max(c.shards.length, 1)
                    return {color: COLORS[cluster], fill: cluster === 'restarting' ? ready : 1, pulse: cluster === 'restarting'}
                }) ?? unknownSegments(tone === 'neutral' ? NEUTRAL : COLORS[tone]),
        [data, tone],
    )

    // Nouveau rendu toutes les 5 s, pour que l'âge des données reste juste.
    const [, setTick] = useState(0)
    useEffect(() => {
        if (lastOkAt === null) return undefined
        const timer = setInterval(() => !document.hidden && setTick((t) => t + 1), 5000)
        return () => clearInterval(timer)
    }, [lastOkAt])
    const sinceLastOk = lastOkAt === null ? 0 : Math.round((Date.now() - lastOkAt) / 1000)
    const age = (data?.stale ? (data.ageSeconds ?? 0) : 0) + (sinceLastOk > 90 ? sinceLastOk : 0)

    const [guild, setGuild] = useState<Guild | null>(null)
    const located = useMemo(() => (guild ? locate(guild.id, data) : null), [guild, data])

    return (
        <Layout
            title={translate({id: 'status.head.title', message: 'Statut de RaidProtect', description: 'Status page: browser tab title'})}
            description={translate({id: 'status.head.description', message: 'RaidProtect est-il en ligne ? Suivez son état en direct et vérifiez si votre serveur Discord est concerné par une panne.', description: 'Status page: meta description'})}>
            <main className={clsx(shared.landing, styles.page, styles[`tone_${tone}`])}>
                <div className={shared.container}>
                    <header className={styles.hero}>
                        <div>
                            <div role="status">
                                <h1 className={styles.title}>{title}</h1>
                                <p className={styles.intro}>{text}</p>
                            </div>
                            {view !== 'unavailable' && view !== 'unreachable' && <GuildLookup fleet={data} guild={guild} affected={view === 'disruption' || view === 'outage' || view === 'restart'} located={located} onReset={() => setGuild(null)} onFound={setGuild} />}
                        </div>
                        <ShieldScene
                            segments={segments}
                            tone={tone === 'neutral' ? NEUTRAL : COLORS[tone]}
                            shield={view === 'outage' || view === 'unreachable' || view === 'unavailable' ? null : view === 'restart' || view === 'loading' ? COLORS.restarting : '#fff'}
                            dimmed={view === 'outage' || view === 'unavailable'}
                        />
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

                            <section aria-label={translate({id: 'status.clusters.title', message: 'Le détail par cluster', description: 'Status page: accessible name of the clusters section'})}>
                                <ClusterGrid clusters={data.clusters} locale={locale} hitShard={located?.shard ?? null} />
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
                                        <Translate id="status.refresh" description="Status page: refresh interval" values={{seconds: refreshSeconds}}>
                                            {'La page se met à jour toutes les {seconds} secondes.'}
                                        </Translate>
                                    )}
                                </p>
                            </section>
                        </>
                    )}

                    <SupportCta />
                </div>
            </main>
        </Layout>
    )
}
