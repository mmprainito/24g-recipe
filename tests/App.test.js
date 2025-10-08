import { mount } from '@vue/test-utils'
import { describe, it, expect, beforeAll, vi } from 'vitest'
import flushPromises from 'flush-promises'
import App from '../src/App.vue'

describe('App.vue', () => {

  beforeAll(() => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve({
            drinks: [
              {
                id: 1,
                name: 'Boozy Hot Chocolate',
                images: {
                  front: 'https://via.placeholder.com/150?text=Front',
                  back: 'https://via.placeholder.com/150?text=Back',
                },
              },
            ],
          }),
      })
    )
  })

  it('renders header text', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Welcome Holiday Text')
  })

  it('renders drink cards', async () => {
    const wrapper = mount(App)

    await flushPromises()

    const cards = wrapper.findAll('.drink-card')
    expect(cards).toHaveLength(1)
  })
})