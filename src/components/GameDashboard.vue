<template>
    <div class="az-dashboard">
        <div class="az-dashboard__diamonds">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 395.82"
                fill="currentColor"
            >
                <path d="M255.882 0 L425.394 0 L511.852 124.771 L266.622 392.412 L255.882 395.82 L245.143 392.412 L0.148 124.771 L86.37 0 Z"/>
            </svg>
            {{ diamondsCollected }} / {{ diamondsRequired }}
        </div>

        <div
            v-if="paused"
            class="az-dashboard__paused"
        >
            Paused
        </div>

        <div
            v-else
            class="az-dashboard__level"
        >
            Level: {{ level }}
        </div>

        <div class="az-dashboard__lives">
            <span
                v-for="i in livesOrder"
                :key="i"
                class="az-dashboard__heart"
                :class="{
                    'az-dashboard__heart--full': i <= lives,
                    'az-dashboard__heart--empty': i > lives
                }"
                v-html="heartSvg"
            />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

defineProps<{
    diamondsCollected: number
    diamondsRequired: number
    paused: boolean
    level: number
    lives: number
}>()

const maxLives = 5

const livesOrder = computed(() =>
    Array.from({ length: maxLives }, (_, i) => maxLives - i)
)

const heartSvg = `
<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
<path d="M14 20.408c-.492.308-.903.546-1.192.709-.153.086-.308.17-.463.252h-.002a.75.75 0 01-.686 0 16.709 16.709 0 01-.465-.252 31.147 31.147 0 01-4.803-3.34C3.8 15.572 1 12.331 1 8.513 1 5.052 3.829 2.5 6.736 2.5 9.03 2.5 10.881 3.726 12 5.605 13.12 3.726 14.97 2.5 17.264 2.5 20.17 2.5 23 5.052 23 8.514c0 3.818-2.801 7.06-5.389 9.262A31.146 31.146 0 0114 20.408z"/>
</svg>
`
</script>

<style lang="scss" scoped>
.az-dashboard {
    width: 100%;
    height: 24px;
    padding: 0 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: $color-grey-200;
    font-size: 13px;
    font-weight: 400;
    color: $color-grey-400;

    &__diamonds {
        width: 120px;
        display: flex;
        align-items: center;
        gap: 4px;
        white-space: nowrap;

        :deep(svg) {
            width: 17px;
            height: 17px;
            color: $color-mint-200;
        }
    }

    &__paused {
        font-weight: 700;
        text-align: center;
        text-transform: uppercase;
    }

    &__level {
        text-align: center;
    }

    &__lives {
        width: 120px;
        display: flex;
        justify-content: flex-end;
        gap: 4px;
    }

    &__heart {
        width: 15px;
        height: 15px;
        display: inline-flex;

        &--full {
            :deep(svg) {
                fill: $color-rose-200;
            }
        }

        &--empty {
            :deep(svg) {
                fill: $color-milk-300;
            }
        }
    }
}
</style>