import { useEffect, useRef, useState } from 'react'
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { bookArt, pictureBooks, practiceForPage, type PictureBook, type WordPractice } from '@/data/worlds/books'
import { useAuth } from '@/hooks/useAuth'
import { useTranslation } from '@/hooks/useTranslation'
import { LANGUAGE_TO_LOCALE, type Locale } from '@/lib/translations'
import './PictureBooks.css'

const shelf = '/today/worlds'
const adultShelf = `${shelf}?collection=after-hours`
const meaningPacks = import.meta.glob<Record<string, string[]>>('../data/worlds/meanings/*.json', { import: 'default' })
const scenePacks = import.meta.glob<Record<string, string[]>>('../data/worlds/scenes/*.json', { import: 'default' })
const localeLanguage = Object.fromEntries(Object.entries(LANGUAGE_TO_LOCALE).map(([name, code]) => [code, name]))

function readBookmark(key: string, total: number) {
  try {
    const page = Number(localStorage.getItem(key))
    return Number.isInteger(page) && page >= 0 && page < total ? page : 0
  } catch { return 0 }
}

function PageText({ book, page, locale, scene = false }: { book: PictureBook; page: number; locale: Locale; scene?: boolean }) {
  const { t } = useTranslation()
  const [text, setText] = useState<string>()
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let current = true
    const load = scene ? scenePacks[`../data/worlds/scenes/${locale}.json`] : meaningPacks[`../data/worlds/meanings/${locale}.json`]
    async function read() {
      try {
        const value = (await load())[book.id]?.[page]
        if (!value) throw new Error('Missing story meaning')
        if (current) setText(value)
      } catch {
        if (current) setFailed(true)
      }
    }
    void read()
    return () => { current = false }
  }, [book.id, page, locale, scene, attempt])
  if (failed) return <button onClick={() => { setFailed(false); setAttempt(attempt + 1) }}>{t('common.retry')}</button>
  return <p className={scene ? 'worlds-scene' : 'worlds-meaning'} lang={locale} role="status">{text ?? t('common.loading')}</p>
}

function MissingWord({ book, page, exercise }: { book: PictureBook; page: number; exercise: WordPractice }) {
  const { t, locale } = useTranslation()
  const [answer, setAnswer] = useState('')
  const beginner = book.study?.level === 'A1'
  const [bankOpen, setBankOpen] = useState(beginner)
  const [result, setResult] = useState<'idle' | 'retry' | 'correct' | 'revealed'>('idle')
  const input = useRef<HTMLInputElement>(null)
  const prompt = useRef<HTMLHeadingElement>(null)
  const composing = useRef(false)
  const done = result === 'correct' || result === 'revealed'
  const [before, after] = book.pages[page].split(exercise.missingWord)
  const normalize = (value: string) => value.normalize('NFKC').trim().toLocaleLowerCase(book.target)
  function check(value: string) {
    setResult(normalize(value) === normalize(exercise.missingWord) ? 'correct' : 'retry')
  }
  useEffect(() => {
    const firstControl = beginner ? prompt.current : input.current
    firstControl?.focus({ preventScroll: true })
  }, [beginner])
  return (
    <section className="worlds-practice">
      <h2 ref={prompt} tabIndex={-1}>{t('worlds.prompt')}</h2>
      {beginner && locale !== book.target && <PageText key={locale} book={book} page={page} locale={locale} />}
      <p className="worlds-passage" id="worlds-cloze" lang={book.target}>
        {before}<strong>{done ? exercise.missingWord : <>
          <span aria-hidden="true">＿＿＿</span>
          <span className="sr-only" lang={locale}>{t('worlds.blank')}</span>
        </>}</strong>{after}
      </p>
      {!done && <>
        <form onSubmit={event => { event.preventDefault(); if (!composing.current) check(answer) }}>
          <input aria-label={t('worlds.prompt')} aria-describedby="worlds-cloze" ref={input} lang={book.target} value={answer}
            autoCapitalize="off" autoComplete="off" spellCheck={false}
            onCompositionStart={() => { composing.current = true }} onCompositionEnd={() => { composing.current = false }}
            onKeyDown={event => { if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault() }}
            onChange={event => { setAnswer(event.target.value); setResult('idle') }} />
          <button className="worlds-primary" disabled={!answer.trim()}>{t('worlds.check')}</button>
        </form>
        <div className="worlds-actions">
          <button aria-expanded={bankOpen} onClick={() => setBankOpen(!bankOpen)}>{t('worlds.bank')}</button>
          <button onClick={() => setResult('revealed')}>{t('worlds.reveal')}</button>
        </div>
        {bankOpen && <div className="worlds-actions" lang={book.target}>{exercise.choices.map(choice =>
          <button key={choice} onClick={() => { setAnswer(choice); check(choice) }}>{choice}</button>
        )}</div>}
      </>}
      <p role="status">{result === 'retry' && t('worlds.try')}{result === 'correct' && t('today.practice.correct')}
        {result === 'revealed' && t('worlds.revealed', { word: exercise.missingWord })}</p>
    </section>
  )
}

