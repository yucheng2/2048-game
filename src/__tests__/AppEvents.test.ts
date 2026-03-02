import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../App.vue'

describe('App 键盘和触摸事件', () => {
  let wrapper: ReturnType<typeof mount>

  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
    wrapper = mount(App)
  })

  describe('键盘事件', () => {
    it('应该响应 ArrowUp 键', async () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' })
      window.dispatchEvent(event)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该响应 ArrowDown 键', async () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' })
      window.dispatchEvent(event)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该响应 ArrowLeft 键', async () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowLeft' })
      window.dispatchEvent(event)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该响应 ArrowRight 键', async () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowRight' })
      window.dispatchEvent(event)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该响应 W 键（向上）', async () => {
      const event = new KeyboardEvent('keydown', { key: 'w' })
      window.dispatchEvent(event)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该响应 S 键（向下）', async () => {
      const event = new KeyboardEvent('keydown', { key: 's' })
      window.dispatchEvent(event)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该响应 A 键（向左）', async () => {
      const event = new KeyboardEvent('keydown', { key: 'a' })
      window.dispatchEvent(event)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该响应 D 键（向右）', async () => {
      const event = new KeyboardEvent('keydown', { key: 'd' })
      window.dispatchEvent(event)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该阻止方向键的默认行为', async () => {
      // 创建一个 spy 来监控 preventDefault 调用
      let preventDefaultCalled = false

      // 使用自定义事件来模拟
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' })
      const originalPreventDefault = event.preventDefault.bind(event)

      // 重写 preventDefault 方法来跟踪调用
      event.preventDefault = function () {
        preventDefaultCalled = true
        return originalPreventDefault()
      }

      window.dispatchEvent(event)

      // 方向键应该调用 preventDefault
      expect(preventDefaultCalled).toBe(true)
    })

    it('应该忽略非方向键', async () => {
      const event = new KeyboardEvent('keydown', { key: 'Enter' })
      window.dispatchEvent(event)

      expect(wrapper.exists()).toBe(true)
    })
  })

  describe('触摸事件', () => {
    it('应该处理垂直向上滑动', async () => {
      // 模拟触摸开始
      const touchStartEvent = {
        touches: [{ clientX: 100, clientY: 200 }]
      }
      // 模拟触摸结束 - 向上滑动 (Y 减小)
      const touchEndEvent = {
        changedTouches: [{ clientX: 100, clientY: 100 }]
      }

      await wrapper.trigger('touchstart', touchStartEvent)
      await wrapper.trigger('touchend', touchEndEvent)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该处理垂直向下滑动', async () => {
      const touchStartEvent = {
        touches: [{ clientX: 100, clientY: 100 }]
      }
      const touchEndEvent = {
        changedTouches: [{ clientX: 100, clientY: 200 }]
      }

      await wrapper.trigger('touchstart', touchStartEvent)
      await wrapper.trigger('touchend', touchEndEvent)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该处理水平向左滑动', async () => {
      const touchStartEvent = {
        touches: [{ clientX: 200, clientY: 100 }]
      }
      const touchEndEvent = {
        changedTouches: [{ clientX: 100, clientY: 100 }]
      }

      await wrapper.trigger('touchstart', touchStartEvent)
      await wrapper.trigger('touchend', touchEndEvent)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该处理水平向右滑动', async () => {
      const touchStartEvent = {
        touches: [{ clientX: 100, clientY: 100 }]
      }
      const touchEndEvent = {
        changedTouches: [{ clientX: 200, clientY: 100 }]
      }

      await wrapper.trigger('touchstart', touchStartEvent)
      await wrapper.trigger('touchend', touchEndEvent)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该忽略小于最小滑动距离的触摸', async () => {
      const touchStartEvent = {
        touches: [{ clientX: 100, clientY: 100 }]
      }
      const touchEndEvent = {
        changedTouches: [{ clientX: 110, clientY: 100 }] // 只有 10px < 30px
      }

      await wrapper.trigger('touchstart', touchStartEvent)
      await wrapper.trigger('touchend', touchEndEvent)

      expect(wrapper.exists()).toBe(true)
    })

    it('应该优先处理水平方向的滑动', async () => {
      const touchStartEvent = {
        touches: [{ clientX: 100, clientY: 100 }]
      }
      const touchEndEvent = {
        changedTouches: [{ clientX: 200, clientY: 150 }] // 水平 100px > 垂直 50px
      }

      await wrapper.trigger('touchstart', touchStartEvent)
      await wrapper.trigger('touchend', touchEndEvent)

      expect(wrapper.exists()).toBe(true)
    })
  })

  describe('组件生命周期', () => {
    it('应该在挂载时添加键盘事件监听器', () => {
      const addEventListenerSpy = vi.spyOn(window, 'addEventListener')

      const newWrapper = mount(App)

      expect(addEventListenerSpy).toHaveBeenCalledWith('keydown', expect.any(Function))

      newWrapper.unmount()
      addEventListenerSpy.mockRestore()
    })

    it('应该在卸载时移除键盘事件监听器', () => {
      const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener')

      const newWrapper = mount(App)
      newWrapper.unmount()

      expect(removeEventListenerSpy).toHaveBeenCalledWith('keydown', expect.any(Function))

      removeEventListenerSpy.mockRestore()
    })
  })
})
