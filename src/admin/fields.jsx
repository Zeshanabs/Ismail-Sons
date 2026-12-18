import { useEffect, useRef, useState } from 'react'
import {
  Plus, Trash2, ArrowUp, ArrowDown, Copy, ImagePlus, Upload, Link2, X, ChevronDown, ChevronRight, Loader2, GripVertical,
} from 'lucide-react'
import { Icon, ICON_NAMES } from '../components/ui'
import { resolveSrc, uploadImage, getMode } from '../lib/cms'
import { C } from '../data/images'
import { IMG as PROPERTY_IMG } from '../data/properties'
import { blankItem, slugify } from './schemas'

// ------------------------------------------------------------------------------------------------
// Small building blocks
// ------------------------------------------------------------------------------------------------
export function Thumb({ src, className = 'h-12 w-16' }) {
  const [bad, setBad] = useState(false)
  useEffect(() => setBad(false), [src])
  if (!src || bad) return <span className={`flex shrink-0 items-center justify-center rounded-md bg-ink-100 text-ink-300 ${className}`}><ImagePlus className="h-4 w-4" /></span>
  return <img src={resolveSrc(src)} alt="" onError={() => setBad(true)} className={`shrink-0 rounded-md object-cover ${className}`} />
}

function IconBtn({ title, onClick, children, danger, disabled }) {
  return (
    <button
      type="button" title={title} aria-label={title} onClick={onClick} disabled={disabled}
      className={`rounded-md p-1.5 text-ink-400 transition hover:bg-ink-100 disabled:opacity-30 ${danger ? 'hover:text-red-600' : 'hover:text-ink-900'}`}
    >
      {children}
    </button>
  )
}

const move = (arr, i, d) => {
  const j = i + d
  if (j < 0 || j >= arr.length) return arr
  const out = [...arr]
  ;[out[i], out[j]] = [out[j], out[i]]
  return out
}

function Label({ field, value }) {
  const hint = typeof field.hint === 'function' ? field.hint(value) : field.hint
  return (
    <>
      <span className="mb-1.5 block text-sm font-semibold text-ink-900">
        {field.label} {field.required && <span className="text-red-500">*</span>}
      </span>
      {hint && <span className="-mt-1 mb-1.5 block text-xs text-ink-500">{hint}</span>}
    </>
  )
}

// ------------------------------------------------------------------------------------------------
// Image picker (upload, choose from library, or paste a link)
// ------------------------------------------------------------------------------------------------
const LIBRARY = [...new Set([...Object.values(C), ...Object.values(PROPERTY_IMG)])]

export function collectImages(content) {
  const found = new Set()
  const walk = (v) => {
    if (typeof v === 'string') {
      if (/^(https?:\/\/.+\.(?:jpe?g|png|webp|gif|svg)|https:\/\/images\.unsplash\.com\/|uploads\/|data:image\/)/i.test(v)) found.add(v)
    } else if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === 'object') Object.values(v).forEach(walk)
  }
  walk(content)
  return [...found]
}

