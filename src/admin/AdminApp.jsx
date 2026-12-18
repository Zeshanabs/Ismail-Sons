import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  LayoutDashboard, Save, LogOut, ExternalLink, Plus, Trash2, Copy, ArrowUp, ArrowDown, Pencil, ChevronLeft, Search,
  Download, Upload, RotateCcw, Inbox, Images, KeyRound, AlertTriangle, CheckCircle2, Menu, X, Settings, Info, HardDrive, Loader2,
} from 'lucide-react'
import { Icon, BrandLogo } from '../components/ui'
import {
  snapshot, saveContent, DEFAULTS, getMode, hashPassword, DEFAULT_PASSWORD_HASH, diffFromDefaults, discardDraft, readDraft,
} from '../lib/cms'
import { SECTIONS, getSection, blankItem } from './schemas'
import { Fields, Thumb, collectImages, ImagePicker } from './fields'

const SESSION_KEY = 'is:admin-session'
const UNSAVED_KEY = 'is:admin-unsaved'
const clone = (v) => JSON.parse(JSON.stringify(v))
const getIn = (obj, path) => path.reduce((o, k) => (o == null ? o : o[k]), obj)
function setIn(obj, path, value) {
  if (!path.length) return value
  const [k, ...rest] = path
  const copy = Array.isArray(obj) ? [...obj] : { ...obj }
  copy[k] = setIn(obj?.[k], rest, value)
  return copy
}

