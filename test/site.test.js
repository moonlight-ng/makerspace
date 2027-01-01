import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')

test('current pages stay on the public site and do not ship in-app booking', async () => {
    const [home, contact, makerspace, notFound] = await Promise.all([
        read('index.html'),
        read('pages/contact/index.html'),
        read('pages/makerspace/index.html'),
        read('404.html'),
    ])

    assert.match(home, /Makerspace is a shared workshop for creators/)
    assert.match(home, /https:\/\/paystack\.shop\/1616makerspace/)
    assert.match(contact, /makerspace@16by16\.co/)
    assert.match(makerspace, /https:\/\/paystack\.shop\/1616makerspace/)
    assert.match(notFound, /Page not found/)

    for (const html of [home, contact, makerspace, notFound]) {
        assert.doesNotMatch(html, /booking-calendar\.js|\/api\/bookings|\/payment-complete\/|\/studio\//)
    }
})
