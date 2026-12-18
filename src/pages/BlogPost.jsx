import { Link, useParams } from 'react-router-dom'
import { ChevronRight, CalendarDays, Clock, Share2, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { getPost, POSTS, formatDate } from '../data/blog'
import { SITE, whatsappLink } from '../data/site'
import { Img, WhatsAppIcon } from '../components/ui'
import { PostCard } from './Blog'
import QuoteForm from '../components/QuoteForm'
import NotFound from './NotFound'
import { useSeo } from '../lib/seo'

export default function BlogPost() {
  const { slug } = useParams()
  const p = getPost(slug)
  const [copied, setCopied] = useState(false)
  useSeo({ title: p?.title || 'Post not found', description: p?.excerpt, image: p?.image })
  if (!p) return <NotFound />
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 2)

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: p.title, url: window.location.href })
      else { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000) }
    } catch { /* cancelled */ }
  }

  return (
    <article>
      <header className="container-x max-w-4xl pt-10">
        <nav className="flex items-center gap-1.5 text-xs text-ink-500" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-ink-900">Home</Link><ChevronRight className="h-3 w-3" />
          <Link to="/blog" className="hover:text-ink-900">Blog</Link><ChevronRight className="h-3 w-3" />
          <span className="truncate text-ink-900">{p.title}</span>
        </nav>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-brand-600">{p.category}</p>
        <h1 className="mt-2 font-heading text-3xl font-semibold leading-tight sm:text-5xl">{p.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-ink-500">
          <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4" />{formatDate(p.date)}</span>
          <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{p.readTime} read</span>
          <span>By {SITE.name}</span>
          <button onClick={share} className="ml-auto flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-semibold text-ink-900 hover:border-brand-500">
            <Share2 className="h-3.5 w-3.5" /> {copied ? 'Link copied!' : 'Share'}
          </button>
        </div>
      </header>
      <div className="container-x mt-8 max-w-5xl">
        <Img src={p.image} alt={p.title} className="aspect-[2/1] w-full rounded-2xl object-cover" loading="eager" />
      </div>

      <div className="container-x mt-10 grid max-w-5xl gap-10 pb-16 lg:grid-cols-[1fr_300px]">
        <div className="space-y-5 text-[17px] leading-relaxed text-ink-700">
          {p.body.map((b, i) =>
            b.h ? <h2 key={i} className="pt-4 font-heading text-2xl font-semibold">{b.h}</h2>
              : b.list ? (
                <ul key={i} className="space-y-2.5">
                  {b.list.map((li) => <li key={li} className="flex gap-2.5"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-500" />{li}</li>)}
                </ul>
              )
              : <p key={i}>{b.p}</p>
          )}
          <div className="mt-10 rounded-2xl bg-brand-700 p-6 text-white">
            <p className="font-heading text-xl font-semibold text-white">Need expert help?</p>
            <p className="mt-1 text-sm text-brand-100">Talk to {SITE.name} about your construction or property plans.</p>
            <a href={whatsappLink(`Hi ${SITE.name}, I read your article "${p.title}" and have a question.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-4"><WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp</a>
          </div>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-ink-200 p-5">
            <h2 className="text-lg font-semibold">Free construction quote</h2>
            <p className="mb-4 mt-1 text-xs text-ink-500">Get an estimate for your plot.</p>
            <QuoteForm columns={1} />
          </div>
        </aside>
      </div>

      <section className="bg-ink-50/60 py-14">
        <div className="container-x">
          <h2 className="font-heading text-3xl font-semibold">More articles</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">{more.map((x) => <PostCard key={x.slug} p={x} />)}</div>
        </div>
      </section>
    </article>
  )
}
