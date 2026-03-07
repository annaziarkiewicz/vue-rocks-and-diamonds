<template>
    <div class="az-game-screen">
        <div :class="screenClass">

            <template v-if="buttonText === 'Start game'">
                <div class="az-game-screen__heading">
                    Vue.js Rocks and Diamonds
                </div>

                <div class="az-game-screen__subtitle">
                    This is a classic arcade-style puzzle game about collecting diamonds and avoiding falling rocks in dangerous underground caves.
                    Quick thinking and careful movement are essential to survive each tile-based level.
                </div>
            </template>

            <template v-else-if="buttonText === 'Next level'">
                <div class="az-game-screen__heading">
                    Level {{ level + 1 }}
                </div>
            </template>

            <template v-else>
                <div class="az-game-screen__heading">
                    Squished by a rock!
                </div>
            </template>

            <div class="az-game-screen__action">
                <button
                    class="az-game-screen__button"
                    @click="emit('start')"
                >
                    {{ buttonText }}
                </button>
            </div>

        </div>
    </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

const { level, isDead, buttonText } = defineProps<{
    level: number
    isDead: boolean
    buttonText: string
}>()

const emit = defineEmits<{
    (e: 'start'): void
}>()

const screenClass = computed(() => {
    if (isDead) return 'az-game-screen__dead'
    if (buttonText === 'Next level') return 'az-game-screen__next'
    return 'az-game-screen__box'
})
</script>

<style lang="scss" scoped>
.az-game-screen {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #AFAFA880;

    &__box {
        position: relative;
        width: 480px;
        height: 320px;
        padding: 0 84px;
        margin-top: 24px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        background: $color-milk-200;
        box-shadow: 0 0 24px $color-milk-300;
        border-radius: 24px;

        &:before,
        &:after {
            content: '';
            position: absolute;
            display: block;
            pointer-events: none;
        }

        &:before {
            bottom: -16px;
            left: -124px;
            width: 248px;
            height: 354px;
            background-image: url('@/assets/mint-before.png');
        }

        &:after {
            bottom: -116px;
            right: -105px;
            width: 304px;
            height: 346px;
            background-image: url('@/assets/mint-after.png');
        }
    }

    &__dead {
        width: 260px;
        padding-top: 98px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;

        &:before {
            content: '';
            position: absolute;
            top: 135px;
            left: calc(50% - 311px);
            z-index: -1;
            width: 640px;
            height: 400px;
            display: block;
            pointer-events: none;
            background-image: url('@/assets/mint-dead.png');
        }

        .az-game-screen__heading {
            margin-top: -110px;
            color: $color-milk-200;
        }
    }

    &__next {
        width: 260px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 32px;

        &:before {
            content: '';
            position: absolute;
            top: 100px;
            left: calc(50% - 440px);
            z-index: -1;
            width: 910px;
            height: 484px;
            display: block;
            pointer-events: none;
            background-image: url('@/assets/mint-next.png');
        }

        .az-game-screen__heading {
            color: $color-milk-200;
        }
    }

    &__heading {
        margin: 0 -52px;
        font-size: 32px;
        font-weight: 700;
        line-height: 1em;
        color: $color-milk-500;
    }

    &__subtitle {
        padding: 0 36px 0 8px;
        font-size: 13px;
        font-weight: 200;
        line-height: 1.25rem;
        color: $color-grey-400;
        text-align: center;
    }

    &__action {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    &__button {
        width: 100%;
        padding: 16px;
        border-radius: 12px;
        font-size: 18px;
        font-weight: 500;
        text-transform: uppercase;
        transition: 0.5s;
        background: $color-rose-200;

        &:hover {
            background: $color-rose-300;
        }
    }
}
</style>