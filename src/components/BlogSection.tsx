import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, PenSquare, Search, Trash2, X } from 'lucide-react';
import { BlogPost, Language } from '../types';
import { UI_COPY } from '../data/content';

interface BlogSectionProps {
  lang: Language;
  posts: BlogPost[];
  onAddPost: (post: Omit<BlogPost, 'id' | 'isCustom'>) => void;
  onDeletePost: (id: string) => void;
  compact?: boolean;
  onViewAll?: () => void;
  composeOpenSignal?: number;
}

export function BlogSection({
  lang,
  posts,
  onAddPost,
  onDeletePost,
  compact = false,
  onViewAll,
  composeOpenSignal = 0,
}: BlogSectionProps) {
  const copy = UI_COPY[lang];
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'Engineering' | 'Running' | 'Product'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isComposing, setIsComposing] = useState(false);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Engineering' | 'Running' | 'Product'>('Engineering');
  const [excerpt, setExcerpt] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (composeOpenSignal > 0 && !compact) {
      setIsComposing(true);
    }
  }, [composeOpenSignal, compact]);

  useEffect(() => {
    if (!activePost) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePost]);

  const resolvePostText = (post: BlogPost) => {
    if (post.localized) {
      return post.localized[lang];
    }
    return {
      title: post.title,
      date: post.date,
      excerpt: post.excerpt,
      content: post.content,
    };
  };

  const filteredPosts = posts.filter((post) => {
    const matchesCat = categoryFilter === 'all' ? true : post.category === categoryFilter;
    if (!matchesCat) return false;
    if (!searchQuery.trim()) return true;
    const text = resolvePostText(post);
    const q = searchQuery.toLowerCase();
    return text.title.toLowerCase().includes(q) || text.excerpt.toLowerCase().includes(q);
  });

  const displayedPosts = compact ? filteredPosts.slice(0, 3) : filteredPosts;

  const handlePublish = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const paragraphs = body
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const wordCount = body.trim().split(/\s+/).length;
    const readTimeMin = Math.max(1, Math.round(wordCount / 180));

    const formattedDate = new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date());

    onAddPost({
      title: title.trim(),
      category,
      date: formattedDate,
      readTimeMin,
      excerpt:
        excerpt.trim() ||
        (paragraphs[0]?.slice(0, 140) + (paragraphs[0]?.length > 140 ? '…' : '')),
      content: paragraphs.length > 0 ? paragraphs : [body.trim()],
    });

    setTitle('');
    setExcerpt('');
    setBody('');
    setIsComposing(false);
  };

  return (
    <section className="space-y-8" aria-labelledby="blog-heading">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h2
            id="blog-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            {copy.sectionTitles.blog}
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400">
            {copy.sectionTitles.blogSub}
          </p>
        </div>

        {compact && onViewAll ? (
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>{copy.viewAll}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsComposing((prev) => !prev)}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <PenSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.newPostBtn}</span>
          </button>
        )}
      </div>

      {/* Filter & Search Toolbar (only in full Blog tab) */}
      {!compact && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 self-start"
            role="group"
            aria-label="Blog Categories"
          >
            {(['all', 'Engineering', 'Running', 'Product'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === cat
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {copy.blogFilters[cat]}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full min-h-[40px] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 pl-10 pr-4 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>
      )}

      {/* Compose Form */}
      {isComposing && !compact && (
        <form
          onSubmit={handlePublish}
          className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {copy.postForm.heading}
            </h3>
            <button
              type="button"
              onClick={() => setIsComposing(false)}
              aria-label={copy.closeBtn}
              className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={copy.postForm.title}
              className="md:col-span-2 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as 'Engineering' | 'Running' | 'Product')
              }
              aria-label={copy.postForm.category}
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-blue-600"
            >
              <option value="Engineering">{copy.blogFilters.Engineering}</option>
              <option value="Running">{copy.blogFilters.Running}</option>
              <option value="Product">{copy.blogFilters.Product}</option>
            </select>
          </div>

          <input
            type="text"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder={copy.postForm.excerpt}
            className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
          />

          <textarea
            required
            rows={6}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={copy.postForm.body}
            className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-4 py-3 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
          />

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsComposing(false)}
              className="min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              {copy.postForm.cancel}
            </button>
            <button
              type="submit"
              className="min-h-[40px] px-5 py-2 text-xs font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              {copy.postForm.publish}
            </button>
          </div>
        </form>
      )}

      {/* Post List */}
      {displayedPosts.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
          {copy.noPosts}
        </div>
      ) : (
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
          {displayedPosts.map((post) => {
            const text = resolvePostText(post);
            return (
              <article
                key={post.id}
                className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40 transition-colors"
              >
                <div className="max-w-2xl space-y-2">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {copy.blogFilters[post.category]} <span aria-hidden="true">·</span>{' '}
                    {text.date} <span aria-hidden="true">·</span>{' '}
                    <span className="font-mono-num">
                      {post.readTimeMin} {copy.minRead}
                    </span>
                  </p>
                  <h3 className="text-xl font-editorial font-medium tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="text-left hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      {text.title}
                    </button>
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 dark:tracking-[0.01em]">
                    {text.excerpt}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {post.isCustom && !compact && (
                    pendingDeleteId === post.id ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onDeletePost(post.id);
                            setPendingDeleteId(null);
                          }}
                          className="min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition-colors whitespace-nowrap shrink-0"
                        >
                          {copy.confirmYes}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(null)}
                          className="min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 whitespace-nowrap shrink-0"
                        >
                          {copy.confirmNo}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(post.id)}
                        aria-label={copy.deleteNote}
                        className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    {copy.readMore}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Distraction-Free Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 backdrop-blur-xs p-4 sm:p-6"
          onClick={() => setActivePost(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-reader-title"
        >
          <article
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl p-6 sm:p-10 text-zinc-900 dark:text-zinc-100"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const text = resolvePostText(activePost);
              return (
                <>
                  <div className="flex items-start justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800">
                    <div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {copy.blogFilters[activePost.category]} <span aria-hidden="true">·</span>{' '}
                        {text.date} <span aria-hidden="true">·</span>{' '}
                        <span className="font-mono-num">
                          {activePost.readTimeMin} {copy.minRead}
                        </span>
                      </p>
                      <h2
                        id="blog-reader-title"
                        className="mt-2 text-2xl sm:text-3xl font-editorial font-medium tracking-tight text-balance"
                      >
                        {text.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePost(null)}
                      aria-label={copy.closeBtn}
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-6 space-y-5 max-w-[65ch]">
                    {text.content.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-base leading-[1.75] text-zinc-700 dark:text-zinc-300 dark:tracking-[0.01em]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </>
              );
            })()}
          </article>
        </div>
      )}
    </section>
  );
}
