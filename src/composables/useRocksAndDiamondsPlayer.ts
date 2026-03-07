import { computed, ref, type Ref } from 'vue'
import type { cell } from '@/composables/useRocksAndDiamondsMap'

import frontIdle from '@/assets/front-idle.png'
import frontWalk1 from '@/assets/front-walk-1.png'
import frontWalk2 from '@/assets/front-walk-2.png'
import backIdle from '@/assets/back-idle.png'
import backWalk1 from '@/assets/back-walk-1.png'
import backWalk2 from '@/assets/back-walk-2.png'

export const useRocksAndDiamondsPlayer = () => {

    const playerIndex = ref(0)
    const playerStartIndex = ref(0)

    const isWalking = ref(false)
    const walkFrame = ref(0)

    const direction = ref<'up' | 'down' | 'left' | 'right'>('right')

    const playerSprite = computed(() => {

        const front = direction.value === 'down' || direction.value === 'right'

        if (!isWalking.value) return front ? frontIdle : backIdle

        return front
            ? (walkFrame.value ? frontWalk2 : frontWalk1)
            : (walkFrame.value ? backWalk2 : backWalk1)
    })

    const playerStyle = computed(() => {

        if (direction.value === 'right') return { transform: 'rotate(-90deg)' }
        if (direction.value === 'left') return { transform: 'rotate(270deg)' }

        return {}
    })

    const movePlayer = (
        dx: number,
        dy: number,
        dir: 'up' | 'down' | 'left' | 'right',
        cols: number,
        rows: number,
        cells: Ref<cell[]>,
        paused: boolean,
        isDead: boolean,
        onDiamond?: (index: number) => void
    ) => {

        if (paused || isDead) return

        direction.value = dir
        isWalking.value = true
        walkFrame.value = 1 - walkFrame.value

        const x = playerIndex.value % cols
        const y = Math.floor(playerIndex.value / cols)

        const nx = x + dx
        const ny = y + dy

        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) return

        const next = ny * cols + nx
        const target = cells.value[next]

        if (target === 'rock') return

        if (target === 'diamond' && onDiamond) {
            onDiamond(next)
        }

        cells.value[playerIndex.value] = 'empty'
        playerIndex.value = next
        cells.value[next] = 'player'

        setTimeout(() => {
            isWalking.value = false
        }, 120)
    }

    const setPlayerStart = (index: number) => {
        playerStartIndex.value = index
        playerIndex.value = index
        direction.value = 'right'
    }

    const resetPlayer = () => {
        playerIndex.value = playerStartIndex.value
        direction.value = 'right'
        isWalking.value = false
    }

    return {
        playerIndex,
        playerStartIndex,
        playerSprite,
        playerStyle,
        direction,
        movePlayer,
        setPlayerStart,
        resetPlayer
    }
}