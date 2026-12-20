import { useEffect } from 'react'
import useGames from './stores/useGames'

function isEmbedMode() {
    return window.parent !== window || new URLSearchParams(window.location.search).get('embed') === '1'
}

function focusGameSurface() {
    window.focus()
    document.body.tabIndex = -1
    document.body.focus({ preventScroll: true })

    const canvas = document.querySelector('canvas')
    if (canvas) {
        canvas.tabIndex = 0
        canvas.focus({ preventScroll: true })
    }
}

function startEmbeddedRun() {
    const { phase, start, restart } = useGames.getState()
    if (phase === 'ended') {
        restart()
        return
    }
    start()
    focusGameSurface()
}

function restartEmbeddedRun() {
    const { phase, restart } = useGames.getState()
    if (phase === 'ended' || phase === 'playing') {
        restart()
    } else {
        startEmbeddedRun()
    }
    focusGameSurface()
}

export default function EmbedBridge() {
    useEffect(() => {
        if (!isEmbedMode()) return
        const onMessage = (event) => {
            if (event.source !== window.parent || event.source === window) return
            if (event.data?.type === 'bouncegame:start') {
                startEmbeddedRun()
            }
            if (event.data?.type === 'bouncegame:restart') {
                restartEmbeddedRun()
            }
        }

        window.addEventListener('message', onMessage)

        const onKeyDown = (event) => {
            if (event.key === 'Escape' && !event.repeat) {
                window.parent.postMessage({ type: 'bouncegame:exit' }, '*')
            }
        }
        window.addEventListener('keydown', onKeyDown)
        return () => {
            window.removeEventListener('keydown', onKeyDown)
            window.removeEventListener('message', onMessage)
        }
    }, [])

    return null
}
