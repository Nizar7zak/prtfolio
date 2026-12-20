import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware"

function isEmbedMode() {
    if (typeof window === 'undefined') return false
    return window.parent !== window || new URLSearchParams(window.location.search).get('embed') === '1'
}

function notifyParentComplete(state) {
    if (typeof window === 'undefined' || window.parent === window) return
    window.parent.postMessage({
        type: 'bouncegame:complete',
        elapsedMs: state.endTime - state.startTime,
        glassBroken: state.glassBroken,
        blockCount: state.blockCount,
    }, '*')
}

function notifyParentRestart() {
    if (typeof window === 'undefined' || window.parent === window) return
    window.parent.postMessage({ type: 'bouncegame:restart' }, '*')
}

const useGames = create(subscribeWithSelector((set) => {
    return {
        blockCount: 10,
        blocksSeed: 0,
        startTime: 0,
        endTime: 0,

        phase: 'ready',
        sceneReady: false,
        markReady: () => {
            set({ sceneReady: true })
            if (isEmbedMode()) {
                window.parent.postMessage({ type: 'bouncegame:ready' }, '*')
                useGames.getState().start()
            }
        },
        hitShake: 0,
        glassBroken: 0,
        runId: 0,
        goalLockUntil: 0,
        touchInput: {
            forward: false,
            backward: false,
            leftward: false,
            rightward: false,
            jump: false,
        },
        setTouchInput: (patch) => {
            set((state) => ({
                touchInput: { ...state.touchInput, ...patch },
            }))
        },
        resetTouchInput: () => {
            set({
                touchInput: {
                    forward: false,
                    backward: false,
                    leftward: false,
                    rightward: false,
                    jump: false,
                },
            })
        },
        punchShake: () => {
            set((state) => ({
                hitShake: Math.min(state.hitShake + 0.35, 1),
            }))
        },
        recordGlassBreak: () => {
            set((state) => ({
                glassBroken: state.glassBroken + 1,
            }))
        },
        start: () => {
            set((state) => {
                if (state.sceneReady && state.phase === 'ready') {
                    return { phase: 'playing', startTime: Date.now(), glassBroken: 0 }
                }
                return {}
            })
        },
        restart: () => {
            set((state) => {
                if (state.phase !== 'playing' && state.phase !== 'ended') {
                    return {}
                }

                notifyParentRestart()


                const next = {
                    runId: state.runId + 1,
                    blocksSeed: Math.random(),
                    glassBroken: 0,
                    hitShake: 0,
                    endTime: 0,
                    goalLockUntil: Date.now() + 1200,
                    touchInput: {
                        forward: false,
                        backward: false,
                        leftward: false,
                        rightward: false,
                        jump: false,
                    },
                }

                return {
                    ...next,
                    sceneReady: false,
                    phase: 'ready',
                    startTime: 0,
                }
            })

        },
        end: () => {
            set((state) => {
                if (state.phase === 'playing') {
                    const next = { phase: 'ended', endTime: Date.now() }
                    notifyParentComplete({ ...state, ...next })
                    return next
                }
                return {}
            })
        },


    }
}
))

export default useGames