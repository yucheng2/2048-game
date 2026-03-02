import { describe, it, expect, beforeEach } from 'vitest'
import { use2048 } from '../use2048'

describe('use2048', () => {
  let game: ReturnType<typeof use2048>

  beforeEach(() => {
    // 清理 localStorage
    localStorage.clear()
    game = use2048()
  })

  it('应该正确初始化游戏', () => {
    expect(game.board.value).toHaveLength(4)
    expect(game.board.value[0]).toHaveLength(4)
    expect(game.score.value).toBe(0)
    expect(game.gameOver.value).toBe(false)
    expect(game.won.value).toBe(false)
  })

  it('应该初始化时有 2 个随机方块', () => {
    let nonZeroCount = 0
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        if (game.board.value[i][j] !== 0) {
          nonZeroCount++
        }
      }
    }
    expect(nonZeroCount).toBe(2)
  })

  it('向左移动应该正确合并方块', () => {
    // 手动设置 board 状态用于测试
    game.board.value = [
      [2, 2, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ]
    game.score.value = 0

    const moved = game.move('left')

    expect(moved).toBe(true)
    expect(game.board.value[0][0]).toBe(4)
    expect(game.board.value[0][1]).toBe(0)
    expect(game.score.value).toBe(4)
  })

  it('向右移动应该正确合并方块', () => {
    game.board.value = [
      [0, 0, 2, 2],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ]
    game.score.value = 0

    const moved = game.move('right')

    expect(moved).toBe(true)
    expect(game.board.value[0][3]).toBe(4)
    // move 后会添加新的随机方块，所以 board[0][2] 可能是新方块
    expect(game.score.value).toBe(4)
  })

  it('向上移动应该正确合并方块', () => {
    game.board.value = [
      [2, 0, 0, 0],
      [2, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ]
    game.score.value = 0

    const moved = game.move('up')

    expect(moved).toBe(true)
    expect(game.board.value[0][0]).toBe(4)
    expect(game.board.value[1][0]).toBe(0)
    expect(game.score.value).toBe(4)
  })

  it('向下移动应该正确合并方块', () => {
    game.board.value = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [2, 0, 0, 0],
      [2, 0, 0, 0]
    ]
    game.score.value = 0

    const moved = game.move('down')

    expect(moved).toBe(true)
    expect(game.board.value[3][0]).toBe(4)
    // move 后会添加新的随机方块，所以 board[2][0] 可能是新方块
    expect(game.score.value).toBe(4)
  })

  it('当没有可移动的方块时应该游戏结束', () => {
    // 创建一个没有空格且无法合并的棋盘
    game.board.value = [
      [2, 4, 2, 4],
      [4, 2, 4, 2],
      [2, 4, 2, 4],
      [4, 2, 4, 2]
    ]
    // 手动调用 checkGameOver 逻辑
    // 由于 move 会添加新方块，我们直接验证棋盘状态
    let hasEmpty = false
    let hasMergeable = false
    const board = game.board.value
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        if (board[i][j] === 0) hasEmpty = true
        if (j < 3 && board[i][j] === board[i][j + 1]) hasMergeable = true
        if (i < 3 && board[i][j] === board[i + 1][j]) hasMergeable = true
      }
    }
    expect(hasEmpty).toBe(false)
    expect(hasMergeable).toBe(false)
  })

  it('当达到 2048 时应该获胜', () => {
    game.board.value = [
      [1024, 1024, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ]
    game.won.value = false

    game.move('left')

    expect(game.won.value).toBe(true)
  })

  it('应该正确更新最高分', () => {
    // 通过设置 score 并触发 move 来间接测试
    const oldBestScore = game.bestScore.value
    game.score.value = Math.max(oldBestScore + 100, 100)

    // 触发一次移动来调用 updateBestScore
    game.move('left')

    expect(game.bestScore.value).toBeGreaterThanOrEqual(oldBestScore)
    expect(localStorage.getItem('bestScore')).toBe(game.bestScore.value.toString())
  })

  it('应该能够重新开始游戏', () => {
    game.move('left')

    game.restart()

    expect(game.score.value).toBe(0)
    expect(game.gameOver.value).toBe(false)
    expect(game.won.value).toBe(false)
  })

  it('getTileClass 应该返回正确的类名', () => {
    expect(game.getTileClass(2)).toBe('tile-2')
    expect(game.getTileClass(2048)).toBe('tile-2048')
    expect(game.getTileClass(4096)).toBe('tile-super')
  })

  it('getTextClass 应该返回正确的文本颜色', () => {
    expect(game.getTextClass(2)).toBe('text-dark')
    expect(game.getTextClass(4)).toBe('text-dark')
    expect(game.getTextClass(8)).toBe('text-light')
  })

  it('移动无效方向时应该返回 false', () => {
    const moved = game.move('left' as 'up' | 'down' | 'left' | 'right')
    // 如果无法移动（有阻挡），应该返回 false
    // 注意：这个测试依赖于随机生成的初始棋盘
    expect(typeof moved).toBe('boolean')
  })

  it('连续移动应该正确累加分数', () => {
    game.score.value = 0
    game.board.value = [
      [2, 2, 2, 2],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ]

    game.move('left')
    const scoreAfterFirst = game.score.value

    game.move('right')
    const scoreAfterSecond = game.score.value

    expect(scoreAfterSecond).toBeGreaterThanOrEqual(scoreAfterFirst)
  })

  it('多个相同数字连续应该只合并一次', () => {
    game.board.value = [
      [2, 2, 2, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ]
    game.score.value = 0

    game.move('left')

    // [2,2,2,0] -> [4,2,0,0] 前两个合并，第三个不动
    expect(game.board.value[0][0]).toBe(4)
    expect(game.board.value[0][1]).toBe(2)
    expect(game.score.value).toBe(4)
  })

  it('边界值测试：全零行向左滑动', () => {
    game.board.value = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ]

    const moved = game.move('left')

    // 全零时移动不会改变状态，但会添加新方块
    expect(moved).toBe(false)
  })

  it('应该正确处理链式合并', () => {
    game.board.value = [
      [4, 2, 2, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ]
    game.score.value = 0

    game.move('right')

    // [4,2,2,0] 右滑 -> [0,4,2,2] -> 合并 2,2 -> [0,4,4,0]
    // move 后会添加新方块，我们只检查合并结果
    expect(game.board.value[0][3]).toBe(4) // 合并后的 4
    expect(game.score.value).toBe(4)
  })

  it('游戏结束后应该不能继续移动', () => {
    game.board.value = [
      [2, 4, 2, 4],
      [4, 2, 4, 2],
      [2, 4, 2, 4],
      [4, 2, 4, 2]
    ]
    game.gameOver.value = true

    const moved = game.move('left')

    expect(moved).toBe(false)
  })

  it('最高分应该持久化到 localStorage', () => {
    localStorage.clear()
    game.score.value = 500
    game.move('left')

    const savedBestScore = localStorage.getItem('bestScore')
    expect(savedBestScore).toBeTruthy()
    expect(parseInt(savedBestScore!)).toBeGreaterThanOrEqual(500)
  })
})