// ------------------------------------------------------------------------------------------------
// Login
// ------------------------------------------------------------------------------------------------
function Login({ onOk, hash }) {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    const h = await hashPassword(pw)
    // Slow down guessing a little.
    await new Promise((r) => setTimeout(r, 400))
    setBusy(false)
    if (h === hash) {
      sessionStorage.setItem(SESSION_KEY, h)
      onOk()
    } else setErr('Wrong password.')
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-800 p-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
        <BrandLogo alt="" className="h-14 w-auto" />
        <h1 className="mt-5 font-heading text-2xl font-semibold">Admin portal</h1>
        <p className="mt-1 text-sm text-ink-500">Sign in to edit the website content.</p>
        <label className="mt-6 block text-sm font-semibold text-ink-900" htmlFor="pw">Password</label>
        <input id="pw" type="password" className="input mt-1.5" value={pw} onChange={(e) => { setPw(e.target.value); setErr('') }} autoFocus autoComplete="current-password" />
        {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
        <button className="btn btn-green mt-5 w-full" disabled={busy || !pw}>{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign in'}</button>
        <Link to="/" className="mt-4 block text-center text-xs text-ink-500 hover:text-ink-900">← Back to website</Link>
      </form>
    </div>
  )
}

// ------------------------------------------------------------------------------------------------
// Validation
// ------------------------------------------------------------------------------------------------
function validateItem(section, item, list, index) {
  const errors = {}
  for (const f of section.fields || []) {
    const v = item?.[f.key]
    if (f.required && (v === undefined || v === null || String(v).trim() === '')) errors[f.key] = 'Required'
  }
  if (section.slugKey) {
    const slug = item?.[section.slugKey]
    if (slug && list.some((x, j) => j !== index && x[section.slugKey] === slug)) errors[section.slugKey] = 'Another entry already uses this web address'
  }
  return errors
}

function validateAll(content) {
  const problems = []
  for (const s of SECTIONS) {
    if (s.kind !== 'list') continue
    const list = getIn(content, s.path) || []
    list.forEach((item, i) => {
      const e = validateItem(s, item, list, i)
      if (Object.keys(e).length) problems.push({ section: s, index: i, title: item?.[s.titleKey] || `#${i + 1}`, fields: Object.keys(e) })
    })
  }
  return problems
}

// ------------------------------------------------------------------------------------------------
// Section views
// ------------------------------------------------------------------------------------------------
/** Link to a public page that works both on a server and from a file opened on disk. */
const siteHref = (path) => (window.location.protocol === 'file:' ? `#${path}` : path)

function ViewLink({ to, children = 'View on site' }) {
  if (!to) return null
  return <a href={siteHref(to)} target="_blank" rel="noopener noreferrer" className="btn btn-outline px-3 py-1.5 text-xs"><ExternalLink className="h-4 w-4" /> {children}</a>
}

function SectionHeader({ title, intro, note, actions }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div className="max-w-2xl">
        <h1 className="font-heading text-3xl font-semibold">{title}</h1>
        {intro && <p className="mt-1 text-sm text-ink-500">{intro}</p>}
        {note && <p className="mt-2 flex items-start gap-1.5 text-xs text-ink-500"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {note}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

function ObjectSection({ section, content, update }) {
  const value = getIn(content, section.path) || {}
  const def = getIn(DEFAULTS, section.path)
  return (
    <>
      <SectionHeader
        title={section.label} intro={section.intro} note={section.note}
        actions={<>
          <ViewLink to={section.view} />
          <button type="button" className="btn btn-outline px-3 py-1.5 text-xs" onClick={() => confirm('Reset this section to the original content?') && update(section.path, clone(def))}><RotateCcw className="h-4 w-4" /> Reset</button>
        </>}
      />
      <div className="rounded-2xl border border-ink-200 bg-white p-5 sm:p-7">
        <Fields fields={section.fields} value={value} onChange={(v) => update(section.path, v)} content={content} />
      </div>
    </>
  )
}

function StringsSection({ section, content, update }) {
  const value = getIn(content, section.path) || []
  const field = { key: 'x', type: 'strings', label: section.label, itemLabel: section.itemLabel }
  return (
    <>
      <SectionHeader title={section.label} intro={section.intro} />
      <div className="rounded-2xl border border-ink-200 bg-white p-5 sm:p-7">
        <Fields fields={[{ ...field, label: '' }]} value={{ x: value }} onChange={(v) => update(section.path, v.x)} content={content} />
      </div>
    </>
  )
}

function ListSection({ section, content, update, index }) {
  const navigate = useNavigate()
  const list = getIn(content, section.path) || []
  const [q, setQ] = useState('')
  const base = `/admin/${section.id}`

  if (index !== undefined) {
    const i = index === 'new' ? -1 : Number(index)
    const item = list[i]
    if (!item) return <p className="text-ink-500">Not found. <Link className="text-brand-600 underline" to={base}>Back to list</Link></p>
    const errors = validateItem(section, item, list, i)
    const viewTo = section.view?.(item)
    return (
      <>
        <button type="button" onClick={() => navigate(base)} className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-ink-500 hover:text-ink-900"><ChevronLeft className="h-4 w-4" /> All {section.label.toLowerCase()}</button>
        <SectionHeader
          title={item[section.titleKey] || `New ${section.itemLabel}`}
          actions={<>
            <ViewLink to={viewTo} />
            <button type="button" className="btn btn-outline px-3 py-1.5 text-xs text-red-600 hover:bg-red-50" onClick={() => {
              if (!confirm(`Delete “${item[section.titleKey] || section.itemLabel}”?`)) return
              update(section.path, list.filter((_, j) => j !== i))
              navigate(base)
            }}><Trash2 className="h-4 w-4" /> Delete</button>
          </>}
        />
        <div className="rounded-2xl border border-ink-200 bg-white p-5 sm:p-7">
          <Fields fields={section.fields} value={item} errors={errors} content={content}
            onChange={(v) => update(section.path, list.map((x, j) => (j === i ? v : x)))} />
        </div>
      </>
    )
  }

  const filtered = list.map((item, i) => ({ item, i })).filter(({ item }) => !q || JSON.stringify(item).toLowerCase().includes(q.toLowerCase()))
  const addNew = () => {
    const blank = blankItem(section.fields)
    update(section.path, [...list, blank])
    navigate(`${base}/${list.length}`)
  }
  const thumb = (item) => {
    const v = section.imageKey ? item[section.imageKey] : null
    return Array.isArray(v) ? v[0] : v
  }
  return (
    <>
      <SectionHeader
        title={section.label} intro={section.intro}
        actions={<button type="button" className="btn btn-green px-4 py-2 text-sm" onClick={addNew}><Plus className="h-4 w-4" /> Add {section.itemLabel}</button>}
      />
      {list.length > 6 && (
        <div className="relative mb-4 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input className="input pl-9" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      )}
      <ul className="divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-200 bg-white">
        {filtered.map(({ item, i }) => (
          <li key={i} className="flex items-center gap-3 px-3 py-2.5 hover:bg-ink-50 sm:px-4">
            {section.imageKey ? <Thumb src={thumb(item)} /> : item.icon ? <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-700 text-gold-400"><Icon name={item.icon} className="h-5 w-5" /></span> : null}
            <Link to={`${base}/${i}`} className="min-w-0 flex-1">
              <p className="truncate font-semibold text-ink-900">{item[section.titleKey] || <span className="italic text-ink-400">Untitled</span>}</p>
              {section.subtitleKey && <p className="truncate text-xs text-ink-500">{String(item[section.subtitleKey] ?? '')}</p>}
            </Link>
            {Object.keys(validateItem(section, item, list, i)).length > 0 && <span title="Missing required fields"><AlertTriangle className="h-4 w-4 text-amber-500" /></span>}
            <div className="flex shrink-0 items-center">
              <button type="button" title="Move up" className="rounded-md p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30" disabled={i === 0 || !!q}
                onClick={() => { const n = [...list]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; update(section.path, n) }}><ArrowUp className="h-4 w-4" /></button>
              <button type="button" title="Move down" className="rounded-md p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30" disabled={i === list.length - 1 || !!q}
                onClick={() => { const n = [...list]; [n[i + 1], n[i]] = [n[i], n[i + 1]]; update(section.path, n) }}><ArrowDown className="h-4 w-4" /></button>
              <button type="button" title="Duplicate" className="rounded-md p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-900"
                onClick={() => {
                  const copy = clone(item)
                  if (section.slugKey && copy[section.slugKey]) copy[section.slugKey] += '-copy'
                  if (copy[section.titleKey]) copy[section.titleKey] += ' (copy)'
                  update(section.path, [...list.slice(0, i + 1), copy, ...list.slice(i + 1)])
                }}><Copy className="h-4 w-4" /></button>
              <Link to={`${base}/${i}`} title="Edit" className="rounded-md p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-900"><Pencil className="h-4 w-4" /></Link>
              <button type="button" title="Delete" className="rounded-md p-1.5 text-ink-400 hover:bg-red-50 hover:text-red-600"
                onClick={() => confirm(`Delete “${item[section.titleKey] || section.itemLabel}”?`) && update(section.path, list.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></button>
            </div>
          </li>
        ))}
        {filtered.length === 0 && <li className="p-8 text-center text-sm text-ink-500">{list.length ? 'No matches.' : `No ${section.label.toLowerCase()} yet.`}</li>}
      </ul>
    </>
  )
}

// ------------------------------------------------------------------------------------------------
// Tools
// ------------------------------------------------------------------------------------------------
function Inquiries() {
  const [leads, setLeads] = useState(() => { try { return JSON.parse(localStorage.getItem('is:leads') || '[]') } catch { return [] } })
  const store = (l) => { localStorage.setItem('is:leads', JSON.stringify(l)); setLeads(l) }
  const rows = [...leads].map((l, i) => ({ l, i })).reverse()
  const cols = ['date', 'source', 'name', 'phone', 'email', 'service', 'property', 'plotSize', 'location', 'budget', 'message']
  const csv = () => {
    const keys = [...new Set(leads.flatMap((l) => Object.keys(l)))]
    const esc = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`
    const text = [keys.join(','), ...leads.map((l) => keys.map((k) => esc(l[k])).join(','))].join('\n')
    download('inquiries.csv', text, 'text/csv')
  }
  return (
    <>
      <SectionHeader
        title="Inquiries" intro="Quote requests and property inquiries submitted on the website."
        note="This list only shows forms submitted in this browser. To receive every visitor’s inquiry by email, set a Form endpoint URL in Site settings."
        actions={leads.length > 0 && <>
          <button type="button" className="btn btn-outline px-3 py-1.5 text-xs" onClick={csv}><Download className="h-4 w-4" /> Export CSV</button>
          <button type="button" className="btn btn-outline px-3 py-1.5 text-xs text-red-600" onClick={() => confirm('Delete all inquiries stored in this browser?') && store([])}><Trash2 className="h-4 w-4" /> Clear all</button>
        </>}
      />
      {rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-ink-300 p-10 text-center text-sm text-ink-500">No inquiries yet.</p>
      ) : (
        <div className="space-y-3">
          {rows.map(({ l, i }) => (
            <div key={i} className="rounded-2xl border border-ink-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-ink-900">{l.name || 'Unknown'} <span className="ml-2 rounded-full bg-ink-50 px-2 py-0.5 text-xs font-medium text-ink-700">{l.source || 'form'}</span></p>
                <div className="flex items-center gap-2 text-xs text-ink-500">
                  {(l.date || l.submittedAt || l.time) && new Date(l.date || l.submittedAt || l.time).toLocaleString()}
                  <button type="button" title="Delete" className="rounded-md p-1.5 hover:bg-red-50 hover:text-red-600" onClick={() => store(leads.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
              <dl className="mt-2 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                {Object.entries(l).filter(([k, v]) => v && !['name', 'source', 'date', 'submittedAt', 'time'].includes(k) && typeof v !== 'object').sort(([a], [b]) => cols.indexOf(a) - cols.indexOf(b)).map(([k, v]) => (
                  <div key={k} className="flex gap-2"><dt className="shrink-0 font-medium capitalize text-ink-500">{k}:</dt><dd className="break-words text-ink-800">{String(v)}</dd></div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function Media({ content }) {
  const used = collectImages(content)
  const [open, setOpen] = useState(false)
  const [added, setAdded] = useState([])
  return (
    <>
      <SectionHeader
        title="Media" intro="Every photo used on the website. To change a photo, open the section that uses it and click the photo."
        actions={<button type="button" className="btn btn-green px-4 py-2 text-sm" onClick={() => setOpen(true)}><Upload className="h-4 w-4" /> Upload photos</button>}
      />
      {added.length > 0 && <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">Uploaded {added.length} photo(s). They are now in the Library tab of every photo picker.</p>}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {used.map((src) => (
          <a key={src} href={src.startsWith('data:') ? undefined : src} target="_blank" rel="noopener noreferrer" className="overflow-hidden rounded-lg ring-1 ring-ink-200">
            <Thumb src={src} className="aspect-[4/3] h-auto w-full" />
          </a>
        ))}
      </div>
      <ImagePicker open={open} multiple content={content} onClose={() => setOpen(false)} onPick={(p) => setAdded((a) => [...a, ...p])} />
    </>
  )
}

function download(name, text, type = 'application/json') {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

function Backup({ content, setContent }) {
  const [msg, setMsg] = useState('')
  const importFile = async (file) => {
    try {
      const data = JSON.parse(await file.text())
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Not a content file')
      const next = clone(DEFAULTS)
      for (const k of Object.keys(next)) if (data[k] !== undefined) next[k] = data[k]
      setContent(next)
      setMsg('Imported. Check the content, then click Save changes.')
    } catch (e) {
      setMsg(`Could not import: ${e.message}`)
    }
  }
  return (
    <>
      <SectionHeader title="Backup & restore" intro="Download all website content as a file, restore it later, or go back to the original content." />
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-ink-200 bg-white p-6">
          <Download className="h-6 w-6 text-brand-500" />
          <h2 className="mt-3 font-semibold">Download backup</h2>
          <p className="mt-1 text-sm text-ink-500">Saves your edits as <code>cms.json</code>. Keep it somewhere safe. A developer can also place it in <code>src/data/</code> to publish it.</p>
          <button type="button" className="btn btn-navy mt-4" onClick={() => download('cms.json', JSON.stringify(diffFromDefaults(content), null, 2))}><Download className="h-4 w-4" /> Download</button>
        </div>
        <div className="rounded-2xl border border-ink-200 bg-white p-6">
          <Upload className="h-6 w-6 text-brand-500" />
          <h2 className="mt-3 font-semibold">Restore from backup</h2>
          <p className="mt-1 text-sm text-ink-500">Loads a <code>cms.json</code> file into the editor. Nothing is saved until you click Save changes.</p>
          <label className="btn btn-outline mt-4 cursor-pointer"><Upload className="h-4 w-4" /> Choose file<input type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files[0] && importFile(e.target.files[0])} /></label>
        </div>
        <div className="rounded-2xl border border-red-200 bg-white p-6 md:col-span-2">
          <RotateCcw className="h-6 w-6 text-red-500" />
          <h2 className="mt-3 font-semibold">Reset everything to the original content</h2>
          <p className="mt-1 text-sm text-ink-500">Removes all edits in the editor (your admin password is kept). Nothing is saved until you click Save changes, and you can download a backup first.</p>
          <button type="button" className="btn mt-4 border border-red-300 text-red-600 hover:bg-red-50"
            onClick={() => confirm('Reset all website content to the original? (You still need to click Save changes.)') && setContent({ ...clone(DEFAULTS), admin: content.admin })}>
            <RotateCcw className="h-4 w-4" /> Reset all content
          </button>
        </div>
      </div>
      {msg && <p className="mt-5 rounded-lg bg-ink-50 px-4 py-3 text-sm text-ink-800">{msg}</p>}
    </>
  )
}

function Password({ content, update }) {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [msg, setMsg] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    if (a.length < 8) return setMsg('Use at least 8 characters.')
    if (a !== b) return setMsg('The two passwords do not match.')
    update(['admin', 'passwordHash'], await hashPassword(a))
    sessionStorage.setItem(SESSION_KEY, await hashPassword(a))
    setA(''); setB('')
    setMsg('Password changed. Click Save changes to keep it.')
  }
  return (
    <>
      <SectionHeader title="Change password" intro="The password protects this admin portal." />
      {content.admin.passwordHash === DEFAULT_PASSWORD_HASH && (
        <p className="mb-5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> You are still using the default password. Change it before the website goes live.</p>
      )}
      <form onSubmit={submit} className="max-w-md space-y-4 rounded-2xl border border-ink-200 bg-white p-6">
        <label className="block"><span className="mb-1.5 block text-sm font-semibold">New password</span><input type="password" className="input" value={a} onChange={(e) => setA(e.target.value)} autoComplete="new-password" /></label>
        <label className="block"><span className="mb-1.5 block text-sm font-semibold">Repeat new password</span><input type="password" className="input" value={b} onChange={(e) => setB(e.target.value)} autoComplete="new-password" /></label>
        <button className="btn btn-navy">Change password</button>
        {msg && <p className="text-sm text-ink-800">{msg}</p>}
      </form>
    </>
  )
}

function Dashboard({ content, dirty }) {
  const mode = getMode()
  const counts = SECTIONS.filter((s) => s.kind === 'list').map((s) => ({ s, n: (getIn(content, s.path) || []).length }))
  let leads = 0
  try { leads = JSON.parse(localStorage.getItem('is:leads') || '[]').length } catch { /* ignore */ }
  return (
    <>
      <SectionHeader title="Dashboard" intro="Choose a section on the left to change text and photos, or to add and delete entries." />
      <div className={`mb-6 flex items-start gap-3 rounded-2xl border p-5 text-sm ${mode === 'file' ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-amber-200 bg-amber-50 text-amber-900'}`}>
        <HardDrive className="mt-0.5 h-5 w-5 shrink-0" />
        {mode === 'file' ? (
          <div>
            <p className="font-semibold">Connected to the website files</p>
            <p className="mt-1">Save changes writes them to <code>src/data/cms.json</code> and uploaded photos go to <code>public/uploads</code>. Open the website in another tab to see them. To publish online, run <code>build-website.bat</code> and upload the <code>dist</code> folder to your hosting.</p>
          </div>
        ) : (
          <div>
            <p className="font-semibold">Preview mode: changes stay in this browser</p>
            <p className="mt-1">This copy of the website cannot change its own files, so saved changes only show in this browser. To publish them: open the admin with <code>start-admin.bat</code> on the computer that has the website project (changes are saved straight to the files), or download a backup under Backup &amp; restore and send it to your developer.</p>
          </div>
        )}
      </div>
      {dirty && <p className="mb-6 rounded-xl bg-gold-50 px-4 py-3 text-sm text-gold-800 ring-1 ring-gold-200">You have unsaved changes. Click <b>Save changes</b> at the top.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {counts.map(({ s, n }) => (
          <Link key={s.id} to={`/admin/${s.id}`} className="flex items-center gap-4 rounded-2xl border border-ink-200 bg-white p-5 transition hover:border-brand-500 hover:shadow-md">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-700 text-gold-400"><Icon name={s.icon} className="h-5 w-5" /></span>
            <div><p className="text-2xl font-bold text-ink-900">{n}</p><p className="text-sm text-ink-500">{s.label}</p></div>
          </Link>
        ))}
        <Link to="/admin/inquiries" className="flex items-center gap-4 rounded-2xl border border-ink-200 bg-white p-5 transition hover:border-brand-500 hover:shadow-md">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500 text-ink-900"><Inbox className="h-5 w-5" /></span>
          <div><p className="text-2xl font-bold text-ink-900">{leads}</p><p className="text-sm text-ink-500">Inquiries (this browser)</p></div>
        </Link>
      </div>
    </>
  )
}

// ------------------------------------------------------------------------------------------------
// Shell
// ------------------------------------------------------------------------------------------------
const TOOLS = [
  { id: 'inquiries', label: 'Inquiries', I: Inbox },
  { id: 'media', label: 'Media', I: Images },
  { id: 'backup', label: 'Backup & restore', I: Download },
  { id: 'password', label: 'Password', I: KeyRound },
]

function Sidebar({ current, onNavigate }) {
  const groups = [...new Set(SECTIONS.map((s) => s.group))]
  const item = (id, label, icon) => (
    <Link key={id} to={`/admin/${id}`} onClick={onNavigate}
      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm ${current === id ? 'bg-gold-500 font-semibold text-ink-900' : 'text-brand-100 hover:bg-white/10 hover:text-white'}`}>
      {icon} <span className="truncate">{label}</span>
    </Link>
  )
  return (
    <nav className="space-y-5 p-3" aria-label="Admin sections">
      {item('', 'Dashboard', <LayoutDashboard className="h-4 w-4" />)}
      {groups.map((g) => (
        <div key={g}>
          <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-brand-300">{g}</p>
          {SECTIONS.filter((s) => s.group === g).map((s) => item(s.id, s.label, s.icon === 'Settings' ? <Settings className="h-4 w-4" /> : <Icon name={s.icon} className="h-4 w-4" />))}
        </div>
      ))}
      <div>
        <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-brand-300">Tools</p>
        {TOOLS.map(({ id, label, I }) => item(id, label, <I className="h-4 w-4" />))}
      </div>
    </nav>
  )
}

export default function AdminApp() {
  const params = useParams()
  const [sectionId = '', index] = (params['*'] || '').split('/')
  const [content, setContent] = useState(snapshot)
  const [saved, setSaved] = useState(() => JSON.stringify(snapshot()))
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === snapshot().admin.passwordHash)
  const [status, setStatus] = useState(null) // {type, text}
  const [saving, setSaving] = useState(false)
  const [menu, setMenu] = useState(false)
  const dirty = useMemo(() => JSON.stringify(content) !== saved, [content, saved])
  // Unsaved work from an earlier visit (closed tab, crash, reload).
  const [recover, setRecover] = useState(() => {
    try {
      const u = localStorage.getItem(UNSAVED_KEY)
      return u && u !== JSON.stringify(snapshot()) ? u : null
    } catch { return null }
  })
  useEffect(() => {
    if (recover) return // wait until the user decides what to do with the earlier changes
    const t = setTimeout(() => {
      try {
        if (dirty) localStorage.setItem(UNSAVED_KEY, JSON.stringify(content))
        else localStorage.removeItem(UNSAVED_KEY)
      } catch { /* storage full: skip the safety copy */ }
    }, 500)
    return () => clearTimeout(t)
  }, [content, dirty, recover])
  const hasDraft = getMode() === 'browser' && !!readDraft()

  useEffect(() => {
    document.title = 'Admin | Ismail Sons Builders'
    let m = document.head.querySelector('meta[name="robots"]')
    if (!m) { m = document.createElement('meta'); m.name = 'robots'; document.head.appendChild(m) }
    m.content = 'noindex, nofollow'
    return () => m.remove()
  }, [])
  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = '' } }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])
  useEffect(() => { window.scrollTo({ top: 0 }) }, [sectionId, index])

  if (!authed) return <Login hash={content.admin.passwordHash} onOk={() => setAuthed(true)} />

  const update = (path, value) => setContent((c) => setIn(c, path, value))

  async function save() {
    const problems = validateAll(content)
    if (problems.length) {
      const p = problems[0]
      setStatus({ type: 'error', text: `Please fix “${p.title}” in ${p.section.label}: ${p.fields.join(', ')} ${p.fields.length > 1 ? 'are' : 'is'} missing or duplicated.`, link: `/admin/${p.section.id}/${p.index}` })
      return
    }
    setSaving(true)
    try {
      await saveContent(content)
      const now = snapshot()
      setContent(now)
      setSaved(JSON.stringify(now))
      setStatus({ type: 'ok', text: getMode() === 'file' ? 'Saved to the website files.' : 'Saved in this browser (preview mode).' })
    } catch (e) {
      setStatus({ type: 'error', text: /quota/i.test(e.message) ? 'Not enough browser storage: use fewer or smaller uploaded photos, or use the local editor (start-admin.bat).' : e.message })
    } finally {
      setSaving(false)
    }
  }

  const section = getSection(sectionId)
  let body
  if (!sectionId) body = <Dashboard content={content} dirty={dirty} />
  else if (sectionId === 'inquiries') body = <Inquiries />
  else if (sectionId === 'media') body = <Media content={content} />
  else if (sectionId === 'backup') body = <Backup content={content} setContent={setContent} />
  else if (sectionId === 'password') body = <Password content={content} update={update} />
  else if (!section) body = <p>Unknown section.</p>
  else if (section.kind === 'object') body = <ObjectSection key={section.id} section={section} content={content} update={update} />
  else if (section.kind === 'strings') body = <StringsSection key={section.id} section={section} content={content} update={update} />
  else body = <ListSection key={section.id} section={section} content={content} update={update} index={index} />

  return (
    <div className="min-h-screen bg-ink-50">
      <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-ink-200 bg-white px-3 sm:px-5">
        <button type="button" className="rounded-md p-2 lg:hidden" onClick={() => setMenu(true)} aria-label="Open menu"><Menu className="h-5 w-5" /></button>
        <Link to="/admin" className="flex items-center gap-2">
          <BrandLogo alt="" className="h-10 w-auto" />
          <span className="hidden font-semibold text-ink-900 sm:block">Admin portal</span>
        </Link>
        <span className={`hidden rounded-full px-2.5 py-1 text-[11px] font-semibold md:inline ${getMode() === 'file' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
          {getMode() === 'file' ? 'Saving to website files' : 'Preview mode (this browser only)'}
        </span>
        <div className="ml-auto flex items-center gap-2">
          {dirty && <span className="hidden text-xs font-medium text-gold-700 sm:inline">Unsaved changes</span>}
          {dirty && <button type="button" className="btn px-3 py-2 text-xs text-ink-600 hover:bg-ink-100" onClick={() => confirm('Discard all unsaved changes?') && setContent(JSON.parse(saved))}>Discard</button>}
          <button type="button" onClick={save} disabled={!dirty || saving} className="btn btn-green px-4 py-2 text-sm disabled:opacity-50">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save changes
          </button>
          <a href={siteHref('/')} target="_blank" rel="noopener noreferrer" className="btn btn-outline hidden px-3 py-2 text-sm sm:inline-flex"><ExternalLink className="h-4 w-4" /> Website</a>
          <button type="button" title="Sign out" className="rounded-md p-2 text-ink-500 hover:bg-ink-100" onClick={() => {
            if (dirty && !confirm('You have unsaved changes. Sign out anyway?')) return
            sessionStorage.removeItem(SESSION_KEY)
            setAuthed(false)
          }}><LogOut className="h-5 w-5" /></button>
        </div>
      </header>

      <div className="flex">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto bg-brand-800 lg:block">
          <Sidebar current={sectionId} />
        </aside>
        {menu && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-ink-950/60" onClick={() => setMenu(false)} />
            <aside className="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-brand-800">
              <div className="flex justify-end p-2"><button type="button" onClick={() => setMenu(false)} className="rounded-md p-2 text-white" aria-label="Close menu"><X className="h-5 w-5" /></button></div>
              <Sidebar current={sectionId} onNavigate={() => setMenu(false)} />
            </aside>
          </div>
        )}
        <main className="min-w-0 flex-1 p-4 sm:p-8">
          <div className="mx-auto max-w-5xl">
            {status && (
              <div className={`mb-5 flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${status.type === 'ok' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'}`}>
                {status.type === 'ok' ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />}
                <span className="flex-1">{status.text} {status.link && <Link to={status.link} className="font-semibold underline" onClick={() => setStatus(null)}>Go there</Link>}</span>
                <button type="button" onClick={() => setStatus(null)} aria-label="Dismiss"><X className="h-4 w-4" /></button>
              </div>
            )}
            {recover && (
              <div className="mb-5 flex flex-wrap items-center gap-3 rounded-xl border border-gold-300 bg-gold-50 px-4 py-3 text-sm text-gold-900">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span className="flex-1">You have unsaved changes from your last visit.</span>
                <button type="button" className="btn btn-gold px-3 py-1.5 text-xs" onClick={() => { setContent(JSON.parse(recover)); setRecover(null) }}>Restore them</button>
                <button type="button" className="btn px-3 py-1.5 text-xs hover:bg-gold-100" onClick={() => { localStorage.removeItem(UNSAVED_KEY); setRecover(null) }}>Throw away</button>
              </div>
            )}
            {hasDraft && !dirty && sectionId === '' && (
              <p className="mb-5 flex flex-wrap items-center gap-2 rounded-xl bg-ink-50 px-4 py-3 text-sm text-ink-800">
                This browser is showing saved preview changes.
                <button type="button" className="font-semibold underline" onClick={() => { if (confirm('Remove the preview changes from this browser?')) { discardDraft(); const s = snapshot(); setContent(s); setSaved(JSON.stringify(s)) } }}>Remove them</button>
              </p>
            )}
            {body}
          </div>
        </main>
      </div>
    </div>
  )
}
