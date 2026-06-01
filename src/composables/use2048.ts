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
  let winTimer: number | null = null
  function triggerWin(): void {
    if (won.value) return
    won.value = true
    if (winTimer !== null) clearTimeout(winTimer)
    winTimer = window.setTimeout(() => {
      won.value = false
      winTimer = null
    }, 3000)
  }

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
          triggerWin()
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

  // ---------- 自动玩法（启发式） ----------
  const isAutoPlaying = ref(false)
  let autoPlayTimer: number | null = null
  let autoPlayDelay = 200
  const transposition: Map<string, number> = new Map()

  function cloneBoardArray(b: Board): number[][] {
    return b.map((row) => row.slice())
  }

  function simSlideRow(row: number[]): number[] {
    const arr = row.filter((val) => val !== 0)
    const missing = gridSize - arr.length
    const zeros = Array(missing).fill(0)
    return arr.concat(zeros)
  }

  function simCombineRow(row: number[]): { row: number[]; scoreGain: number; won: boolean } {
    let scoreGain = 0
    let win = false
    for (let i = 0; i < gridSize - 1; i++) {
      if (row[i] !== 0 && row[i] === row[i + 1]) {
        row[i] *= 2
        row[i + 1] = 0
        scoreGain += row[i]
        if (row[i] === 2048) win = true
      }
    }
    return { row, scoreGain, won: win }
  }

  function simulateMoveOnBoard(inputBoard: number[][], direction: Direction) {
    const b = cloneBoardArray(inputBoard)
    let totalGain = 0
    let moved = false

    if (direction === 'left' || direction === 'right') {
      for (let i = 0; i < gridSize; i++) {
        let row = b[i].slice()
        if (direction === 'right') row = row.slice().reverse()
        row = simSlideRow(row)
        const comb = simCombineRow(row)
        row = comb.row
        totalGain += comb.scoreGain
        row = simSlideRow(row)
        if (direction === 'right') row = row.slice().reverse()
        b[i] = row
      }
    } else {
      for (let j = 0; j < gridSize; j++) {
        let col: number[] = []
        for (let i = 0; i < gridSize; i++) {
          col.push(b[i][j])
        }
        if (direction === 'down') col = col.slice().reverse()
        col = simSlideRow(col)
        const comb = simCombineRow(col)
        col = comb.row
        totalGain += comb.scoreGain
        col = simSlideRow(col)
        if (direction === 'down') col = col.slice().reverse()
        for (let i = 0; i < gridSize; i++) {
          b[i][j] = col[i]
        }
      }
    }

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        if (b[i][j] !== inputBoard[i][j]) {
          moved = true
          break
        }
      }
      if (moved) break
    }

    return { board: b, moved, scoreGain: totalGain }
  }

  function getEmptyCells(b: number[][]) {
    const cells: { r: number; c: number }[] = []
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        if (b[i][j] === 0) cells.push({ r: i, c: j })
      }
    }
    return cells
  }

  function countEmpty(b: number[][]) {
    return getEmptyCells(b).length
  }

  function smoothness(b: number[][]) {
    let smooth = 0
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const val = b[i][j]
        if (val === 0) continue
        const logVal = Math.log2(val)
        const neighbors = [] as number[]
        if (i < gridSize - 1) neighbors.push(b[i + 1][j])
        if (j < gridSize - 1) neighbors.push(b[i][j + 1])
        for (const n of neighbors) {
          if (n !== 0) smooth += Math.abs(logVal - Math.log2(n))
        }
      }
    }
    return smooth
  }

  function monotonicityScore(b: number[][]) {
    let totals = 0
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize - 1; j++) {
        const a = b[i][j] ? Math.log2(b[i][j]) : 0
        const c = b[i][j + 1] ? Math.log2(b[i][j + 1]) : 0
        totals += Math.abs(a - c)
      }
    }
    for (let j = 0; j < gridSize; j++) {
      for (let i = 0; i < gridSize - 1; i++) {
        const a = b[i][j] ? Math.log2(b[i][j]) : 0
        const c = b[i + 1][j] ? Math.log2(b[i + 1][j]) : 0
        totals += Math.abs(a - c)
      }
    }
    return totals
  }

  function maxTile(b: number[][]) {
    return Math.max(...b.flat())
  }

  function maxTileInCorner(b: number[][]) {
    const max = maxTile(b)
    const corners = [b[0][0], b[0][gridSize - 1], b[gridSize - 1][0], b[gridSize - 1][gridSize - 1]]
    return corners.includes(max)
  }

  function heuristic(b: number[][], scoreGain = 0) {
    const empties = countEmpty(b)
    const mono = monotonicityScore(b)
    const smooth = smoothness(b)
    const maxT = maxTile(b)
    const corner = maxTileInCorner(b) ? 1 : 0
    // positional weights (favor top-left corner in array order; adjust if needed)
    const posWeights = [
      [16, 8, 4, 2],
      [8, 4, 2, 1],
      [4, 2, 1, 0.5],
      [2, 1, 0.5, 0.25]
    ]
    let positional = 0
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const v = b[i][j]
        if (v) positional += Math.log2(v) * posWeights[i][j]
      }
    }
    // tuned weights
    const emptiesW = 2000
    const maxTW = 1200
    const monoW = -100
    const smoothW = -40
    const cornerW = 2500
    const posW = 40
    return empties * emptiesW + Math.log2(maxT || 1) * maxTW + positional * posW + corner * cornerW + mono * monoW + smooth * smoothW + scoreGain * 1
  }

  // Expectimax search (player node = true, chance node = false)
  function expectimax(b: number[][], depth: number, player: boolean): number {
    const key = JSON.stringify(b) + '|' + depth + '|' + (player ? 'p' : 'c')
    if (transposition.has(key)) return transposition.get(key) as number
    if (depth === 0) {
      const v = heuristic(b)
      transposition.set(key, v)
      return v
    }
    const dirs: Direction[] = ['up', 'down', 'left', 'right']
    if (player) {
      let best = -Infinity
      for (const d of dirs) {
        const res = simulateMoveOnBoard(b, d)
        if (!res.moved) continue
        const val = expectimax(res.board, depth - 1, false) + res.scoreGain
        if (val > best) best = val
      }
      const out = best === -Infinity ? heuristic(b) : best
      transposition.set(key, out)
      return out
    } else {
      const empties = getEmptyCells(b)
      if (empties.length === 0) {
        const v = heuristic(b)
        transposition.set(key, v)
        return v
      }
      let total = 0
      const p2 = 0.9
      const p4 = 0.1
      // sample if too many empties to reduce branching
      const sample = empties.length > 6 ? empties.slice(0, 6) : empties
      for (const cell of sample) {
        const b2 = cloneBoardArray(b)
        b2[cell.r][cell.c] = 2
        const v2 = expectimax(b2, depth - 1, true)
        const b4 = cloneBoardArray(b)
        b4[cell.r][cell.c] = 4
        const v4 = expectimax(b4, depth - 1, true)
        total += p2 * v2 + p4 * v4
      }
      const out = total / sample.length
      transposition.set(key, out)
      return out
    }
  }

  function chooseBestMove(): Direction | null {
    const dirs: Direction[] = ['up', 'down', 'left', 'right']
    let bestDir: Direction | null = null
    let bestVal = -Infinity
    const empties = countEmpty(board.value)
    // adaptive depth (deeper when crowded)
    let depth: number
    if (empties >= 8) depth = 2
    else if (empties >= 5) depth = 3
    else if (empties >= 2) depth = 4
    else depth = 5
    transposition.clear()
    for (const d of dirs) {
      const res = simulateMoveOnBoard(board.value.map((r) => r.slice()), d)
      if (!res.moved) continue
      const val = expectimax(res.board, depth - 1, false) + res.scoreGain
      if (val > bestVal) {
        bestVal = val
        bestDir = d
      }
    }
    return bestDir
  }

  function autoPlayStep() {
    if (gameOver.value) {
      autoPlayStop()
      return
    }
    const best = chooseBestMove()
    if (best) {
      move(best)
    } else {
      autoPlayStop()
    }
  }

  function autoPlayStart(delay = 200) {
    if (isAutoPlaying.value) return
    isAutoPlaying.value = true
    autoPlayDelay = delay
    autoPlayTimer = window.setInterval(autoPlayStep, autoPlayDelay)
  }

  function autoPlayStop() {
    if (autoPlayTimer !== null) {
      clearInterval(autoPlayTimer)
      autoPlayTimer = null
    }
    isAutoPlaying.value = false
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
    getTextClass,
    isAutoPlaying,
    autoPlayStart,
    autoPlayStop
  }
}
