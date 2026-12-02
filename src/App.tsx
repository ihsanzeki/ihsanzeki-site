import { useEffect, useState } from 'react';
import { ExternalLink, Moon, PencilLine, Sun } from 'lucide-react';
import {
  BlogPost,
  Language,
  MobileApp,
  ProfileData,
  TabId,
  Theme,
  TrainingNote,
} from './types';
import {
  IMAGES,
  INITIAL_BLOG_POSTS,
  INITIAL_PROFILE,
  INITIAL_TRAINING_NOTES,
  MOBILE_APPS,
  UI_COPY,
} from './data/content';
import { ResilientImage } from './components/ResilientImage';
import { RunningSection } from './components/RunningSection';
import { AppsSection } from './components/AppsSection';
import { BlogSection } from './components/BlogSection';
import { PrivacyModal } from './components/PrivacyModal';
import { ProfileCvModal } from './components/ProfileCvModal';
import { AppShowcaseView } from './components/AppShowcaseView';

const STORAGE_KEYS = {
  theme: 'site_theme',
  lang: 'site_lang',
  profile: 'site_profile_v3',
  notes: 'site_training_notes_v1',
  posts: 'site_blog_posts_v2',
};

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      return saved === 'en' ? 'en' : 'tr';
    } catch {
      return 'tr';
    }
  });

  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [showcaseApp, setShowcaseApp] = useState<MobileApp | null>(null);
  const [privacyApp, setPrivacyApp] = useState<MobileApp | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [composeSignal, setComposeSignal] = useState(0);

  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const rawV3 = localStorage.getItem(STORAGE_KEYS.profile);
      if (rawV3) {
        return { ...INITIAL_PROFILE, ...(JSON.parse(rawV3) as Partial<ProfileData>) };
      }
      const rawPrev =
        localStorage.getItem('site_profile_v2') ||
        localStorage.getItem('site_profile_v1');
      if (rawPrev) {
        const prev = JSON.parse(rawPrev) as Partial<ProfileData>;
        return {
          ...INITIAL_PROFILE,
          customPhotoDataUrl: prev.customPhotoDataUrl ?? null,
        };
      }
    } catch {
      // Ignore malformed storage
    }
    return INITIAL_PROFILE;
  });

  const [trainingNotes, setTrainingNotes] = useState<TrainingNote[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.notes);
      if (raw) {
        const parsed = JSON.parse(raw) as TrainingNote[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore malformed storage
    }
    return INITIAL_TRAINING_NOTES;
  });

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.posts);
      if (raw) {
        const parsed = JSON.parse(raw) as BlogPost[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore malformed storage
    }
    return INITIAL_BLOG_POSTS;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'tr'
        ? `${profile.fullName} — Yazılım, Koşu & Mobil Uygulamalar`
        : `${profile.fullName} — Software, Running & Mobile Apps`;
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // Ignore storage error
    }
  }, [lang, profile.fullName]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore storage error
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(trainingNotes));
    } catch {
      // Ignore storage error
    }
  }, [trainingNotes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(blogPosts));
    } catch {
      // Ignore storage error
    }
  }, [blogPosts]);

  // Direct URL hash support for app showcase pages (#app/splitandtravel, #app/myrunningassistant) and privacy policies (#privacy/...)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash.startsWith('privacy/')) {
        const appId = hash.replace('privacy/', '');
        const match = MOBILE_APPS.find((a) => a.id === appId);
        if (match) {
          setPrivacyApp(match);
        }
      } else if (hash.startsWith('app/')) {
        const appId = hash.replace('app/', '');
        const match = MOBILE_APPS.find((a) => a.id === appId);
        if (match) {
          setActiveTab('apps');
          setShowcaseApp(match);
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleOpenPrivacy = (app: MobileApp) => {
    setPrivacyApp(app);
    window.history.replaceState(null, '', `#privacy/${app.id}`);
  };

  const handleClosePrivacy = () => {
    setPrivacyApp(null);
    if (window.location.hash.startsWith('#privacy/')) {
      const fallbackHash = showcaseApp ? `#app/${showcaseApp.id}` : window.location.pathname;
      window.history.replaceState(null, '', fallbackHash);
    }
  };

  const handleOpenShowcase = (app: MobileApp) => {
    setActiveTab('apps');
    setShowcaseApp(app);
    window.history.replaceState(null, '', `#app/${app.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromShowcase = () => {
    setShowcaseApp(null);
    if (window.location.hash.startsWith('#app/')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const handleNavigate = (tab: TabId) => {
    setActiveTab(tab);
    setShowcaseApp(null);
    if (window.location.hash.startsWith('#app/')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddTrainingNote = (note: Omit<TrainingNote, 'id' | 'isCustom'>) => {
    const created: TrainingNote = {
      ...note,
      id: `note-${Date.now()}`,
      isCustom: true,
    };
    setTrainingNotes((prev) => [created, ...prev]);
  };

  const handleDeleteTrainingNote = (id: string) => {
    setTrainingNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const handleAddBlogPost = (post: Omit<BlogPost, 'id' | 'isCustom'>) => {
    const created: BlogPost = {
      ...post,
      id: `post-${Date.now()}`,
      isCustom: true,
    };
    setBlogPosts((prev) => [created, ...prev]);
  };

  const handleDeleteBlogPost = (id: string) => {
    setBlogPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const copy = UI_COPY[lang];
  const tabs: { id: TabId; label: string }[] = [
    { id: 'overview', label: copy.nav.overview },
    { id: 'running', label: copy.nav.running },
    { id: 'apps', label: copy.nav.apps },
    { id: 'blog', label: copy.nav.blog },
  ];

  const activePhoto = profile.customPhotoDataUrl || IMAGES.profile;

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-200">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('overview');
            }}
            className="text-lg font-bold tracking-tight font-display text-zinc-900 dark:text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {profile.fullName}
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavigate(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    isActive
                      ? 'border-blue-600 dark:border-blue-400 text-zinc-900 dark:text-zinc-50'
                      : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveTab('blog');
                setShowcaseApp(null);
                setComposeSignal((s) => s + 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.ctaWrite}
            </button>
          </div>
        </div>

        {/* Mobile single-line tab navigation */}
        <nav
          className="md:hidden border-t border-zinc-200 dark:border-zinc-800 px-4 flex items-center justify-between gap-2 overflow-x-auto"
          aria-label="Mobile Navigation"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleNavigate(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-3 px-2 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                  isActive
                    ? 'border-blue-600 dark:border-blue-400 text-zinc-900 dark:text-zinc-50'
                    : 'border-transparent text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 space-y-16 sm:space-y-20">
        {/* Workspace Utility Toolbar: Language (TR/EN) & Theme (Light/Dark) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {profile.fullName} <span aria-hidden="true">/</span>{' '}
            <span className="text-zinc-900 dark:text-zinc-200 font-medium">
              {showcaseApp
                ? showcaseApp.name
                : tabs.find((t) => t.id === activeTab)?.label}
            </span>
          </p>

          <div className="flex items-center gap-3">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
              role="group"
              aria-label="Language Selector"
            >
              <button
                type="button"
                onClick={() => setLang('tr')}
                className={`min-h-[32px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'tr'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`min-h-[32px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              aria-label={theme === 'light' ? copy.themeDark : copy.themeLight}
              className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
            >
              {theme === 'light' ? (
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{theme === 'light' ? copy.themeDark : copy.themeLight}</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Overview (Profile + Resume/CV + Summary of Running, Apps, Blog) */}
        {activeTab === 'overview' && (
          <div className="space-y-20">
            {/* Hero Split + 4-Column Key Highlights */}
            <section className="space-y-12" aria-labelledby="hero-heading">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                  <div className="space-y-5">
                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                      {lang === 'tr' ? profile.kickerTr : profile.kickerEn}
                    </p>
                    <h1
                      id="hero-heading"
                      className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.12] text-balance"
                    >
                      {lang === 'tr' ? profile.headlineTr : profile.headlineEn}
                    </h1>
                    <div className="space-y-4 max-w-[65ch] text-base leading-[1.7] text-zinc-600 dark:text-zinc-300 dark:tracking-[0.01em]">
                      <p>{lang === 'tr' ? profile.bio1Tr : profile.bio1En}</p>
                      <p>{lang === 'tr' ? profile.bio2Tr : profile.bio2En}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => handleNavigate('apps')}
                      className="min-h-[44px] px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
                    >
                      {copy.heroPrimaryAction}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavigate('running')}
                      className="min-h-[44px] px-5 py-2.5 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      {copy.heroSecondaryAction}
                    </button>
                    {profile.linkedinUrl && (
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{copy.linkedinProfileBtn}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative group overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 aspect-square lg:aspect-auto lg:h-full min-h-[320px]">
                    <ResilientImage
                      src={activePhoto}
                      alt={
                        lang === 'tr'
                          ? `${profile.fullName} profil fotoğrafı`
                          : `Profile portrait of ${profile.fullName}`
                      }
                      fallbackLabel={profile.fullName}
                      className="w-full h-full object-cover"
                      containerClassName="w-full h-full"
                    />
                    <button
                      type="button"
                      onClick={() => setIsProfileModalOpen(true)}
                      className="absolute bottom-3 right-3 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-950/75 text-white hover:bg-zinc-950 backdrop-blur-xs transition-colors"
                    >
                      {lang === 'tr' ? 'Fotoğrafı Değiştir' : 'Change Photo'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Full-width 4-column Key Highlights Strip */}
              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-zinc-200 dark:border-zinc-800">
                {copy.stats.map((stat, idx) => (
                  <div key={idx} className="space-y-1">
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">{stat.label}</dt>
                    <dd className="text-2xl sm:text-3xl font-semibold font-mono-num tracking-tight text-zinc-900 dark:text-zinc-50">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* CV & LinkedIn Experience / Education Section */}
            <section className="space-y-8" aria-labelledby="cv-heading">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800">
                <div>
                  <h2
                    id="cv-heading"
                    className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
                  >
                    {copy.cvHeading}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400">
                    {copy.cvSub}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsProfileModalOpen(true)}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  <PencilLine className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.editProfileBtn}</span>
                </button>
              </div>

              {profile.experiences.length === 0 && profile.education.length === 0 ? (
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 text-sm text-zinc-600 dark:text-zinc-400">
                  {copy.cvEmptyExp}
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-8 space-y-4">
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {copy.experienceLabel}
                    </h3>
                    <div className="space-y-4">
                      {profile.experiences.map((exp) => (
                        <article
                          key={exp.id}
                          className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 space-y-2"
                        >
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            {[exp.period, exp.location].filter(Boolean).join(' · ')}
                          </p>
                          <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                            {exp.role}
                          </h4>
                          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                            {exp.organization}
                          </p>
                          {exp.summary && (
                            <p className="pt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 dark:tracking-[0.01em]">
                              {exp.summary}
                            </p>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 space-y-4">
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {copy.educationLabel}
                    </h3>
                    {profile.education.length === 0 ? (
                      <div className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {copy.cvEmptyExp}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {profile.education.map((edu) => (
                          <article
                            key={edu.id}
                            className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 space-y-1.5"
                          >
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">
                              {edu.period}
                            </p>
                            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                              {edu.degree}
                            </h4>
                            <p className="text-xs text-zinc-600 dark:text-zinc-300">
                              {edu.school}
                            </p>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </section>

            {/* Preview: Running & Marathons */}
            <RunningSection
              lang={lang}
              trainingNotes={trainingNotes}
              onAddNote={handleAddTrainingNote}
              onDeleteNote={handleDeleteTrainingNote}
              compact
              onViewAll={() => handleNavigate('running')}
            />

            {/* Preview: Mobile Apps (Split&Travel and My Running Assistant) */}
            <AppsSection
              lang={lang}
              onOpenPrivacy={handleOpenPrivacy}
              onOpenShowcase={handleOpenShowcase}
              compact
              onViewAll={() => handleNavigate('apps')}
            />

            {/* Preview: Blog */}
            <BlogSection
              lang={lang}
              posts={blogPosts}
              onAddPost={handleAddBlogPost}
              onDeletePost={handleDeleteBlogPost}
              compact
              onViewAll={() => handleNavigate('blog')}
            />
          </div>
        )}

        {/* Tab 2: Running & Marathon History */}
        {activeTab === 'running' && (
          <RunningSection
            lang={lang}
            trainingNotes={trainingNotes}
            onAddNote={handleAddTrainingNote}
            onDeleteNote={handleDeleteTrainingNote}
          />
        )}

        {/* Tab 3: Mobile Apps (List or Dedicated Showcase View) */}
        {activeTab === 'apps' &&
          (showcaseApp ? (
            <AppShowcaseView
              app={showcaseApp}
              lang={lang}
              onBack={handleBackFromShowcase}
              onOpenPrivacy={handleOpenPrivacy}
            />
          ) : (
            <AppsSection
              lang={lang}
              onOpenPrivacy={handleOpenPrivacy}
              onOpenShowcase={handleOpenShowcase}
            />
          ))}

        {/* Tab 4: Blog */}
        {activeTab === 'blog' && (
          <BlogSection
            lang={lang}
            posts={blogPosts}
            onAddPost={handleAddBlogPost}
            onDeletePost={handleDeleteBlogPost}
            composeOpenSignal={composeSignal}
          />
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <p>{copy.footerNote}</p>
          <div className="flex flex-wrap items-center gap-4">
            {MOBILE_APPS.map((app) => (
              <a
                key={app.id}
                href={`#app/${app.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenShowcase(app);
                }}
                className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                {app.name}
              </a>
            ))}
            {MOBILE_APPS.map((app) => (
              <a
                key={`priv-${app.id}`}
                href={`#privacy/${app.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenPrivacy(app);
                }}
                className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                {app.name} {copy.privacyPolicyBtn}
              </a>
            ))}
            <a
              href="mailto:iletisim@ihsanzeki.dev"
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              {copy.footerContact}
            </a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <PrivacyModal app={privacyApp} lang={lang} onClose={handleClosePrivacy} />
      <ProfileCvModal
        isOpen={isProfileModalOpen}
        lang={lang}
        profile={profile}
        onSave={setProfile}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </div>
  );
}
