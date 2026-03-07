import { type Ref } from 'vue'
import type { cell, rockType } from '@/composables/useRocksAndDiamondsMap'

type rockMove =
    | { from: number; to: number; type: rockType; fall: number }
    | { from: number; transform: 'dirt' | 'diamond' }

export const useRocksAndDiamondsPhysics = () => {

    const updatePhysics = (
        cells: Ref<cell[]>,
        cols: Ref<number>,
        rows: Ref<number>,
        rockTypes: Ref<Record<number, rockType>>,
        rockFall: Ref<Record<number, number>>,
        rockImages: Ref<Record<number, string>>,
        diamondImages: Ref<Record<number, string>>,
        randomGem: () => string,
        rockSpriteByType: (t: rockType) => string,
        loseLife: () => void,
        onNewDiamond: () => void
    ) => {

        const moves: rockMove[] = []
        const reservedTargets = new Set<number>()

        let playerHit = false

        for (let y = rows.value - 1; y >= 0; y--) {

            for (let x = cols.value - 1; x >= 0; x--) {

                const i = y * cols.value + x

                if (cells.value[i] !== 'rock') continue

                const type = rockTypes.value[i]
                const fall = rockFall.value[i] ?? 0

                const below = i + cols.value
                const belowCell = y + 1 < rows.value ? cells.value[below] : null

                if (belowCell === 'player') {
                    playerHit = true
                    break
                }

                if (
                    y + 1 < rows.value &&
                    belowCell === 'empty' &&
                    !reservedTargets.has(below)
                ) {

                    reservedTargets.add(below)

                    moves.push({
                        from: i,
                        to: below,
                        type,
                        fall: fall + 1
                    })

                    continue
                }

                if (fall > 0) {

                    if (type === 'fragile' && fall > 2) {

                        moves.push({
                            from: i,
                            transform: 'dirt'
                        })
                    }

                    if (type === 'solid' && fall >= 4) {

                        moves.push({
                            from: i,
                            transform: 'diamond'
                        })
                    }

                    rockFall.value[i] = 0
                    continue
                }

                if (type !== 'fragile' && type !== 'solid') continue

                const left = x > 0 ? i - 1 : -1
                const right = x < cols.value - 1 ? i + 1 : -1

                const downLeft = left !== -1 ? left + cols.value : -1
                const downRight = right !== -1 ? right + cols.value : -1

                if (
                    left !== -1 &&
                    downLeft !== -1 &&
                    cells.value[left] === 'empty' &&
                    cells.value[downLeft] === 'empty' &&
                    !reservedTargets.has(left)
                ) {

                    reservedTargets.add(left)

                    moves.push({
                        from: i,
                        to: left,
                        type,
                        fall: 0
                    })
                }

                else if (
                    right !== -1 &&
                    downRight !== -1 &&
                    cells.value[right] === 'empty' &&
                    cells.value[downRight] === 'empty' &&
                    !reservedTargets.has(right)
                ) {

                    reservedTargets.add(right)

                    moves.push({
                        from: i,
                        to: right,
                        type,
                        fall: 0
                    })
                }
            }

            if (playerHit) break
        }

        if (playerHit) {
            loseLife()
            return
        }

        moves.forEach(m => {

            if ('to' in m) {

                if (cells.value[m.to] !== 'empty') return

                cells.value[m.to] = 'rock'

                rockTypes.value[m.to] = m.type
                rockImages.value[m.to] = rockSpriteByType(m.type)
                rockFall.value[m.to] = m.fall

                cells.value[m.from] = 'empty'

                delete rockTypes.value[m.from]
                delete rockImages.value[m.from]
                delete rockFall.value[m.from]
            }

            else {

                cells.value[m.from] = m.transform

                if (m.transform === 'diamond') {
                    diamondImages.value[m.from] = randomGem()
                    onNewDiamond()
                }

                delete rockTypes.value[m.from]
                delete rockImages.value[m.from]
                delete rockFall.value[m.from]
            }
        })
    }

    return {
        updatePhysics
    }
}