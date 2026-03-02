import { ref, Ref } from 'vue'

export type Direction = 'left' | 'right' | 'up' | 'down'
export type Board = number[][]

export function use2048() {
  const gridSize = 4
  const board: Ref<Board> = ref([])
  const score = ref(0)
  const bestScore = ref(parseInt(localStorage.getItem('bestScore') || '0'))
  const gameOver = ref(false)
  const won = ref(false)

  // 初始化游戏
  function initGame(): void {
    board.value = Array(gridSize)
      .fill(null)
      .map(() => Array(gridSize).fill(0))
    score.value = 0
    gameOver.value = false
    won.value = false
    addRandomTile()
    addRandomTile()
  }

  // 在随机空位置添加新方块
  function addRandomTile(): void {
    const emptyCells: { row: number; col: number }[] = []
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        if (board.value[i][j] === 0) {
          emptyCells.push({ row: i, col: j })
        }
      }
    }
    if (emptyCells.length > 0) {
      const { row, col } = emptyCells[Math.floor(Math.random() * emptyCells.length)]
      board.value[row][col] = Math.random() < 0.9 ? 2 : 4
    }
  }

  // 获取颜色类名
  function getTileClass(value: number): string {
    const colors: Record<number, string> = {
      2: 'tile-2',
      4: 'tile-4',
      8: 'tile-8',
      16: 'tile-16',
      32: 'tile-32',
      64: 'tile-64',
      128: 'tile-128',
      256: 'tile-256',
      512: 'tile-512',
      1024: 'tile-1024',
      2048: 'tile-2048'
    }
    return colors[value] || 'tile-super'
  }

  // 获取文本颜色类名
  function getTextClass(value: number): string {
    return value <= 4 ? 'text-dark' : 'text-light'
  }

  // 滑动一行
  function slideRow(row: number[]): number[] {
    const arr = row.filter((val) => val !== 0)
    const missing = gridSize - arr.length
    const zeros = Array(missing).fill(0)
    return arr.concat(zeros)
  }

  // 合并一行
  function combineRow(row: number[]): number[] {
    for (let i = 0; i < gridSize - 1; i++) {
      if (row[i] !== 0 && row[i] === row[i + 1]) {
        row[i] *= 2
        row[i + 1] = 0
        score.value += row[i]
        if (row[i] === 2048) {
          won.value = true
        }
      }
    }
    return row
  }

  // 反转数组
  function reverse(row: number[]): number[] {
    return row.slice().reverse()
  }

  // 移动操作
  function move(direction: Direction): boolean {
    if (gameOver.value) return false

    const oldBoard = board.value.map((row) => [...row])
    let moved = false

    if (direction === 'left' || direction === 'right') {
      for (let i = 0; i < gridSize; i++) {
        let row = board.value[i].slice()
        if (direction === 'right') row = reverse(row)
        row = slideRow(row)
        row = combineRow(row)
        row = slideRow(row)
        if (direction === 'right') row = reverse(row)
        board.value[i] = row
      }
    } else if (direction === 'up' || direction === 'down') {
      for (let j = 0; j < gridSize; j++) {
        let col: number[] = []
        for (let i = 0; i < gridSize; i++) {
          col.push(board.value[i][j])
        }
        if (direction === 'down') col = reverse(col)
        col = slideRow(col)
        col = combineRow(col)
        col = slideRow(col)
        if (direction === 'down') col = reverse(col)
        for (let i = 0; i < gridSize; i++) {
          board.value[i][j] = col[i]
        }
      }
    }

    // 检查是否移动
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        if (board.value[i][j] !== oldBoard[i][j]) {
          moved = true
          break
        }
      }
      if (moved) break
    }

    if (moved) {
      addRandomTile()
      updateBestScore()
      checkGameOver()
    }

    return moved
  }

  // 更新最高分
  function updateBestScore(): void {
    if (score.value > bestScore.value) {
      bestScore.value = score.value
      localStorage.setItem('bestScore', bestScore.value.toString())
    }
  }

  // 检查游戏结束
  function checkGameOver(): void {
    // 检查是否有空格
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        if (board.value[i][j] === 0) return
      }
    }
    // 检查是否有可合并的
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize - 1; j++) {
        if (board.value[i][j] === board.value[i][j + 1]) return
      }
    }
    for (let j = 0; j < gridSize; j++) {
      for (let i = 0; i < gridSize - 1; i++) {
        if (board.value[i][j] === board.value[i + 1][j]) return
      }
    }
    gameOver.value = true
  }

  // 重新开始
  function restart(): void {
    initGame()
  }

  initGame()

  return {
    board,
    score,
    bestScore,
    gameOver,
    won,
    move,
    restart,
    getTileClass,
    getTextClass
  }
}
