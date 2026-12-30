import React, {useEffect, useRef, useState, type ReactNode} from 'react'
import clsx from 'clsx'
import Translate, {translate} from '@docusaurus/Translate'
import {playSound, unlockSound} from '@site/src/components/SpamSnake/sound'
import {BLEED, draw, type Scene, type Segment} from './draw'
import {ShieldSim, type Bonus} from './sim'
import styles from './styles.module.css'

const BEST_KEY = 'rp-status-shield'
// Même réglage de son que le jeu de la page 404.
const MUTE_KEY = 'rp-404-muted'
const KEY_SPEED = 4.6
const GAME_SEGMENTS: Segment[] = Array.from({length: 26}, () => ({color: '#e36f6f', fill: 1}))
const KEYS: Record<string, number> = {ArrowLeft: -1, ArrowUp: -1, a: -1, q: -1, ArrowRight: 1, ArrowDown: 1, d: 1}

function read(key: string): number {
    try {
        return Number(localStorage.getItem(key)) || 0
    } catch {
        return 0
    }
}

function save(key: string, value: number): void {
    try {
        localStorage.setItem(key, String(value))
    } catch {
        // Stockage bloqué : la valeur ne dure que le temps de la visite.
    }
}

type Props = Scene & {
    /** Bot arrêté ou état inconnu : la scène ne bouge plus. */
    dimmed: boolean
}

