import { useEffect, useRef, useState } from 'react'
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { bookArt, pictureBooks, type PictureBook } from '@/data/worlds/books'
import { useAuth } from '@/hooks/useAuth'
import { useTranslation } from '@/hooks/useTranslation'
import type { Locale } from '@/lib/translations'
import './PictureBooks.css'

const shelf = '/today/worlds'
const adultShelf = `${shelf}?collection=after-hours`
const meaningPacks = import.meta.glob<Record<string, string[]>>('../data/worlds/meanings/*.json', { import: 'default' })

function readBookmark(key: string, total: number) {
  try {
    const page = Number(localStorage.getItem(key))
    return Number.isInteger(page) && page >= 0 && page < total ? page : 0
  } catch { return 0 }
}

function PageMeaning({ book, page, locale }: { book: PictureBook; page: number; locale: Locale }) {
  const { t } = useTranslation()
  const [text, setText] = useState<string>()
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let current = true
    const load = meaningPacks[`../data/worlds/meanings/${locale}.json`]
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
  }, [book.id, page, locale, attempt])
  if (failed) return <button onClick={() => { setFailed(false); setAttempt(attempt + 1) }}>{t('common.retry')}</button>
  return <p className="worlds-meaning" lang={locale} role="status">{text ?? t('common.loading')}</p>
}

function MissingWord({ book }: { book: PictureBook }) {
  const { t, locale } = useTranslation()
  const [answer, setAnswer] = useState('')
  const [bankOpen, setBankOpen] = useState(false)
  const [result, setResult] = useState<'idle' | 'retry' | 'correct' | 'revealed'>('idle')
  const input = useRef<HTMLInputElement>(null)
  const composing = useRef(false)
  const done = result === 'correct' || result === 'revealed'
  const lastLine = book.pages[book.pages.length - 1]
  const [before, after] = lastLine.split(book.missingWord)
  const normalize = (value: string) => value.normalize('NFKC').trim().toLocaleLowerCase(book.target)
  function check(value: string) {
    setResult(normalize(value) === normalize(book.missingWord) ? 'correct' : 'retry')
  }
  useEffect(() => { input.current?.focus({ preventScroll: true }) }, [])
  return (
    <section className="worlds-practice">
      <h2>{t('worlds.prompt')}</h2>
      <p className="worlds-passage" id="worlds-cloze" lang={book.target}>
        {before}<strong>{done ? book.missingWord : <>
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
        {bankOpen && <div className="worlds-actions" lang={book.target}>{book.choices.map(choice =>
          <button key={choice} onClick={() => { setAnswer(choice); check(choice) }}>{choice}</button>
        )}</div>}
      </>}
      <p role="status">{result === 'retry' && t('worlds.try')}{result === 'correct' && t('today.practice.correct')}
        {result === 'revealed' && t('worlds.revealed', { word: book.missingWord })}</p>
    </section>
  )
}

function Illustration({ book, page }: { book: PictureBook; page: number }) {
  const { t } = useTranslation()
  const [original, setOriginal] = useState(false)
  const [failed, setFailed] = useState(false)
  if (!book.study || page !== 2) {
    return <img className="worlds-panel" src={bookArt(book, page + 1)} width="640" height="640" alt="" />
  }
  return <figure className="worlds-study">
    <img key={original ? 'original' : 'companion'} id="worlds-print" className="worlds-panel" src={bookArt(book, original ? 'study' : page + 1)}
      alt={original ? t(`worlds.art.${book.id}`) : ''} width="640" height="640"
      onError={original ? () => { setOriginal(false); setFailed(true) } : undefined} />
    <figcaption>
      {original && <span>NUDECUDE · <cite lang="en">{book.study.title}</cite></span>}
      <button type="button" aria-controls="worlds-print" onClick={() => { setFailed(false); setOriginal(!original) }}>
        {original ? t('worlds.coverStudy') : failed ? t('common.retry') : t('worlds.showStudy')}
      </button>
      {failed && <span role="status">{t('worlds.artFailed')}</span>}
      <span className="sr-only" role="status" aria-atomic="true">{original ? t(`worlds.art.${book.id}`) : ''}</span>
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
          <p ref={heading} tabIndex={-1} className="worlds-count">{t('worlds.page', { page: page + 1, total: book.pages.length })}</p>
          {practice ? <MissingWord book={book} /> : <>
            <p className="worlds-passage" lang={book.target}>{book.pages[page]}</p>
            {locale !== book.target && <>
              <button className="worlds-meaning-toggle" aria-expanded={meaningOpen} onClick={() => setMeaningOpen(!meaningOpen)}>
                {t('worlds.meaning')}
              </button>
              {meaningOpen && <PageMeaning key={`${page}-${locale}`} book={book} page={page} locale={locale} />}
            </>}
          </>}
          <div className="worlds-actions worlds-turn">
            {page > 0 && <button aria-label={t('worlds.previous')} onClick={() => go(page - 1)}><ChevronLeft aria-hidden="true" /></button>}
            {!last && <button className="worlds-primary" onClick={() => go(page + 1)}>{t('worlds.next')} <ChevronRight aria-hidden="true" /></button>}
            {last && !practice && <button className="worlds-primary" onClick={() => { setMeaningOpen(false); setPractice(true) }}>{t('worlds.recall')}</button>}
            {last && <button onClick={() => go(0)}>{t('worlds.reread')}</button>}
          </div>
        </div>
      </div>
    </article>
  )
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
  const bookmark = `lingwave.worlds.v1.${user?.id ?? 'guest'}.${selected?.id}`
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
        {adult && <p className="worlds-intro">{t('worlds.afterIntro')}</p>}
        <ul className="worlds-shelf">{pictureBooks.filter(book => !!book.study === adult).map(book => <li key={book.id}>
          <Link to={`${shelf}/${book.id}`}>
            <img src={bookArt(book, 'cover')} width="192" height="192" alt="" loading="lazy" />
            <span className="worlds-language">{t(`today.language.${book.language}`)}{book.study && ` · ${book.study.level}`}</span>
            <strong lang={book.target}>{book.title}</strong>
          </Link>
        </li>)}</ul>
      </>}
    </main>
  )
}