function Illustration({ book, page }: { book: PictureBook; page: number }) {
  const { t } = useTranslation()
  const [failed, setFailed] = useState(false)
  if (!book.study || page !== book.pages.length - 1) {
    return <img className="worlds-panel" src={bookArt(book, page + 1)} width="640" height="640" alt="" />
  }
  return <figure className="worlds-study">
    {failed ? <div className="worlds-art-error" role="status">
      <p>{t('worlds.artFailed')}</p>
      <button type="button" onClick={() => setFailed(false)}>{t('common.retry')}</button>
    </div> : <img className="worlds-panel" src={bookArt(book, page + 1)} width="640" height="640"
      alt={t(`worlds.art.${book.id}`)} onError={() => setFailed(true)} />}
    <figcaption>
      <span>NUDECUDE · <cite lang="en">{book.study.title}</cite></span>
    </figcaption>
  </figure>
}

function Reader({ book, bookmark }: { book: PictureBook; bookmark: string }) {
  const { t, locale } = useTranslation()
  const [page, setPage] = useState(() => readBookmark(bookmark, book.pages.length))
  const [practice, setPractice] = useState(false)
  const [meaningOpen, setMeaningOpen] = useState(false)
  const heading = useRef<HTMLParagraphElement>(null)
  const last = page === book.pages.length - 1
  const exercise = practiceForPage(book, page)
  function go(next: number) {
    setPage(next)
    setPractice(false)
    setMeaningOpen(false)
    try { localStorage.setItem(bookmark, String(next)) } catch { /* Keep reading without a bookmark. */ }
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    })
  }
  return (
    <article className="worlds-reader">
      <header>
        <span className="worlds-language">{t(`today.language.${book.language}`)}{book.study && ` · ${book.study.level}`}</span>
        {practice ? <h1>{t('worlds.recall')}</h1> : <h1 lang={book.target}>{book.title}</h1>}
      </header>
      <div className="worlds-spread">
        {!practice && <Illustration key={page} book={book} page={page} />}
        <div className="worlds-copy">
          <p ref={heading} tabIndex={-1} className="worlds-count">
            {t('worlds.page', { page: page + 1, total: book.pages.length })}
            {book.study && last && !practice && <span className="sr-only">. {t(`worlds.art.${book.id}`)}</span>}
          </p>
          {practice && exercise ? <MissingWord book={book} page={page} exercise={exercise} /> : <>
            {book.study?.level === 'A1' && <PageText key={`scene-${page}-${locale}`} book={book} page={page} locale={locale} scene />}
            <p className="worlds-passage" lang={book.target}>{book.pages[page]}</p>
            {book.reading && <p className="worlds-reading" lang={`${book.target}-Latn`}>{book.reading[page]}</p>}
            {locale !== book.target && <>
              <button className="worlds-meaning-toggle" aria-expanded={meaningOpen} onClick={() => setMeaningOpen(!meaningOpen)}>
                {t(meaningOpen ? 'worlds.hideMeaning' : 'worlds.meaning', { language: t(`today.language.${localeLanguage[locale]}`) })}
              </button>
              {meaningOpen && <PageText key={`${page}-${locale}`} book={book} page={page} locale={locale} />}
            </>}
          </>}
          <div className="worlds-actions worlds-turn">
            {practice && <button onClick={() => go(page)}>{t('worlds.backToPage')}</button>}
            {!practice && page > 0 && <button aria-label={t('worlds.previous')} onClick={() => go(page - 1)}><ChevronLeft aria-hidden="true" /></button>}
            {!last && <button className="worlds-primary" onClick={() => go(page + 1)}>
              {book.study && page === book.pages.length - 2 ? t('worlds.finalPortrait') : t('worlds.next')} <ChevronRight aria-hidden="true" />
            </button>}
            {exercise && !practice && <button className={last ? 'worlds-primary worlds-recall' : 'worlds-recall'} onClick={() => { setMeaningOpen(false); setPractice(true) }}>{t('worlds.recall')}</button>}
            {last && <button onClick={() => go(0)}>{t('worlds.reread')}</button>}
          </div>
        </div>
      </div>
    </article>
  )
}

