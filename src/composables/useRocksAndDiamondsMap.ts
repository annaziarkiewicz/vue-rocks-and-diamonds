import { computed, ref } from 'vue'
import { MAPS as maps, MapName } from '@/maps'

export type cell =
    | 'empty'
    | 'dirt'
    | 'diamond'
    | 'rock'
    | 'player'

export type rockType =
    | 'fragile'
    | 'solid'
    | 'hard'

export interface ParsedMap {
    cells: cell[]
    rockTypes: Record<number, rockType>
    rockFallDistance: Record<number, number>
    diamondPositions: number[]
    playerStartIndex: number
}

const tileMap: Record<string, cell> = {
    '.': 'dirt',
    D: 'diamond',
    P: 'player',
    F: 'rock',
    S: 'rock',
    H: 'rock'
}

const rockTypeMap: Record<string, rockType | null> = {
    F: 'fragile',
    S: 'solid',
    H: 'hard'
}

export const useRocksAndDiamondsMap = (initialMap: MapName) => {

    const mapName = ref<MapName>(initialMap)
    const rawMap = computed(() => maps[mapName.value])

    const parsedMap = computed<ParsedMap>(() => {

        const mapRows = rawMap.value

        const cells: cell[] = []
        const rockTypes: Record<number, rockType> = {}
        const rockFallDistance: Record<number, number> = {}
        const diamondPositions: number[] = []

        let playerStartIndex = -1

        const cols = mapRows[0]?.length ?? 0

        mapRows.forEach((row, y) => {
            row.split('').forEach((char, x) => {

                const index = y * cols + x
                const cellType = tileMap[char]

                cells[index] = cellType ?? 'empty'

                if (char === 'P') {
                    playerStartIndex = index
                }

                if (char === 'D') {
                    diamondPositions.push(index)
                }

                const rockTypeValue = rockTypeMap[char]

                if (rockTypeValue) {
                    rockTypes[index] = rockTypeValue
                    rockFallDistance[index] = 0
                }
            })
        })

        return {
            cells,
            rockTypes,
            rockFallDistance,
            diamondPositions,
            playerStartIndex
        }
    })

    const setMap = (name: MapName) => {
        mapName.value = name
    }

    const cols = computed(() => rawMap.value[0]?.length ?? 0)
    const rows = computed(() => rawMap.value.length)

    return {
        mapName,
        parsedMap,
        setMap,
        cols,
        rows
    }
}