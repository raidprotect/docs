import React, {useEffect, useRef, useState, type FormEvent, type ReactNode} from 'react'
import {translate} from '@docusaurus/Translate'
import clsx from 'clsx'
import {fetchInviteGuild, fleetUsable, LookupError, parseQuery, type Guild, type Located, type LookupFailure} from './lookup'
import type {FleetStatus} from './types'
import styles from '@site/src/pages/status.module.css'

function errorMessage(error: LookupFailure): string {
    switch (error) {
        case 'invalid_query':
            return translate({id: 'status.lookup.error.invalidQuery', message: "Entrez l'identifiant de votre serveur (une suite de chiffres) ou un lien d'invitation.", description: 'Status page: lookup error, query is not a snowflake or an invite'})
        case 'invite_not_found':
            return translate({id: 'status.lookup.error.inviteNotFound', message: "Cette invitation n'existe pas ou a expiré.", description: 'Status page: lookup error, invite unknown or expired'})
        case 'rate_limited':
            return translate({id: 'status.lookup.error.rateLimited', message: "Trop de recherches d'affilée. Réessayez dans un instant.", description: 'Status page: lookup error, Discord rate limited the invite lookup'})
        case 'fleet_unavailable':
            return translate({id: 'status.lookup.error.fleetUnavailable', message: "On n'arrive pas à lire l'état du bot. Réessayez dans un instant.", description: 'Status page: lookup error, no fleet data to compute the shard'})
        default:
            return translate({id: 'status.lookup.error.network', message: 'La recherche a échoué. Réessayez dans un instant.', description: 'Status page: lookup error, the invite lookup failed on the network'})
    }
}

type Props = {
    /** Dernière réponse de /public/status ; sert au calcul du shard. */
    fleet: FleetStatus | null
    /** Serveur trouvé par la dernière recherche. */
    guild: Guild | null
    /** Une partie du bot est arrêtée : la question posée au visiteur change. */
    affected: boolean
    /** Emplacement du dernier identifiant cherché, recalculé à chaque rafraîchissement ; null sans recherche. */
    located: Located | null
    onFound: (guild: Guild) => void
    /** Efface le résultat précédent dès qu'une nouvelle recherche démarre. */
    onReset: () => void
}

export default function GuildLookup({fleet, guild, affected, located, onFound, onReset}: Props): ReactNode {
    const [query, setQuery] = useState('')
    const [busy, setBusy] = useState(false)
    const [error, setError] = useState<LookupFailure | null>(null)
    const controllerRef = useRef<AbortController | null>(null)

    useEffect(() => () => controllerRef.current?.abort(), [])

    const onSubmit = async (event: FormEvent) => {
        event.preventDefault()
        controllerRef.current?.abort()
        controllerRef.current = null
        setBusy(false)
        onReset()
        const parsed = parseQuery(query)
        if (!query.trim()) return
        if (!parsed) {
            setError('invalid_query')
            return
        }
        if (!fleetUsable(fleet)) {
            setError('fleet_unavailable')
            return
        }
        setError(null)
        if (parsed.kind === 'id') {
            onFound({id: parsed.id})
            return
        }
        const controller = new AbortController()
        controllerRef.current = controller
        setBusy(true)
        try {
            onFound(await fetchInviteGuild(parsed.code, controller.signal))
        } catch (e) {
            if (controller.signal.aborted) return
            setError(e instanceof LookupError ? e.failure : 'network')
        } finally {
            if (controllerRef.current === controller) {
                controllerRef.current = null
                setBusy(false)
            }
        }
    }

    return (
        <div className={styles.lookup}>
            {/* La réponse prend la place de la question : le panneau ne change pas de taille. */}
            <div className={styles.answer} aria-live="polite">
                {!error && located ? (
                    <Answer located={located} guild={guild} />
                ) : (
                    <div>
                        <p className={styles.answerTitle}>
                            {affected
                                ? translate({id: 'status.lookup.askAffected', message: 'Votre serveur est-il concerné\u00a0?', description: 'Status page: question above the server lookup field, part of the bot is down'})
                                : translate({id: 'status.lookup.ask', message: 'Le bot ne répond pas chez vous\u00a0?', description: 'Status page: question above the server lookup field, everything works'})}
                        </p>
                        <p>
                            {error
                                ? errorMessage(error)
                                : translate({id: 'status.lookup.help', message: "Collez une invitation de votre serveur ou son ID, on vérifie pour vous.", description: 'Status page: help above the server lookup field'})}
                        </p>
                    </div>
                )}
            </div>
            <form className={styles.search} role="search" onSubmit={onSubmit}>
                <input
                    type="text"
                    value={query}
                    maxLength={200}
                    autoComplete="off"
                    spellCheck={false}
                    aria-label={translate({id: 'status.lookup.label', message: 'Vérifier votre serveur', description: 'Status page: label of the server lookup field'})}
                    placeholder="discord.gg/raidprotect"
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button type="submit">
                    {busy
                        ? translate({id: 'status.lookup.searching', message: 'Recherche…', description: 'Status page: lookup button while searching'})
                        : translate({id: 'status.lookup.submit', message: 'Vérifier', description: 'Status page: lookup button'})}
                </button>
            </form>
        </div>
    )
}

function Answer({located: {shard, cluster}, guild}: {located: Located; guild: Guild | null}): ReactNode {
    const state = cluster?.shards.find((s) => s.id === shard)?.state ?? 'down'
    const tone = state === 'ready' ? 'operational' : state === 'down' ? 'down' : state === 'starting' ? 'restarting' : 'degraded'
    return (
        <>
            {guild?.icon && <img className={styles.guildIcon} src={guild.icon} alt="" width={56} height={56} />}
            <div className={styles[`tone_${tone}`]}>
                {guild?.name && <p className={styles.guildName}>{guild.name}</p>}
                <p className={clsx(styles.answerTitle, styles.answerState)}>
                    {state === 'ready'
                        ? translate({id: 'status.lookup.ready', message: 'RaidProtect est en ligne pour ce serveur', description: 'Status page: lookup result, must not claim the bot is on the server'})
                        : state === 'down'
                          ? translate({id: 'status.lookup.down', message: 'RaidProtect ne répond pas pour ce serveur', description: 'Status page: lookup result, shard down'})
                          : state === 'starting'
                            ? translate({id: 'status.lookup.starting', message: 'RaidProtect redémarre pour ce serveur', description: 'Status page: lookup result, shard starting'})
                            : translate({id: 'status.lookup.reconnecting', message: 'RaidProtect se reconnecte pour ce serveur', description: 'Status page: lookup result, shard reconnecting'})}
                </p>
                <p>
                    {cluster
                        ? translate({id: 'status.lookup.place', message: 'Cluster {cluster}, shard {shard}.', description: 'Status page: where the server is'}, {shard, cluster: String(cluster.id)})
                        : translate({id: 'status.lookup.unassigned', message: "Shard {shard}, en attente d'un cluster.", description: 'Status page: the shard has no cluster yet'}, {shard})}{' '}
                    {state === 'starting' &&
                        translate({id: 'status.lookup.startingHint', message: "Il revient tout seul, vous n'avez rien à faire.", description: 'Status page: hint when the shard is starting'})}
                    {state === 'ready' &&
                        translate({id: 'status.lookup.hint', message: "Le bot ne répond pas ? Vérifiez qu'il est bien sur votre serveur.", description: 'Status page: hint when the shard is online'})}
                </p>
            </div>
        </>
    )
}
