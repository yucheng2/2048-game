<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { use2048, type Direction } from './composables/use2048'

const { board, score, bestScore, gameOver, won, move, restart, getTileClass, getTextClass } =
  use2048()

// 键盘事件
function handleKeydown(e: KeyboardEvent) {
  const keyMap: Record<string, Direction> = {
    ArrowUp: 'up',
    ArrowDown: 'down',
    ArrowLeft: 'left',
    ArrowRight: 'right',
    w: 'up',
    s: 'down',
    a: 'left',
    d: 'right'
  }
  const direction = keyMap[e.key]
  if (direction) {
    e.preventDefault()
    move(direction)
  }
}

// 触摸事件
let touchStartX = 0
let touchStartY = 0

function handleTouchStart(e: TouchEvent) {
  touchStartX = e.touches[0].clientX
  touchStartY = e.touches[0].clientY
}

function handleTouchEnd(e: TouchEvent) {
  const touchEndX = e.changedTouches[0].clientX
  const touchEndY = e.changedTouches[0].clientY

  const diffX = touchEndX - touchStartX
  const diffY = touchEndY - touchStartY

  const minSwipe = 30

  if (Math.abs(diffX) > Math.abs(diffY)) {
    if (Math.abs(diffX) > minSwipe) {
      move(diffX > 0 ? 'right' : 'left')
    }
  } else {
    if (Math.abs(diffY) > minSwipe) {
      move(diffY > 0 ? 'down' : 'up')
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="game-container" @touchstart="handleTouchStart" @touchend="handleTouchEnd">
    <h1 class="title">2048</h1>

    <div class="score-container">
      <div class="score-box">
        <div class="score-label">SCORE</div>
        <div class="score-value">{{ score }}</div>
      </div>
      <div class="score-box">
        <div class="score-label">BEST</div>
        <div class="score-value">{{ bestScore }}</div>
      </div>
    </div>

    <div class="controls">
      <button class="new-game-btn" @click="restart">新游戏</button>
    </div>

    <div class="game-board">
      <div class="grid-container">
        <div v-for="i in 16" :key="i" class="grid-cell"></div>
      </div>

      <div class="tile-container">
        <div v-for="(row, rowIndex) in board" :key="rowIndex" class="tile-row">
          <div v-for="(cell, colIndex) in row" :key="colIndex" class="tile-cell">
            <div v-if="cell !== 0" :class="['tile', getTileClass(cell), getTextClass(cell)]">
              {{ cell }}
            </div>
          </div>
        </div>
      </div>

      <div v-if="gameOver" class="game-message game-over">
        <p>游戏结束!</p>
        <button @click="restart">再玩一次</button>
      </div>

      <div v-if="won && !gameOver" class="game-message you-win">
        <p>你赢了!</p>
        <button @click="restart">继续游戏</button>
      </div>
    </div>

    <div class="instructions">
      <p>
        <strong>玩法:</strong> 使用 <strong>方向键</strong> 或
        <strong>滑动屏幕</strong> 移动方块，相同数字碰撞合并！
      </p>
    </div>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.game-container {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  touch-action: none;
}

.title {
  font-size: 4rem;
  font-weight: bold;
  color: #776e65;
  text-align: center;
  margin-bottom: 10px;
}

.score-container {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-bottom: 20px;
}

.score-box {
  background: #bbada0;
  padding: 10px 20px;
  border-radius: 6px;
  text-align: center;
  min-width: 80px;
}

.score-label {
  color: #eee4da;
  font-size: 12px;
  font-weight: bold;
  text-transform: uppercase;
}

.score-value {
  color: white;
  font-size: 24px;
  font-weight: bold;
}

.controls {
  margin-bottom: 20px;
}

.new-game-btn {
  background: #8f7a66;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  width: 100%;
}

.new-game-btn:hover {
  background: #9f8b77;
}

.game-board {
  position: relative;
  background: #bbada0;
  border-radius: 6px;
  padding: 10px;
  aspect-ratio: 1;
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  bottom: 10px;
}

.grid-cell {
  background: rgba(238, 228, 218, 0.35);
  border-radius: 6px;
}

.tile-container {
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  bottom: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tile-row {
  flex: 1;
  display: flex;
  gap: 10px;
}

.tile-cell {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tile {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  font-size: 32px;
  font-weight: bold;
  animation: appear 0.2s ease;
}

@keyframes appear {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

/* 方块颜色 */
.tile-2 {
  background: #eee4da;
}
.tile-4 {
  background: #ede0c8;
}
.tile-8 {
  background: #f2b179;
  color: white !important;
}
.tile-16 {
  background: #f59563;
  color: white !important;
}
.tile-32 {
  background: #f67c5f;
  color: white !important;
}
.tile-64 {
  background: #f65e3b;
  color: white !important;
}
.tile-128 {
  background: #edcf72;
  color: white !important;
  font-size: 28px;
}
.tile-256 {
  background: #edcc61;
  color: white !important;
  font-size: 28px;
}
.tile-512 {
  background: #edc850;
  color: white !important;
  font-size: 28px;
}
.tile-1024 {
  background: #edc53f;
  color: white !important;
  font-size: 24px;
}
.tile-2048 {
  background: #edc22e;
  color: white !important;
  font-size: 24px;
}
.tile-super {
  background: #3c3a32;
  color: white !important;
  font-size: 20px;
}

.text-dark {
  color: #776e65;
}
.text-light {
  color: #f9f6f2;
}

.game-message {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(238, 228, 218, 0.73);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  animation: fade-in 0.3s ease;
}

.game-message p {
  font-size: 40px;
  font-weight: bold;
  color: #776e65;
  margin-bottom: 20px;
}

.game-message button {
  background: #8f7a66;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.instructions {
  margin-top: 30px;
  text-align: center;
  color: #776e65;
  font-size: 14px;
}

/* 移动端适配 */
@media (max-width: 500px) {
  .game-container {
    padding: 10px;
  }

  .title {
    font-size: 3rem;
  }

  .tile {
    font-size: 24px;
  }

  .tile-128,
  .tile-256,
  .tile-512 {
    font-size: 22px;
  }

  .tile-1024,
  .tile-2048 {
    font-size: 18px;
  }
}
</style>
