<template>
    <div
        ref="gameBoardRef"
        class="az-board"
        tabindex="0"
        @keydown="onKeySafe"
    >
        <GameTile
            v-for="(cell, index) in cells"
            :key="index"
            :cell="cell"
            :index="index"
            :cols="cols"
            :tileSize="tileSize"
            :rockImage="rockImages[index]"
            :diamondImage="diamondImages[index]"
            :isPlayer="!playerHidden && index === playerIndex"
            :playerSprite="playerSprite"
            :playerStyle="playerStyle"
        />

        <slot />
    </div>
</template>

<script lang="ts" setup>
import {
    ref,
    computed,
    watch,
    onMounted,
    onUnmounted,
    nextTick
} from 'vue'

import GameTile from '@/components/GameTile.vue'

import { MAP_LIST } from '@/maps'
import { useRocksAndDiamondsMap, type rockType } from '@/composables/useRocksAndDiamondsMap'
import { useRocksAndDiamondsPhysics } from '@/composables/useRocksAndDiamondsPhysics'
import { useRocksAndDiamondsPlayer } from '@/composables/useRocksAndDiamondsPlayer'

import diamondMint from '@/assets/diamond-mint.png'
import diamondNavy from '@/assets/diamond-navy.png'
import diamondRose from '@/assets/diamond-rose.png'

import rockFragile from '@/assets/rock-fragile.png'
import rockHard from '@/assets/rock-heavy.png'
import rockSolid from '@/assets/rock-solid.png'

import type { cell } from '@/composables/useRocksAndDiamondsMap'

const props = defineProps<{
    paused: boolean
    level: number
    resetId: number
}>()

const emit = defineEmits<{
    (e: 'diamond'): void
    (e: 'diamondsRequired', value: number): void
    (e: 'lostLife'): void
    (e: 'levelComplete'): void
    (e: 'togglePause'): void
}>()

const gameBoardRef = ref<HTMLDivElement | null>(null)

const focusBoard = async () => {
    await nextTick()
    gameBoardRef.value?.focus()
}

watch(() => props.paused, paused => {
    if (!paused) focusBoard()
})

watch(() => props.level, () => {
    focusBoard()
})

const tileSize = 48
const step = 200

const mapIndex = computed(() =>
    (props.level - 1) % MAP_LIST.length
)

const {
    parsedMap,
    cols,
    rows,
    setMap
} = useRocksAndDiamondsMap(MAP_LIST[mapIndex.value].name)

watch(mapIndex, () => {
    setMap(MAP_LIST[mapIndex.value].name)
})

const { updatePhysics } = useRocksAndDiamondsPhysics()

const {
    playerIndex,
    playerSprite,
    playerStyle,
    movePlayer,
    resetPlayer,
    setPlayerStart
} = useRocksAndDiamondsPlayer()

const cells = ref<cell[]>([])

const rockTypes = ref<Record<number, rockType>>({})
const rockFall = ref<Record<number, number>>({})

const rockImages = ref<Record<number, string>>({})
const diamondImages = ref<Record<number, string>>({})

const playerHidden = ref(false)
const diamondsRequired = ref(0)

const gems = [diamondMint, diamondNavy, diamondRose]

const randomGem = () => {
    return gems[Math.floor(Math.random() * gems.length)]
}

const rockSpriteByType = (t: rockType) => {
    if (t === 'fragile') return rockFragile
    if (t === 'solid') return rockSolid
    return rockHard
}

const onNewDiamond = () => {
    diamondsRequired.value++
    emit('diamondsRequired', diamondsRequired.value)
}

const handleDiamond = (index: number) => {
    delete diamondImages.value[index]
    emit('diamond')

    const left = Object.keys(diamondImages.value).length
    if (left === 0) emit('levelComplete')
}

const loseLife = () => {
    if (playerHidden.value) return

    playerHidden.value = true

    emit('lostLife')

    cells.value[playerIndex.value] = 'empty'

    setTimeout(() => {
        if (!props.paused) {
            resetPlayer()
            cells.value[playerIndex.value] = 'player'
            playerHidden.value = false
        }
    }, 1000)
}

const loadMap = () => {
    const parsed = parsedMap.value

    cells.value = [...parsed.cells]

    rockTypes.value = parsed.rockTypes
    rockFall.value = { ...parsed.rockFallDistance }

    rockImages.value = {}
    diamondImages.value = {}

    Object.entries(rockTypes.value).forEach(([i, t]) => {
        const index = +i
        rockImages.value[index] = rockSpriteByType(t)
    })

    parsed.diamondPositions.forEach(i => {
        diamondImages.value[i] = randomGem()
    })

    diamondsRequired.value = parsed.diamondPositions.length
    emit('diamondsRequired', diamondsRequired.value)

    playerHidden.value = false
    setPlayerStart(parsed.playerStartIndex)
}

const onKeySafe = (e: KeyboardEvent) => {
    if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key)) {
        e.preventDefault()
    }

    if (e.key === ' ') emit('togglePause')

    if (playerHidden.value) return

    if (e.key === 'ArrowUp')
        movePlayer(0,-1,'up',cols.value,rows.value,cells,props.paused,false,handleDiamond)

    if (e.key === 'ArrowDown')
        movePlayer(0,1,'down',cols.value,rows.value,cells,props.paused,false,handleDiamond)

    if (e.key === 'ArrowLeft')
        movePlayer(-1,0,'left',cols.value,rows.value,cells,props.paused,false,handleDiamond)

    if (e.key === 'ArrowRight')
        movePlayer(1,0,'right',cols.value,rows.value,cells,props.paused,false,handleDiamond)
}

let loopId = 0
let lastTime = performance.now()
let acc = 0

const update = (t: number) => {
    acc += t - lastTime
    lastTime = t

    while (acc >= step) {
        if (!props.paused) {
            updatePhysics(
                cells,
                cols,
                rows,
                rockTypes,
                rockFall,
                rockImages,
                diamondImages,
                randomGem,
                rockSpriteByType,
                loseLife,
                onNewDiamond
            )
        }

        acc -= step
    }

    loopId = requestAnimationFrame(update)
}

watch(() => props.level, loadMap)
watch(() => props.resetId, loadMap)

onMounted(() => {
    loadMap()
    focusBoard()
    loopId = requestAnimationFrame(update)
})

onUnmounted(() => {
    cancelAnimationFrame(loopId)
})
</script>

<style lang="scss" scoped>
.az-board {
    position: relative;
    width: 960px;
    height: 576px;
    border: 24px solid $color-milk-200;
    outline: none;
}
</style>