import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import { AnimatedBackground } from './components/effects/AnimatedBackground'
import { CursorLayer } from './components/effects/CursorLayer'
import { PageTransition } from './components/effects/Motion'
import { Preloader } from './components/effects/Preloader'
import { Sidebar } from './components/Sidebar'
import { profile, site } from './content'
import { effects } from './content/effects'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Evidence } from './pages/Evidence'
import { Home } from './pages/Home'
import { ProjectDetail } from './pages/ProjectDetail'
import { ProjectsPage } from './pages/ProjectsPage'

/* ===========================================================================
   APP
   ---------------------------------------------------------------------------
   Five pages, following the guideline's page anatomy, plus one page per
   project:

     /                    Home      name, headline, pitch, best work
     /about               About     the 10-15 sentence summary, skills, history
     /projects            Projects  all case studies
     /projects/:slug      one case study
     /evidence            Evidence  thesis, talks, contributions
     /contact             Contact   email, AI note, licences

   Separate addresses matter: you can send a recruiter straight to the one
   project that matches their advert, rather than to the top of a long page
   with a request to scroll.

   The three effect layers are mounted here, outside the router, so they are
   not torn down and rebuilt on every navigation. Each one returns null if it
   is switched off in src/content/effects.ts, or if the visitor has asked for
   reduced motion.

   IMPORTANT FOR DEPLOYMENT: this is client-side routing, so the host must
   serve index.html for every path, or a direct visit to /projects/something
   returns 404. netlify.toml does that. Deploying elsewhere needs the
   equivalent rule -- see README section 7.
   =========================================================================== */

/* Read once at module load. `new Date()` returns a different value on every
   call, which makes a component that reads it during render impure. */
const YEAR = new Date().getFullYear()

export default function App() {
  return (
    <Router>
      {effects.background.enabled && <AnimatedBackground />}
      {effects.cursor.enabled && <CursorLayer />}
      <Preloader />

      <Sidebar />

      {/* The sidebar is fixed and 19rem wide on large screens, so the content
          is inset by the same amount. Below that the sidebar becomes a top bar
          and the inset disappears. */}
      <div className="relative lg:pl-[19rem]">
        {/* target of the "Skip to content" link in Sidebar */}
        <main id="main">
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              {site.pages.about && <Route path="/about" element={<About />} />}
              {site.pages.projects && <Route path="/projects" element={<ProjectsPage />} />}
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              {site.pages.evidence && <Route path="/evidence" element={<Evidence />} />}
              {site.pages.contact && <Route path="/contact" element={<Contact />} />}
              {/* anything unrecognised falls back to Home */}
              <Route path="*" element={<Home />} />
            </Routes>
          </PageTransition>
        </main>

        <footer className="border-t border-border px-5 py-8 sm:px-8">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs text-ink-faint">
              {profile.name} &middot; {YEAR}
            </p>
            <p className="font-mono text-xs text-ink-faint">
              React, Vite and Tailwind. Credits on the contact page.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  )
}
