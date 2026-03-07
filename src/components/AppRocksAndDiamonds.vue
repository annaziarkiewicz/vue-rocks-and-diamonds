<template>
    <section class="az-game">
        <GameDashboard
            :level="level"
            :diamondsCollected="diamondsCollected"
            :diamondsRequired="diamondsRequired"
            :lives="lives"
            :paused="paused"
        />

        <GameBoard
            :paused="paused || screenVisible"
            :level="level"
            :reset-id="resetId"
            @diamond="onDiamond"
            @lostLife="onLostLife"
            @diamondsRequired="onDiamondsRequired"
            @levelComplete="onLevelComplete"
            @togglePause="onTogglePause"
        >
            <GameLostLifeAnimation v-if="showLostLife" />
        </GameBoard>

        <GameScreen
            v-if="screenVisible"
            :level="level"
            :isDead="isDead"
            :button-text="screenButtonText"
            @start="onStartGame"
        />
    </section>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'

import GameBoard from '@/components/GameBoard.vue'
import GameDashboard from '@/components/GameDashboard.vue'
import GameLostLifeAnimation from '@/components/GameLostLifeAnimation.vue'
import GameScreen from '@/components/GameScreen.vue'

const level = ref(1)
const lives = ref(5)

const paused = ref(true)
const resetId = ref(0)

const screenVisible = ref(true)
const showLostLife = ref(false)
const isDead = ref(false)

const diamondsCollected = ref(0)
const diamondsRequired = ref(0)

let lostLifeTimeout: number | null = null

const screenButtonText = computed(() => {
    if (isDead.value) return 'Start Over'
    if (diamondsCollected.value >= diamondsRequired.value) return 'Next level'
    return 'Start game'
})

const onDiamond = () => {
    diamondsCollected.value++
}

const onDiamondsRequired = (value: number) => {
    diamondsRequired.value = value
}

const onLostLife = () => {
    lives.value--
    showLostLife.value = true

    if (lostLifeTimeout) clearTimeout(lostLifeTimeout)

    lostLifeTimeout = window.setTimeout(() => {
        showLostLife.value = false
    }, 1000)

    if (lives.value <= 0) {
        paused.value = true
        screenVisible.value = true
        isDead.value = true
    }
}

const onLevelComplete = () => {
    paused.value = true

    window.setTimeout(() => {
        screenVisible.value = true
    }, 500)
}

const onTogglePause = () => {
    if (screenVisible.value) return
    paused.value = !paused.value
}

const resetGameState = () => {
    level.value = 1
    lives.value = 5
    diamondsCollected.value = 0
    diamondsRequired.value = 0
    paused.value = false
    screenVisible.value = false
    isDead.value = false
    resetId.value++
}

const onStartGame = () => {
    if (isDead.value) {
        resetGameState()
        return
    }

    if (diamondsCollected.value >= diamondsRequired.value) {
        level.value++
        diamondsCollected.value = 0
        resetId.value++
    }

    paused.value = false
    screenVisible.value = false
}
</script>

<style lang="scss" scoped>
.az-game {
    position: relative;
}
</style>