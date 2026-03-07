<template>
    <div
        class="az-tile"
        :style="tileStyle"
    >
        <img
            class="az-tile__img"
            :src="baseImage"
            alt=""
        />

        <img
            v-if="cell === 'diamond' && diamondImage"
            class="az-tile__img az-tile__img--object"
            :src="diamondImage"
            alt=""
        />

        <img
            v-else-if="cell === 'rock' && rockImage"
            class="az-tile__img az-tile__img--object"
            :src="rockImage"
            alt=""
        />

        <img
            v-else-if="isPlayer && playerSprite"
            class="az-tile__img az-tile__img--object"
            :src="playerSprite"
            :style="playerStyle"
            alt=""
        />
    </div>
</template>

<script lang="ts" setup>
import { computed, type CSSProperties } from 'vue'

import tileBg from '@/assets/tile-bg.png'
import tileDirt from '@/assets/tile-dirt.png'

import type { cell } from '@/composables/useRocksAndDiamondsMap'

const props = defineProps<{
    cell: cell
    index: number
    cols: number
    tileSize: number
    diamondImage?: string
    rockImage?: string
    isPlayer: boolean
    playerSprite?: string
    playerStyle?: CSSProperties
}>()

const tileStyle = computed<CSSProperties>(() => {
    const x = props.index % props.cols
    const y = Math.floor(props.index / props.cols)

    return {
        transform: `translate(${x * props.tileSize}px, ${y * props.tileSize}px)`
    }
})

const baseImage = computed(() => {
    if (props.cell === 'dirt') return tileDirt
    return tileBg
})
</script>

<style lang="scss" scoped>
.az-tile {
    position: absolute;
    width: 48px;
    height: 48px;

    &__img {
        width: 100%;
        height: 100%;
        display: block;

        &--object {
            position: absolute;
            inset: 0;
        }
    }
}
</style>