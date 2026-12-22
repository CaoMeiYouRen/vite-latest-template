import { describe, expect, it } from 'vitest'
import store from './index'

describe('store', () => {
    it('creates a pinia instance', () => {
        expect(store).toBeDefined()
        expect(store.install).toBeTypeOf('function')
    })
})