/** L'anneau montre l'état réel des clusters ; pendant une partie, il devient le plateau de jeu. */
export default function ShieldScene({segments, tone, shield, dimmed}: Props): ReactNode {
    const canvas = useRef<HTMLCanvasElement>(null)
    const button = useRef<HTMLButtonElement>(null)
    const scene = useRef<Scene>({segments, tone, shield})
    scene.current = {segments, tone, shield}
    const [state, setState] = useState<'idle' | 'playing' | 'over'>('idle')
    const [score, setScore] = useState(0)
    const [best, setBest] = useState(0)
    const [bonus, setBonus] = useState<Bonus | null>(null)
    const [muted, setMuted] = useState(false)
    const silent = useRef(false)
    const squeeze = useRef(0)
    const repaint = useRef<() => void>(undefined)
    const playing = state === 'playing'

    useEffect(() => {
        silent.current = read(MUTE_KEY) === 1
        setMuted(silent.current)
        setBest(read(BEST_KEY))
    }, [])

    useEffect(() => {
        const node = canvas.current
        const stage = node?.parentElement
        const g = node?.getContext('2d')
        if (!node || !stage || !g) return undefined

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const still = !playing && reduced
        const sim = new ShieldSim(!playing, playing ? GAME_SEGMENTS.length : Math.max(scene.current.segments.length, 1))
        // L'anneau repart d'où il était : il se replie au clic, puis se rouvre en fin de partie.
        sim.squeeze = reduced ? Number(playing) : squeeze.current
        const held = new Set<number>()
        let frame = 0
        let previous = 0
        let endedAt = 0
        let bonusAt = 0

        const paint = (now: number) => draw(g, node.width, sim, playing ? {segments: GAME_SEGMENTS, tone: '#e36f6f', shield: '#fff'} : scene.current, now)
        const fit = () => {
            node.width = node.height = Math.round(node.clientWidth * Math.min(window.devicePixelRatio || 1, 2))
            paint(performance.now())
        }
        repaint.current = still ? () => paint(0) : undefined
        const tick = (now: number) => {
            frame = requestAnimationFrame(tick)
            // Retour d'un onglet en arrière-plan : on ne rattrape pas le temps perdu.
            const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 0
            previous = now
            for (const way of held) sim.angle += way * KEY_SPEED * dt
            squeeze.current = sim.squeeze
            const hits = sim.step(dt, playing || scene.current.shield !== null)
            if (playing) {
                const got = hits.find((hit) => hit === 'repair' || hit === 'wide' || hit === 'double')
                if (!silent.current && hits.length > 0) playSound(hits.includes('over') ? 'over' : got ? 'record' : hits.includes('block') ? 'eat' : 'turn')
                setScore(sim.score)
                if (got) {
                    bonusAt = now
                    setBonus(got)
                } else if (bonusAt && now - bonusAt > 2500) {
                    bonusAt = 0
                    setBonus(null)
                }
                if (sim.over && !endedAt) {
                    endedAt = now
                    if (sim.score > read(BEST_KEY)) save(BEST_KEY, sim.score)
                    setBest((b) => Math.max(b, sim.score))
                }
                if (endedAt && now - endedAt > 650) setState('over')
            }
            paint(now)
        }

        const resize = new ResizeObserver(fit)
        resize.observe(node)
        const visible = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame)
            previous = 0
            if (entry.isIntersecting && !still) frame = requestAnimationFrame(tick)
        })
        visible.observe(node)

        const aim = (event: PointerEvent) => {
            const box = node.getBoundingClientRect()
            sim.angle = Math.atan2(event.clientY - box.top - box.height / 2, event.clientX - box.left - box.width / 2)
        }
        const onKey = (event: KeyboardEvent) => {
            const way = KEYS[event.key]
            if (event.type === 'keyup') {
                if (way) held.delete(way)
                return
            }
            if (event.key === 'Escape') setState('idle')
            const typing = event.target instanceof HTMLElement && event.target.closest('input, textarea')
            if (!way || typing || event.ctrlKey || event.metaKey || event.altKey) return
            event.preventDefault()
            held.add(way)
        }
        const release = () => held.clear()
        if (playing) {
            window.addEventListener('pointermove', aim)
            stage.addEventListener('pointerdown', aim)
            document.addEventListener('keydown', onKey)
            document.addEventListener('keyup', onKey)
            window.addEventListener('blur', release)
        }
        return () => {
            cancelAnimationFrame(frame)
            resize.disconnect()
            visible.disconnect()
            window.removeEventListener('pointermove', aim)
            stage.removeEventListener('pointerdown', aim)
            document.removeEventListener('keydown', onKey)
            document.removeEventListener('keyup', onKey)
            window.removeEventListener('blur', release)
        }
        // Le nombre de segments et l'état changent le dessin : on repart d'une scène propre.
    }, [playing, segments.length, tone, shield])

    useEffect(() => repaint.current?.(), [segments])

    useEffect(() => {
        if (state === 'over') button.current?.focus({preventScroll: true})
    }, [state])

    const start = () => {
        unlockSound()
        setScore(0)
        setBonus(null)
        setState('playing')
        canvas.current?.scrollIntoView({block: 'nearest'})
    }
    const toggleSound = () => {
        silent.current = !muted
        setMuted(!muted)
        save(MUTE_KEY, muted ? 0 : 1)
        unlockSound()
    }

    return (
        <section className={styles.scene} aria-label={translate({id: 'status.game.label', message: 'Mini-jeu : bloquez le spam', description: 'Status page: accessible name of the mini-game'})}>
            <div className={clsx(styles.stage, playing && styles.playing)}>
                <canvas ref={canvas} style={{width: `${BLEED * 100}%`}} aria-hidden="true" />
                <button
                    ref={button}
                    type="button"
                    className={clsx(styles.core, dimmed && !playing && styles.dimmed)}
                    disabled={playing}
                    onClick={start}
                    aria-label={translate({id: 'status.game.play', message: 'Jouer à bloquer le spam', description: 'Status page: accessible name of the logo, which starts the mini-game'})}>
                    {playing ? <b>{score}</b> : <img src="/img/rp-mark.svg" alt="" />}
                </button>
            </div>
            <div className={styles.bar}>
                {playing && bonus && (
                    <p className={styles.bonus} role="status">
                        {bonus === 'repair' && <Translate id="status.game.repair" description="Status page: mini-game bonus, the broken parts are back">Anneau réparé !</Translate>}
                        {bonus === 'wide' && <Translate id="status.game.wide" description="Status page: mini-game bonus, the shield is larger for a few seconds">Bouclier agrandi !</Translate>}
                        {bonus === 'double' && <Translate id="status.game.double" description="Status page: mini-game bonus, a second shield for a few seconds">Double bouclier !</Translate>}
                    </p>
                )}
                {playing && !bonus && (
                    <p>
                        <span className={styles.mouse}>
                            <Translate id="status.game.mouse" description="Status page: mini-game controls with a mouse or keyboard">Tournez le bouclier à la souris ou avec les flèches. Laissez passer les bonus verts.</Translate>
                        </span>
                        <span className={styles.touch}>
                            <Translate id="status.game.touch" description="Status page: mini-game controls on a touch screen">Glissez le doigt pour tourner. Laissez passer les bonus verts.</Translate>
                        </span>
                    </p>
                )}
                {state === 'over' && (
                    <p role="status">
                        <Translate id="status.game.score" description="Status page: mini-game result" values={{score, best}}>
                            {'Spams bloqués : {score}. Record : {best}. Cliquez sur le logo pour rejouer.'}
                        </Translate>
                    </p>
                )}
                {state !== 'idle' && (
                    <button type="button" className={styles.sound} onClick={toggleSound} aria-pressed={!muted} aria-label={translate({id: 'notFound.snake.sound', message: 'Son du jeu'})}>
                        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
                            <path d={muted ? 'm16 9.5 5 5m0-5-5 5' : 'M15.5 9a4.2 4.2 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11'} />
                        </svg>
                    </button>
                )}
            </div>
        </section>
    )
}