export function ImagePicker({ open, onClose, onPick, content, multiple }) {
  const [tab, setTab] = useState('upload')
  const [url, setUrl] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [uploads, setUploads] = useState([])
  const fileRef = useRef(null)

  useEffect(() => {
    if (!open) return
    setErr('')
    if (getMode() === 'file') fetch('/__cms/uploads').then((r) => r.json()).then(setUploads).catch(() => {})
  }, [open])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null

  const library = [...new Set([...uploads, ...collectImages(content), ...LIBRARY])]

  async function onFiles(files) {
    setBusy(true)
    setErr('')
    try {
      const paths = []
      for (const f of files) {
        if (!f.type.startsWith('image/')) throw new Error(`${f.name} is not an image`)
        paths.push(await uploadImage(f))
      }
      onPick(paths)
      onClose()
    } catch (e) {
      setErr(e.message)
    } finally {
      setBusy(false)
    }
  }

  const tabBtn = (id, label, I) => (
    <button type="button" onClick={() => setTab(id)} className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold ${tab === id ? 'bg-brand-700 text-white' : 'text-ink-600 hover:bg-ink-100'}`}>
      <I className="h-4 w-4" /> {label}
    </button>
  )

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-950/60 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Choose image" className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-ink-200 p-4">
          <div className="flex gap-1">
            {tabBtn('upload', 'Upload', Upload)}
            {tabBtn('library', 'Library', ImagePlus)}
            {tabBtn('url', 'Link', Link2)}
          </div>
          <IconBtn title="Close" onClick={onClose}><X className="h-5 w-5" /></IconBtn>
        </div>
        <div className="overflow-y-auto p-5">
          {tab === 'upload' && (
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); onFiles([...e.dataTransfer.files]) }}
              className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-ink-300 px-6 py-14 text-center"
            >
              {busy ? <Loader2 className="h-8 w-8 animate-spin text-brand-500" /> : <Upload className="h-8 w-8 text-brand-500" />}
              <p className="mt-3 font-semibold text-ink-900">{busy ? 'Uploading…' : 'Drag photos here, or'}</p>
              <button type="button" disabled={busy} onClick={() => fileRef.current?.click()} className="btn btn-navy mt-3">Choose from computer</button>
              <input ref={fileRef} type="file" accept="image/*" multiple={multiple} hidden onChange={(e) => onFiles([...e.target.files])} />
              <p className="mt-4 max-w-md text-xs text-ink-500">
                JPG, PNG or WEBP. Large photos are resized to 1920px automatically.
                {getMode() === 'file' ? ' Files are saved in public/uploads.' : ' Not on the local editor: the photo is stored inside the content (keep photos few and small).'}
              </p>
            </div>
          )}
          {tab === 'library' && (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {library.map((src) => (
                <button key={src} type="button" onClick={() => { onPick([src]); if (!multiple) onClose() }} className="group relative overflow-hidden rounded-lg ring-1 ring-ink-200 hover:ring-2 hover:ring-brand-500">
                  <Thumb src={src} className="aspect-[4/3] h-auto w-full" />
                  {src.startsWith('uploads/') && <span className="absolute left-1 top-1 rounded bg-brand-700/80 px-1.5 py-0.5 text-[10px] font-semibold text-white">Uploaded</span>}
                </button>
              ))}
            </div>
          )}
          {tab === 'url' && (
            <form onSubmit={(e) => { e.preventDefault(); if (url.trim()) { onPick([url.trim()]); onClose() } }} className="space-y-3">
              <p className="text-sm text-ink-600">Paste the address of a photo that is already online (must start with https://).</p>
              <input className="input" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" type="url" />
              {url && <Thumb src={url} className="h-40 w-60" />}
              <button className="btn btn-navy" disabled={!/^https:\/\//.test(url.trim())}>Use this photo</button>
            </form>
          )}
          {err && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}
        </div>
      </div>
    </div>
  )
}

function ImageField({ value, onChange, content }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex items-center gap-3">
      <button type="button" onClick={() => setOpen(true)} className="rounded-lg ring-1 ring-ink-200 hover:ring-brand-500" title="Change photo">
        <Thumb src={value} className="h-20 w-28" />
      </button>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn btn-outline px-3 py-1.5 text-xs" onClick={() => setOpen(true)}><ImagePlus className="h-4 w-4" /> {value ? 'Change photo' : 'Add photo'}</button>
        {value && <button type="button" className="btn px-3 py-1.5 text-xs text-red-600 hover:bg-red-50" onClick={() => onChange('')}><Trash2 className="h-4 w-4" /> Remove</button>}
      </div>
      <ImagePicker open={open} onClose={() => setOpen(false)} onPick={(p) => onChange(p[0])} content={content} />
    </div>
  )
}

function ImagesField({ value = [], onChange, content, max }) {
  const [open, setOpen] = useState(false)
  const [replace, setReplace] = useState(null)
  const full = max && value.length >= max
  return (
    <div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
        {value.map((src, i) => (
          <div key={i} className="group relative overflow-hidden rounded-lg ring-1 ring-ink-200">
            <button type="button" className="block w-full" title="Replace photo" onClick={() => { setReplace(i); setOpen(true) }}>
              <Thumb src={src} className="aspect-[4/3] h-auto w-full" />
            </button>
            {i === 0 && <span className="absolute left-1 top-1 rounded bg-gold-500 px-1.5 py-0.5 text-[10px] font-bold text-ink-900">1st</span>}
            <div className="absolute inset-x-0 bottom-0 flex justify-center gap-0.5 bg-white/90 opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
              <IconBtn title="Move left" onClick={() => onChange(move(value, i, -1))} disabled={i === 0}><ArrowUp className="h-3.5 w-3.5 -rotate-90" /></IconBtn>
              <IconBtn title="Move right" onClick={() => onChange(move(value, i, 1))} disabled={i === value.length - 1}><ArrowDown className="h-3.5 w-3.5 -rotate-90" /></IconBtn>
              <IconBtn title="Delete photo" danger onClick={() => onChange(value.filter((_, j) => j !== i))}><Trash2 className="h-3.5 w-3.5" /></IconBtn>
            </div>
          </div>
        ))}
        {!full && (
          <button type="button" onClick={() => { setReplace(null); setOpen(true) }} className="flex aspect-[4/3] flex-col items-center justify-center rounded-lg border-2 border-dashed border-ink-300 text-xs font-semibold text-ink-500 hover:border-brand-500 hover:text-brand-600">
            <Plus className="h-5 w-5" /> Add photos
          </button>
        )}
      </div>
      <ImagePicker
        open={open} multiple={replace === null} content={content}
        onClose={() => setOpen(false)}
        onPick={(paths) => {
          if (replace !== null) onChange(value.map((v, j) => (j === replace ? paths[0] : v)))
          else onChange([...value, ...paths].slice(0, max || Infinity))
        }}
      />
    </div>
  )
}

// ------------------------------------------------------------------------------------------------
// Lists
// ------------------------------------------------------------------------------------------------
function StringsField({ value = [], onChange, field }) {
  const add = () => onChange([...value, ''])
  return (
    <div className="space-y-2">
      {value.map((v, i) => (
        <div key={i} className="flex items-start gap-1">
          <GripVertical className="mt-2.5 h-4 w-4 shrink-0 text-ink-300" />
          {field.multiline ? (
            <textarea className="input min-h-[80px]" value={v} rows={3} onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))} />
          ) : (
            <input className="input" value={v} onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add() } }} autoFocus={v === '' && i === value.length - 1} />
          )}
          <IconBtn title="Move up" onClick={() => onChange(move(value, i, -1))} disabled={i === 0}><ArrowUp className="h-4 w-4" /></IconBtn>
          <IconBtn title="Move down" onClick={() => onChange(move(value, i, 1))} disabled={i === value.length - 1}><ArrowDown className="h-4 w-4" /></IconBtn>
          <IconBtn title="Delete" danger onClick={() => onChange(value.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></IconBtn>
        </div>
      ))}
      <button type="button" onClick={add} className="btn btn-outline px-3 py-1.5 text-xs"><Plus className="h-4 w-4" /> Add {field.itemLabel || 'item'}</button>
    </div>
  )
}

function ListField({ value = [], onChange, field, content }) {
  const [open, setOpen] = useState(() => new Set())
  const toggle = (i) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n })
  const titleOf = (item, i) => {
    const t = item?.[field.titleKey] ?? Object.values(item || {}).find((v) => typeof v === 'string' && v)
    return t ? String(t).slice(0, 80) : `${field.itemLabel || 'Item'} ${i + 1}`
  }
  return (
    <div className="space-y-2">
      {value.map((item, i) => (
        <div key={i} className="rounded-xl border border-ink-200 bg-ink-50/60">
          <div className="flex items-center gap-1 px-2 py-1.5">
            <button type="button" onClick={() => toggle(i)} className="flex min-w-0 flex-1 items-center gap-2 px-1 py-1 text-left text-sm font-semibold text-ink-900">
              {open.has(i) ? <ChevronDown className="h-4 w-4 shrink-0" /> : <ChevronRight className="h-4 w-4 shrink-0" />}
              {item?.icon && <Icon name={item.icon} className="h-4 w-4 shrink-0 text-brand-600" />}
              <span className="truncate">{titleOf(item, i)}</span>
            </button>
            <IconBtn title="Move up" onClick={() => onChange(move(value, i, -1))} disabled={i === 0}><ArrowUp className="h-4 w-4" /></IconBtn>
            <IconBtn title="Move down" onClick={() => onChange(move(value, i, 1))} disabled={i === value.length - 1}><ArrowDown className="h-4 w-4" /></IconBtn>
            <IconBtn title="Duplicate" onClick={() => onChange([...value.slice(0, i + 1), structuredClone(item), ...value.slice(i + 1)])}><Copy className="h-4 w-4" /></IconBtn>
            <IconBtn title="Delete" danger onClick={() => { if (confirm(`Delete this ${field.itemLabel || 'item'}?`)) onChange(value.filter((_, j) => j !== i)) }}><Trash2 className="h-4 w-4" /></IconBtn>
          </div>
          {open.has(i) && (
            <div className="border-t border-ink-200 bg-white p-4">
              <Fields fields={field.fields} value={item} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} content={content} />
            </div>
          )}
        </div>
      ))}
      <button
        type="button"
        onClick={() => { onChange([...value, blankItem(field.fields)]); setOpen((s) => new Set(s).add(value.length)) }}
        className="btn btn-outline px-3 py-1.5 text-xs"
      >
        <Plus className="h-4 w-4" /> Add {field.itemLabel || 'item'}
      </button>
    </div>
  )
}

/** Blog article editor: headings, paragraphs and bullet lists. */
function BlocksField({ value = [], onChange }) {
  const kind = (b) => ('h' in b ? 'h' : 'list' in b ? 'list' : 'p')
  const set = (i, b) => onChange(value.map((x, j) => (j === i ? b : x)))
  const add = (k) => onChange([...value, k === 'list' ? { list: [''] } : { [k]: '' }])
  return (
    <div className="space-y-3">
      {value.map((b, i) => {
        const k = kind(b)
        return (
          <div key={i} className="rounded-xl border border-ink-200 p-3">
            <div className="mb-2 flex items-center gap-1">
              <span className="flex-1 text-xs font-bold uppercase tracking-wider text-ink-400">{{ h: 'Heading', p: 'Paragraph', list: 'Bullet list' }[k]}</span>
              <IconBtn title="Move up" onClick={() => onChange(move(value, i, -1))} disabled={i === 0}><ArrowUp className="h-4 w-4" /></IconBtn>
              <IconBtn title="Move down" onClick={() => onChange(move(value, i, 1))} disabled={i === value.length - 1}><ArrowDown className="h-4 w-4" /></IconBtn>
              <IconBtn title="Delete block" danger onClick={() => onChange(value.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></IconBtn>
            </div>
            {k === 'h' && <input className="input font-semibold" value={b.h} onChange={(e) => set(i, { h: e.target.value })} />}
            {k === 'p' && <textarea className="input" rows={4} value={b.p} onChange={(e) => set(i, { p: e.target.value })} />}
            {k === 'list' && <StringsField value={b.list} onChange={(list) => set(i, { list })} field={{ itemLabel: 'bullet' }} />}
          </div>
        )
      })}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn btn-outline px-3 py-1.5 text-xs" onClick={() => add('h')}><Plus className="h-4 w-4" /> Heading</button>
        <button type="button" className="btn btn-outline px-3 py-1.5 text-xs" onClick={() => add('p')}><Plus className="h-4 w-4" /> Paragraph</button>
        <button type="button" className="btn btn-outline px-3 py-1.5 text-xs" onClick={() => add('list')}><Plus className="h-4 w-4" /> Bullet list</button>
      </div>
    </div>
  )
}

function IconField({ value, onChange }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex items-center gap-2 rounded-lg border border-ink-300 px-3 py-2 text-sm hover:border-brand-500">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-700 text-gold-400"><Icon name={value} className="h-4 w-4" /></span>
        {value || 'Choose icon'} <ChevronDown className="h-4 w-4 text-ink-400" />
      </button>
      {open && (
        <div className="mt-2 grid max-w-md grid-cols-8 gap-1 rounded-xl border border-ink-200 bg-white p-2 shadow-lg">
          {ICON_NAMES.map((n) => (
            <button key={n} type="button" title={n} onClick={() => { onChange(n); setOpen(false) }}
              className={`flex h-9 items-center justify-center rounded-md ${n === value ? 'bg-gold-500 text-ink-900' : 'text-ink-800 hover:bg-ink-100'}`}>
              <Icon name={n} className="h-4 w-4" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ------------------------------------------------------------------------------------------------
// Field dispatcher
// ------------------------------------------------------------------------------------------------
export function FieldInput({ field, value, onChange, parent, content }) {
  switch (field.type) {
    case 'textarea':
      return <textarea className="input" rows={field.rows || 4} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
    case 'number':
      return <input className="input max-w-xs" type="number" value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))} />
    case 'date':
      return <input className="input max-w-xs" type="date" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
    case 'bool':
      return (
        <span className="inline-flex cursor-pointer items-center gap-2.5">
          <input type="checkbox" className="h-5 w-5 accent-brand-700" checked={value !== false && !!value} onChange={(e) => onChange(e.target.checked)} />
          <span className="text-sm text-ink-600">{value ? 'Yes' : 'No'}</span>
        </span>
      )
    case 'select': {
      const raw = typeof field.options === 'function' ? field.options(content) : field.options
      const opts = (raw || []).map((o) => (typeof o === 'object' ? o : { value: o, label: String(o) }))
      const numeric = opts.length > 0 && typeof opts[0].value === 'number'
      return (
        <select className="input max-w-sm" value={value ?? ''} onChange={(e) => onChange(numeric ? Number(e.target.value) : e.target.value)}>
          <option value="">— Choose —</option>
          {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          {value && !opts.some((o) => String(o.value) === String(value)) && <option value={value}>{value}</option>}
        </select>
      )
    }
    case 'slug':
      return (
        <div className="flex gap-2">
          <input aria-label={field.label} className="input font-mono text-xs" value={value ?? ''} onChange={(e) => onChange(slugify(e.target.value) + (e.target.value.endsWith('-') ? '-' : ''))} />
          {field.from && <button type="button" className="btn btn-outline shrink-0 px-3 py-1.5 text-xs" onClick={() => onChange(slugify(parent?.[field.from]))}>From {field.from}</button>}
        </div>
      )
    case 'icon':
      return <IconField value={value} onChange={onChange} />
    case 'image':
      return <ImageField value={value} onChange={onChange} content={content} />
    case 'images':
      return <ImagesField value={value || []} onChange={onChange} content={content} max={field.max} />
    case 'strings':
      return <StringsField value={value || []} onChange={onChange} field={field} />
    case 'list':
      return <ListField value={value || []} onChange={onChange} field={field} content={content} />
    case 'blocks':
      return <BlocksField value={value || []} onChange={onChange} />
    case 'object':
      return (
        <div className="rounded-xl border border-ink-200 p-4">
          <Fields fields={field.fields} value={value || {}} onChange={onChange} content={content} />
        </div>
      )
    default:
      return <input className="input" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
  }
}

export function Fields({ fields, value, onChange, content, errors = {} }) {
  return (
    <div className="space-y-5">
      {fields.map((f) =>
        f.type === 'divider' ? (
          <h3 key={f.key} className="border-b border-ink-200 pb-2 pt-3 font-heading text-lg font-semibold text-ink-900">{f.label}</h3>
        ) : (
          (() => {
            // Simple inputs sit inside a <label> so the label text names the field.
            const simple = ['text', 'textarea', 'number', 'date', 'select', 'bool', undefined].includes(f.type)
            const Wrap = simple ? 'label' : 'div'
            return (
              <Wrap key={f.key} className="block">
                {f.type === 'object' || f.type === 'list' ? (
                  <div className="mb-1.5"><Label field={f} value={value?.[f.key]} /></div>
                ) : (
                  <Label field={f} value={value?.[f.key]} />
                )}
                <FieldInput field={f} value={value?.[f.key]} parent={value} content={content} onChange={(v) => onChange({ ...value, [f.key]: v })} />
                {errors[f.key] && <p className="mt-1 text-xs font-medium text-red-600">{errors[f.key]}</p>}
              </Wrap>
            )
          })()
        )
      )}
    </div>
  )
}
