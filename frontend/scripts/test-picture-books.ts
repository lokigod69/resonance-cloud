import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { bookArt, pictureBooks } from '../src/data/worlds/books'
import { LANGUAGE_TO_LOCALE } from '../src/lib/translations'

const locales = new Set(Object.values(LANGUAGE_TO_LOCALE))
const ids = pictureBooks.map(book => book.id)
assert.equal(new Set(ids).size, ids.length, 'Book IDs must be unique')
const adultBooks = pictureBooks.filter(book => book.study)
// SHA-256 values from the publisher's Beyond the Frame exhibition catalog.
const publishedPortraits: Record<string, string> = {
  'two-seats': '37254d8558d4e44ac76d57247a3010e9f297ae59df4b40abaad6c9d17533a416',
  'under-the-awning': '2c99b892dcd45db21ca31078e3b97c05f5c29c83e3f020d373e7e54bb8082930',
  'one-more-track': '00b7a701ad321b5b240a2fb8454576801631aa954c8ec6dafbead85e2da818e3',
  'half-a-stop': '799956495f0861b2ef144626ea650a8a33949ee38b445543b2290d7b9acf82d5',
  'tide-table': 'd7f45fd81a981eb6023b2e4afb64b079d63eaa70c6dfeaf16b721d8e0799b8e3',
}
for (const book of adultBooks) {
  const finalPage = readFileSync(`public${bookArt(book, book.pages.length)}`)
  assert.equal(createHash('sha256').update(finalPage).digest('hex'), publishedPortraits[book.id], book.id)
}
assert.deepEqual(adultBooks.map(book => book.target).sort(), ['de', 'es', 'fr', 'ko', 'ru'])
assert.equal(pictureBooks.length - adultBooks.length, 10)
for (const book of pictureBooks) {
  assert.equal(book.target, LANGUAGE_TO_LOCALE[book.language], book.id)
  assert.ok(book.pages.length >= 2 && book.pages.every(page => page.trim()), book.id)
  assert.ok(book.missingWord.trim() && book.choices.includes(book.missingWord), book.id)
  assert.equal(book.choices.length, new Set(book.choices).size, book.id)
  assert.equal(book.pages.at(-1)!.split(book.missingWord).length, 2, `${book.id}: one exact blank`)
  if (book.study) assert.ok(bookArt(book, book.pages.length).endsWith('-study.webp'), `${book.id}: the last page is the nude portrait`)
  for (const suffix of ['cover', ...book.pages.map((_, i) => i + 1)]) {
    const path = `public${bookArt(book, suffix)}`
    assert.ok(existsSync(path), path)
    const bytes = readFileSync(path)
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', path)
  }
}
for (const locale of locales) {
  const meanings: Record<string, string[]> = JSON.parse(readFileSync(`src/data/worlds/meanings/${locale}.json`, 'utf8'))
  assert.deepEqual(Object.keys(meanings).sort(), [...ids].sort(), locale)
  for (const book of pictureBooks) {
    const pages = meanings[book.id]
    assert.equal(pages.length, book.pages.length, `${locale}/${book.id}`)
    assert.ok(pages.every(page => typeof page === 'string' && page.trim()), `${locale}/${book.id}`)
    if (book.target === locale) assert.deepEqual(pages, book.pages, book.id)
  }
}
console.log(`Validated ${ids.length} picture books and ${locales.size} meaning editions.`)
