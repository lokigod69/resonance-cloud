import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { bookArt, pictureBooks, practiceForPage } from '../src/data/worlds/books'
import { LANGUAGE_TO_LOCALE } from '../src/lib/translations'

const locales = new Set(Object.values(LANGUAGE_TO_LOCALE))
const ids = pictureBooks.map(book => book.id)
assert.equal(new Set(ids).size, ids.length, 'Book IDs must be unique')
const adultBooks = pictureBooks.filter(book => book.study)
// SHA-256 values from the publisher's Beyond the Frame exhibition catalog.
const publishedPortraits: Record<string, string> = {
  'red-circle': '9da6c5373f0b41030f781935389f59d95c87f627f09f949c941591cf12a6ae77',
  'clay-cup': '00892b6b7f67f873252d071e408cf601ae0d7122b49ae9718edf953b843dac65',
  'green-water': 'e8c467d16e3c38843efa366cc1c2b4dde748e57906b773b5d3378b9288e247ba',
  'clay-spiral': '36bffa964b1b53e2048cdf5edd75b28eb924577fb72d94df59b0a47b196dd987',
  'wind-sheet': '66467391e4781818aa76a4b288edfbee4706d70fe3f25dbd4af9a6a3c3d3cabb',
  'uninvited-cat': 'c135ba03dad4445512ea748226eee467904f94205d77d6574e1ee5db7a3d011b',
  'window-chair': '8dbf91ceb31c6ce5518627d1a187ee085a73b024649362edea676e39629e6946',
  'last-ball': '2c909e8c9f06f351d878be36689767c595e7830a84e26fbb481b8935bb2febb0',
  'brass-echo': '9f9e2521fcfed8b0b997cd3188d81e72a91e6d92277543aa90b12d07bdb3e2f0',
  'paper-lamp': '34cd3d2ba4496ec49782aa360f2ec5baaad88079d7f71de7338ec3b300051aef',
  'leaf-bed': '0d9fe580dfca3322a40504dbe7900b8eef78bdfc05e986fcf9e08c5d38100784',
  'one-count': 'aee6ad01562374b3782316081e998c691d6aa6556160a308302c33c433fd71ce',
  'red-mask': 'c5d4b0d0e8df397519465bc098cbc9dbcabe6192c8b512b983059bd1ecd2316f',
  'bike-bell': 'b8f660f980b60dc28744979c3e121a58fdc2f7779e09340f10f7135d12905fef',
  'red-rail': '4f5041df391f7921a6573b0b5279ba5260a5b5b9c5c095622cc7c88d167e9bf3',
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
assert.equal(adultBooks.length, 20)
assert.equal(new Set(Object.values(publishedPortraits)).size, 20)
for (const lang of ['de', 'es', 'fr', 'ko', 'ru']) {
  assert.deepEqual(adultBooks.filter(book => book.target === lang).map(book => book.study!.level).sort(), ['A1', 'A2', 'B1', 'B2'], lang)
}
const beginners = adultBooks.filter(book => book.study!.level === 'A1')
const koreanStarter = beginners.find(book => book.target === 'ko')!
assert.equal(koreanStarter.reading?.length, 4)
assert.ok(koreanStarter.pages.every(line => line.split(/\s+/u).length <= 3))
for (const book of adultBooks) {
  assert.equal(book.pages.length, 4)
  book.pages.forEach((page, index) => {
    const exercise = practiceForPage(book, index)
    assert.ok(exercise, book.id)
    assert.equal(page.split(exercise.missingWord).length, 2, book.id)
    assert.equal(new Set(exercise.choices).size, 3, book.id)
    assert.ok(exercise.choices.includes(exercise.missingWord), book.id)
  })
}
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
  const scenes: Record<string, string[]> = JSON.parse(readFileSync(`src/data/worlds/scenes/${locale}.json`, 'utf8'))
  assert.deepEqual(Object.keys(scenes).sort(), beginners.map(book => book.id).sort())
  for (const book of beginners) {
    assert.equal(scenes[book.id].length, 4)
    assert.ok(scenes[book.id].every(line => line.trim()))
  }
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
