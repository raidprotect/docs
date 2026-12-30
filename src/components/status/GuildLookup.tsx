import React, {useEffect, useRef, useState, type FormEvent, type ReactNode} from 'react'
import {translate} from '@docusaurus/Translate'
import clsx from 'clsx'
import {fetchInviteGuildId, fleetUsable, LookupError, parseQuery, type Located, type LookupFailure} from './lookup'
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
    /** Emplacement du dernier identifiant cherché, recalculé à chaque rafraîchissement ; null sans recherche. */
    located: Located | null
    /** Reçoit l'identifiant de serveur trouvé par la recherche. */
    onFound: (guildId: string) => void
    /** Efface le résultat précédent dès qu'une nouvelle recherche démarre. */
    onReset: () => void
}

export default function GuildLookup({fleet, located, onFound, onReset}: Props): ReactNode {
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
            onFound(parsed.id)
            return
        }
        const controller = new AbortController()
        controllerRef.current = controller
        setBusy(true)
        try {
            onFound(await fetchInviteGuildId(parsed.code, controller.signal))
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

    const label = translate({id: 'status.lookup.label', message: 'Vérifier votre serveur', description: 'Status page: label of the server lookup field'})

    return (
        <div className={styles.lookup}>
            <form className={styles.search} role="search" onSubmit={onSubmit}>
                <img src="/img/icons/iconSearch.svg" alt="" width={20} height={20} />
                <input
                    type="text"
                    value={query}
                    maxLength={200}
                    autoComplete="off"
                    spellCheck={false}
                    aria-label={label}
                    placeholder={translate({id: 'status.lookup.placeholder', message: 'Lien (discord.gg/…) ou ID', description: 'Status page: placeholder of the server lookup field'})}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button type="submit">
                    {busy
                        ? translate({id: 'status.lookup.searching', message: 'Recherche…', description: 'Status page: lookup button while searching'})
                        : translate({id: 'status.lookup.submit', message: 'Vérifier', description: 'Status page: lookup button'})}
                </button>
            </form>
            <div className={styles.answer} aria-live="polite">
                {error && <p>{errorMessage(error)}</p>}
                {!error && located && <Answer located={located} />}
            </div>
        </div>
    )
}

function Answer({located: {shard, cluster}}: {located: Located}): ReactNode {
    const state = cluster?.shards.find((s) => s.id === shard)?.state ?? 'down'
    return (
        <>
            <p className={clsx(styles.answerTitle, styles[`tone_${state === 'ready' ? 'operational' : state === 'down' ? 'down' : 'degraded'}`])}>
                {state === 'ready'
                    ? translate({id: 'status.lookup.ready', message: 'RaidProtect est en ligne pour ce serveur', description: 'Status page: lookup result, must not claim the bot is on the server'})
                    : state === 'down'
                      ? translate({id: 'status.lookup.down', message: 'RaidProtect ne répond pas pour ce serveur', description: 'Status page: lookup result, shard down'})
                      : translate({id: 'status.lookup.reconnecting', message: 'RaidProtect se reconnecte pour ce serveur', description: 'Status page: lookup result, shard starting or reconnecting'})}
            </p>
            <p>
                {cluster
                    ? translate({id: 'status.lookup.place', message: 'Cluster {cluster}, shard {shard}.', description: 'Status page: where the server is'}, {shard, cluster: String(cluster.id)})
                    : translate({id: 'status.lookup.unassigned', message: "Shard {shard}, en attente d'un cluster.", description: 'Status page: the shard has no cluster yet'}, {shard})}{' '}
                {state === 'ready' &&
                    translate({id: 'status.lookup.hint', message: "Le bot ne répond pas ? Vérifiez qu'il est bien sur votre serveur.", description: 'Status page: hint when the shard is online'})}
            </p>
        </>
    )
}
