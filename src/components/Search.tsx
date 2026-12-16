'use client'
import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import Link from 'next/link'
import { createPortal } from 'react-dom'
import { SEARCH_PAGES } from '@/lib/search-pages'
import { searchSite, safeSearchTerm, type SearchResult } from '@/lib/site-search'
import { trackConversion } from '@/lib/analytics'

const CATEGORY_COLOURS: Record<string, string> = {
  Service: 'text-teal',
  Tool: 'text-emerald-400',
  Page: 'text-white/70',
  Article: 'text-violet-400',
  'Case study': 'text-teal',
  Video: 'text-teal',
  Catalogue: 'text-teal',
}

function highlight(text: string, query: string) {
  if (!query.trim()) return text
  const idx = text.toLowerCase().indexOf(query.toLowerCase())
  if (idx === -1) return text
  return (
    <>
      {text.slice(0, idx)}
      <mark style={{ background: 'rgba(0,181,165,0.22)', color: '#9FF3EA', borderRadius: '2px', padding: '0 1px' }}>
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  )
}

export default function Search({ compact = false, showShortcut = true, onOpen, focusReturnRef }: { compact?: boolean; showShortcut?: boolean; onOpen?: () => void; focusReturnRef?: React.RefObject<HTMLButtonElement | null> }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  const [items, setItems] = useState<SearchResult[]>(SEARCH_PAGES)
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState(false)
  const [limit, setLimit] = useState(10)
  const loaded = useRef(false)
  const recorded = useRef(new Set<string>())
  const matches = useMemo(() => searchSite(items, query), [items, query])
  const results = matches.slice(0, limit)

  const loadIndex = useCallback(async () => {
    setLoading(true); setLoadError(false)
    try {
      const response = await fetch('/api/search-index')
      if (!response.ok) throw new Error('Search unavailable')
      const data = await response.json() as { items: SearchResult[] }
      if (!Array.isArray(data.items) || !data.items.length) throw new Error('Empty index')
      setItems(data.items); loaded.current = true
    } catch { setLoadError(true) }
    finally { setLoading(false) }
  }, [])
  useEffect(() => { if (open && !loaded.current) void loadIndex() }, [open, loadIndex])
  const recordSearch = useCallback(() => {
    const key = query.trim().toLowerCase()
    if (key.length < 2 || loading || loadError || recorded.current.has(key)) return
    recorded.current.add(key)
    trackConversion('view_search_results', { search_term: safeSearchTerm(query), result_count: matches.length, search_location: 'header' })
  }, [query, loading, loadError, matches.length])
  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(recordSearch, 1200)
    return () => window.clearTimeout(timer)
  }, [open, recordSearch])
  const recordSelection = useCallback((item: SearchResult, index: number) => {
    if (!query.trim()) return
    recordSearch()
    trackConversion('select_search_result', { search_term: safeSearchTerm(query), result_path: item.href, result_category: item.category, result_position: index + 1, search_location: 'header' })
  }, [query, recordSearch])

  const openSearch = useCallback(() => {
    onOpen?.()
    recorded.current.clear()
    setLimit(10)
    setOpen(true)
    setQuery('')
    setActive(0)
    setTimeout(() => inputRef.current?.focus(), 50)
  }, [onOpen])

  const closeSearch = useCallback(() => {
    setOpen(false)
    setQuery('')
    window.requestAnimationFrame(() => {
      if (focusReturnRef?.current) focusReturnRef.current.focus()
      else triggerRef.current?.focus()
    })
  }, [focusReturnRef])

  // Keyboard shortcut. Cmd/Ctrl + K
  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k' && (open || triggerRef.current?.getClientRects().length)) {
        if (!open && document.getElementById('site-search-title')) return
        e.preventDefault()
        if (open) closeSearch()
        else openSearch()
      }
      if (e.key === 'Escape' && open) closeSearch()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, openSearch, closeSearch])

  // Arrow key navigation
  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (!open) return
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>('button, input, a[href], [tabindex]:not([tabindex="-1"])')]
          .filter(element => !element.hasAttribute('disabled'))
        const first = focusable[0]
        const last = focusable.at(-1)
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
        if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
      }
      if (document.activeElement !== inputRef.current) return
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.max(0, Math.min(a + 1, results.length - 1))) }
      if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(a - 1, 0)) }
      if (e.key === 'Enter' && document.activeElement === inputRef.current && results[active]) {
        e.preventDefault()
        recordSelection(results[active], active)
        window.location.href = results[active].href
        closeSearch()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, active, results, closeSearch, recordSelection])

  // Scroll active item into view
  useEffect(() => {
    if (!listRef.current) return
    const el = listRef.current.children[active] as HTMLElement
    el?.scrollIntoView({ block: 'nearest' })
  }, [active])

  // Lock body scroll
  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [open])

  return (
    <>
      {/* Search trigger button. shown in nav */}
      <button
        ref={triggerRef}
        onClick={openSearch}
        aria-label="Search"
        className="site-search-trigger flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-transparent border-none cursor-pointer p-0 outline-none focus:outline-none"
        style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}
      >
        <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        {!compact && <span>Search</span>}
        {!compact && showShortcut && <kbd className="hidden lg:inline" style={{
          fontSize: '0.55rem', padding: '0.15rem 0.4rem', border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '3px', color: 'rgba(255,255,255,0.8)', fontFamily: 'inherit', letterSpacing: '0.05em'
        }}>⌘K</kbd>}
      </button>

      {/* Overlay */}
      {open && createPortal(
        <div
          className="fixed inset-0 z-[200] flex items-start justify-center"
          style={{ paddingTop: 'clamp(4rem,10vw,8rem)', background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
          onClick={e => { if (e.target === e.currentTarget) closeSearch() }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="site-search-title"
            className="w-full bg-near-black border border-white/10 shadow-2xl"
            style={{ maxWidth: '640px', margin: '0 clamp(1rem,4vw,2rem)', borderRadius: '0.75rem', overflow: 'hidden', maxHeight: 'calc(100dvh - 96px)', display: 'flex', flexDirection: 'column' }}
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-white/10" style={{ padding: '1rem 1.25rem' }}>
              <h2 id="site-search-title" className="sr-only">Search Your Office Space</h2>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{ flexShrink: 0, color: 'rgba(255,255,255,0.3)' }}>
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-label="Search services, tools and articles"
                aria-autocomplete="list"
                aria-controls="site-search-results"
                aria-expanded="true"
                aria-activedescendant={results[active] ? `site-search-result-${active}` : undefined}
                placeholder="Try rent, cleaning, NFP or Recovery Station"
                maxLength={160}
                value={query}
                onChange={e => { setQuery(e.target.value); setActive(0); setLimit(10) }}
                className="flex-1 bg-transparent border-none outline-none text-white placeholder-white/25 font-light"
                style={{ fontSize: '1rem', minWidth: 0 }}
              />
              {query && (
                <button aria-label="Clear search" onClick={() => { setQuery(''); setActive(0); inputRef.current?.focus() }} className="text-white/30 hover:text-white transition-colors bg-transparent border-none cursor-pointer p-0">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              )}
              <button onClick={closeSearch}
                aria-label="Close search"
                className="text-white/70 hover:text-white transition-colors bg-transparent border-none cursor-pointer"
                style={{ fontSize: '0.6rem', letterSpacing: '0.1em', padding: '0.25rem 0.5rem', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '3px' }}>
                ESC
              </button>
            </div>

            <div role="status" aria-live="polite" style={{ padding: '0.65rem 1.25rem', color: '#d1d5db', fontSize: '.8rem' }}>
              {loading ? 'Loading the full website index...' : loadError ? <>Showing quick links. <button type="button" onClick={() => void loadIndex()} style={{ color: '#9ff3ea', textDecoration: 'underline' }}>Retry full search</button></> : query.trim() ? `${matches.length} results, showing ${results.length}` : `Explore ${items.length} pages, articles, tools and case studies`}
            </div>
            {/* Results */}
            <ul id="site-search-results" ref={listRef} role="listbox" aria-label="Search results" style={{ maxHeight: '420px', minHeight: 0, overflowY: 'auto', padding: '0.5rem 0', margin: 0, listStyle: 'none' }}>
              {results.map((item, i) => (
                <li key={item.href} role="presentation">
                  <Link
                    id={`site-search-result-${i}`}
                    role="option"
                    aria-selected={i === active}
                    href={item.href}
                    onClick={() => { recordSelection(item, i); closeSearch() }}
                    onMouseEnter={() => setActive(i)}
                    className="no-underline flex items-start gap-3"
                    style={{
                      display: 'flex', padding: '0.875rem 1.25rem',
                      background: i === active ? 'rgba(255,255,255,0.05)' : 'transparent',
                      transition: 'background 0.1s',
                    }}
                  >
                    {/* Icon */}
                    <span className="flex-shrink-0 mt-0.5" style={{ width: '28px', height: '28px', borderRadius: '6px', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {item.category === 'Tool' && (
                        <svg width="12" height="12" fill="none" stroke="#00B5A5" strokeWidth="2" viewBox="0 0 24 24">
                          <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6M9 12h6M9 15h4" />
                        </svg>
                      )}
                      {item.category === 'Service' && (
                        <svg width="12" height="12" fill="none" stroke="#00B5A5" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                        </svg>
                      )}
                      {item.category === 'Article' && (
                        <svg width="12" height="12" fill="none" stroke="#a78bfa" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" />
                        </svg>
                      )}
                      {item.category === 'Page' && (
                        <svg width="12" height="12" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                      )}
                    </span>
                    {/* Text */}
                    <span className="flex-1 min-w-0">
                      <span className="block text-white font-semibold" style={{ display: 'block', fontSize: '0.875rem', lineHeight: 1.3, marginBottom: '0.2rem' }}>
                        {highlight(item.title, query)}
                      </span>
                      <span className="block text-white/70 font-light" style={{ display: 'block', fontSize: '0.75rem', lineHeight: 1.5 }}>
                        {highlight(item.description, query)}
                      </span>
                    </span>
                    {/* Category badge */}
                    <span className={`flex-shrink-0 font-semibold uppercase mt-0.5 ${CATEGORY_COLOURS[item.category]}`}
                      style={{ fontSize: '0.58rem', letterSpacing: '0.15em' }}>
                      {item.category}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {!loading && results.length === 0 && <p style={{ padding: '1rem 1.25rem', color: '#d1d5db', fontSize: '.875rem' }}>No results for &ldquo;{query}&rdquo;. Try fewer words, a service name or a topic such as rent or furniture. <Link href="/contact" onClick={closeSearch} style={{ color: '#9ff3ea', textDecoration: 'underline' }}>Ask the team</Link></p>}

            {matches.length > results.length && <button type="button" onClick={() => setLimit(value => value + 10)} style={{ color: '#9ff3ea', padding: '12px 20px', textDecoration: 'underline', minHeight: 44 }}>Show more results ({matches.length - results.length} remaining)</button>}
            {/* Footer */}
            <div className="border-t border-white/10 flex items-center gap-4" style={{ padding: '0.75rem 1.25rem' }}>
              <span className="text-white/70 font-light" style={{ fontSize: '0.65rem' }}>
                <kbd style={{ fontFamily: 'inherit', padding: '0.1rem 0.3rem', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '2px', marginRight: '3px' }}>↑↓</kbd>
                navigate
              </span>
              <span className="text-white/70 font-light" style={{ fontSize: '0.65rem' }}>
                <kbd style={{ fontFamily: 'inherit', padding: '0.1rem 0.3rem', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '2px', marginRight: '3px' }}>↵</kbd>
                open
              </span>
              <span className="text-white/70 font-light" style={{ fontSize: '0.65rem' }}>
                <kbd style={{ fontFamily: 'inherit', padding: '0.1rem 0.3rem', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '2px', marginRight: '3px' }}>ESC</kbd>
                close
              </span>
              {!query && <span className="text-white/70 font-light ml-auto" style={{ fontSize: '0.65rem' }}>
                {items.length} searchable pages
              </span>}
            </div>
          </div>
        </div>, document.body
      )}
    </>
  )
}