function BookList({ books, grouped = false }: { books: PictureBook[]; grouped?: boolean }) {
  const { t } = useTranslation()
  return <ul className="worlds-shelf">{books.map(book => <li key={book.id}>
    <Link to={`${shelf}/${book.id}`}>
      <img src={bookArt(book, 'cover')} width="192" height="192" alt="" loading="lazy" />
      <span className="worlds-language">{grouped ? book.study?.level : t(`today.language.${book.language}`)}</span>
      <strong lang={book.target}>{book.title}</strong>
    </Link>
  </li>)}</ul>
}

const adultLanguages = ['Korean', 'German', 'Spanish', 'Russian', 'French']

function GradedShelf() {
  const { t } = useTranslation()
  return <>
    <p className="worlds-intro">{t('worlds.afterIntro')}</p>
    <nav className="worlds-jump" aria-label={t('worlds.afterHours')}>
      {adultLanguages.map(language => <a key={language} href={`#worlds-${LANGUAGE_TO_LOCALE[language]}`}>{t(`today.language.${language}`)}</a>)}
    </nav>
    {adultLanguages.map(language => {
      const books = pictureBooks.filter(book => book.study && book.language === language)
        .sort((a, b) => a.study!.level.localeCompare(b.study!.level))
      const id = `worlds-${LANGUAGE_TO_LOCALE[language]}`
      return <section className="worlds-course" key={language} aria-labelledby={id}>
        <h2 id={id} tabIndex={-1}>{t(`today.language.${language}`)}</h2>
        <BookList books={books} grouped />
      </section>
    })}
  </>
}

export default function PictureBooks() {
  const { bookId } = useParams()
  const [params] = useSearchParams()
  const { user } = useAuth()
  const { t } = useTranslation()
  const selected = pictureBooks.find(book => book.id === bookId)
  const adult = selected ? !!selected.study : params.get('collection') === 'after-hours'
  const starter = !adult && pictureBooks.find(book => !book.study && book.language === params.get('language'))
  if (!bookId && starter) return <Navigate replace to={`${shelf}/${starter.id}`} />
  if (bookId && !selected) return <Navigate replace to={shelf} />
  const edition = selected?.study ? 'v2' : 'v1'
  const bookmark = `lingwave.worlds.${edition}.${user?.id ?? 'guest'}.${selected?.id}`
  return (
    <main className={`worlds-shell${adult ? ' worlds-after-hours' : ''}`}>
      <nav className="worlds-nav">
        <Link to="/today"><ChevronLeft aria-hidden="true" />{t('nav.today')}</Link>
        {selected && <Link to={adult ? adultShelf : shelf}><BookOpen aria-hidden="true" />{adult ? t('worlds.afterHours') : t('worlds.shelf')}</Link>}
      </nav>
      {selected ? <Reader key={bookmark} book={selected} bookmark={bookmark} /> : <>
        <div className="worlds-collections">
          <Link to={shelf} aria-current={!adult ? 'page' : undefined}>{t('worlds.firstStories')}</Link>
          <Link to={adultShelf} aria-current={adult ? 'page' : undefined}>{t('worlds.afterHours')}</Link>
        </div>
        <h1>{adult ? t('worlds.afterHours') : t('worlds.shelf')}</h1>
        {adult ? <GradedShelf /> : <BookList books={pictureBooks.filter(book => !book.study)} />}
      </>}
    </main>
  )
}
