import { mount } from '@vue/test-utils'
import App from '../src/App.vue'

describe('App.vue', () => {
  it('renders header text', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Welcome Holiday Text')
  })
})