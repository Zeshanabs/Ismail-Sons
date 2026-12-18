import { Link, useSearchParams } from 'react-router-dom'
import { CalendarDays, Clock, ArrowRight } from 'lucide-react'
import { POSTS, formatDate } from '../data/blog'
import { PAGES, tx } from '../data/pages'
import { SITE } from '../data/site'
import { Img, PageHero } from '../components/ui'
import { useSeo } from '../lib/seo'

export function PostCard({ p, large = false }) {
  return (
    <Link to={`/blog/${p.slug}`} className={`group flex overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm transition hover:shadow-xl hover:shadow-ink-900/10 ${large ? 'flex-col lg:col-span-2 lg:flex-row' : 'flex-col'}`}>
      <div className={`overflow-hidden ${large ? 'aspect-[16/9] lg:aspect-auto lg:w-1/2' : 'aspect-[16/9]'}`}>
        <Img src={p.image} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <div className={`flex flex-1 flex-col p-6 ${large ? 'lg:p-10' : ''}`}>
        <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">{p.category}</span>
        <h2 className={`mt-2 font-heading font-semibold text-ink-900 group-hover:text-brand-600 ${large ? 'text-3xl' : 'text-xl'}`}>{p.title}</h2>
        <p className="mt-2 text-sm text-ink-500">{p.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-5 text-xs text-ink-500">
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" />{formatDate(p.date)}</span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{p.readTime}</span>
          </span>
          <ArrowRight className="h-4 w-4 text-ink-900 transition group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}

export default function Blog() {
  useSeo({ title: 'Blog — Construction & Property Insights', description: `Construction costs, property buying tips and real estate marketing advice from ${SITE.name}.` })
  const [sp, setSp] = useSearchParams()
  const cat = sp.get('category') || 'All'
  const cats = ['All', ...new Set(POSTS.map((p) => p.category))]
  const list = POSTS.filter((p) => cat === 'All' || p.category === cat).sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <PageHero eyebrow={tx(PAGES.blog.hero.eyebrow)} title={tx(PAGES.blog.hero.title)} subtitle={tx(PAGES.blog.hero.subtitle)} image={PAGES.blog.hero.image} />
      <section className="container-x py-12">
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setSp(c === 'All' ? {} : { category: c }, { replace: true })} aria-pressed={cat === c}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? 'bg-brand-700 text-white' : 'bg-ink-50 text-ink-700 hover:bg-ink-100'}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {list.map((p, i) => <PostCard key={p.slug} p={p} large={i === 0 && cat === 'All'} />)}
        </div>
      </section>
    </>
  )
}
