import { useState, useEffect, useCallback, useRef } from 'react'

const IMAGES = [
    'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&h=380&fit=crop',
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=380&fit=crop',
    'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&h=380&fit=crop',
    'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=600&h=380&fit=crop',
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=380&fit=crop',
    'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&h=380&fit=crop',
    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=380&fit=crop',
    'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=600&h=380&fit=crop',
    'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=380&fit=crop',
]

const TOTAL = IMAGES.length
const HOLES = Array.from({ length: 30 })

export default function FilmStripCarousel() {
    const [current, setCurrent] = useState(0)
    const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)
    const dragStart = useRef<number | null>(null)
    const dragDelta = useRef(0)

    const advance = useCallback(() => setCurrent(c => (c + 1) % TOTAL), [])

    const resetTimer = useCallback(() => {
        clearInterval(timerRef.current)
        timerRef.current = setInterval(advance, 3200)
    }, [advance])

    useEffect(() => {
        resetTimer()
        return () => clearInterval(timerRef.current)
    }, [resetTimer])

    const goTo = (i: number) => {
        setCurrent(((i % TOTAL) + TOTAL) % TOTAL)
        resetTimer()
    }

    const navigate = (dir: number) => goTo(current + dir)

    const onDragStart = (x: number) => { dragStart.current = x; dragDelta.current = 0 }
    const onDragMove  = (x: number) => { if (dragStart.current !== null) dragDelta.current = x - dragStart.current }
    const onDragEnd   = () => {
        if (dragStart.current === null) return
        if (dragDelta.current >  50) navigate(-1)
        if (dragDelta.current < -50) navigate(1)
        dragStart.current = null
    }

    const getIdx = (offset: number) => ((current + offset) % TOTAL + TOTAL) % TOTAL

    const sprocketRail = (
        <div style={{
            width: '100%', height: 32,
            background: '#2a1800',
            display: 'flex', alignItems: 'center', justifyContent: 'space-evenly',
            flexShrink: 0,
        }}>
            {HOLES.map((_, i) => (
                <div key={i} style={{
                    width: 22, height: 16,
                    background: '#0a0a0f',
                    borderRadius: 2,
                    flexShrink: 0,
                }} />
            ))}
        </div>
    )

    return (
        <div style={{ width: '100%', background: '#0a0a0f', userSelect: 'none', marginTop: 90 }}>
            {sprocketRail}

            {/* Frames */}
            <div
                style={{ display: 'flex', width: '100%', height: 220, cursor: 'grab' }}
                onMouseDown={e => onDragStart(e.clientX)}
                onMouseMove={e => onDragMove(e.clientX)}
                onMouseUp={onDragEnd}
                onMouseLeave={onDragEnd}
                onTouchStart={e => onDragStart(e.touches[0].clientX)}
                onTouchMove={e => onDragMove(e.touches[0].clientX)}
                onTouchEnd={onDragEnd}
            >
                {[-2, -1, 0, 1, 2].map((offset, i) => {
                    const isActive = offset === 0
                    const idx = getIdx(offset)
                    const frameNum = String(getIdx(offset) + 1).padStart(2, '0')

                    return (
                        <div
                            key={i}
                            onClick={() => !isActive && navigate(offset)}
                            style={{
                                width: '20%', flexShrink: 0,
                                position: 'relative',
                                borderLeft: i > 0 ? '6px solid #111' : 'none',
                                cursor: isActive ? 'default' : 'pointer',
                                overflow: 'hidden',
                            }}
                        >
                            <img
                                src={IMAGES[idx]}
                                alt=""
                                draggable={false}
                                style={{
                                    width: '100%', height: '100%',
                                    objectFit: 'cover', display: 'block',
                                    filter: isActive
                                        ? 'brightness(0.9) contrast(1.08)'
                                        : 'brightness(0.38) saturate(0.4)',
                                    transition: 'filter 0.4s ease',
                                }}
                            />
                            {/* Gold inset border */}
                            {isActive && (
                                <div style={{
                                    position: 'absolute', inset: 0,
                                    boxShadow: 'inset 0 0 0 2px #c8a96e',
                                    pointerEvents: 'none',
                                }} />
                            )}
                            {/* Overlay text on active */}
                            {isActive && (
                                <div style={{
                                    position: 'absolute', inset: 0,
                                    background: 'linear-gradient(to top, rgba(0,0,0,0.7) 45%, transparent 100%)',
                                    display: 'flex', flexDirection: 'column',
                                    alignItems: 'center', justifyContent: 'flex-end',
                                    padding: '14px 12px',
                                    pointerEvents: 'none',
                                }}>
                                    <span style={{
                                        fontSize: '0.58rem', letterSpacing: '2.5px',
                                        textTransform: 'uppercase', color: '#c8a96e',
                                        fontFamily: 'Arial, sans-serif', marginBottom: 5,
                                    }}>Eksklusivt medlemsinnhold</span>
                                    <h1 style={{
                                        fontSize: '1.6rem', fontFamily: 'Georgia, serif',
                                        color: '#fff', fontWeight: 'normal', margin: 0,
                                    }}>Videoarkiv</h1>
                                </div>
                            )}
                            {/* Frame numbers */}
                            <span style={{
                                position: 'absolute', top: 4, left: 5,
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: 9, color: '#7a7870', pointerEvents: 'none',
                            }}>{frameNum}</span>
                            <span style={{
                                position: 'absolute', bottom: 4, left: 5,
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: 9, color: '#7a7870', pointerEvents: 'none',
                            }}>{frameNum}</span>
                        </div>
                    )
                })}
            </div>

            {sprocketRail}

            {/* Pill dots */}
            <div style={{
                display: 'flex', justifyContent: 'center',
                alignItems: 'center', gap: 6, padding: '10px 0',
            }}>
                {IMAGES.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => goTo(i)}
                        style={{
                            width: i === current ? 18 : 5,
                            height: 5, borderRadius: 99,
                            background: i === current ? '#c8a96e' : '#2a2830',
                            border: 'none', cursor: 'pointer', padding: 0,
                            transition: 'width 0.3s ease, background 0.3s ease',
                        }}
                    />
                ))}
            </div>
        </div>
    )
}
