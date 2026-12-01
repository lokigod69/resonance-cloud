import { Suspense, useEffect } from 'react'
import { lazyWithRetry } from '@/utils/lazyWithRetry'
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AuthContext, useAuth, useAuthState } from '@/hooks/useAuth'
import type { AuthState } from '@/hooks/useAuth'
import { useTranslation } from '@/hooks/useTranslation'
import { resolvePageDocumentLocale } from '@/hooks/useLandingLocale'
import { ThemeProvider } from '@/contexts/ThemeProvider'
import { SkinProvider } from '@/contexts/SkinProvider'
import { useSkin } from '@/contexts/SkinContext'
import { LanguageProvider } from '@/contexts/LanguageProvider'
import { DialogProvider } from '@/contexts/DialogProvider'
import { useDialogs } from '@/contexts/DialogContext'
import { ToastProvider } from '@/components/ToastProvider'
import { useToast } from '@/components/Toast'
import { AppLayout } from '@/components/layout/AppLayout'
import PolishGlassLayout from '@/components/layout/PolishGlassLayout'
import FerrariAdminLayout from '@/layouts/FerrariAdminLayout'
import AdminRoute from '@/components/AdminRoute'
import { LingwaveLoader } from '@/components/ui/LingwaveLoader'
import { useCapacitorDeepLinks } from '@/hooks/useCapacitorDeepLinks'
import {
  getPrimaryNavRouteImports,
  prefetchRouteImport,
  routeImports,
  scheduleIdleRoutePrefetch,
} from '@/routes/routeImports'
import { VISUAL_LENS_ENABLED } from '@/lib/productFlags'
import { hasLocallyChosenTargetLanguage } from '@/lib/targetLanguage'
import { analytics, ANALYTICS_ENTRY_PATH, classifyEntryPath } from '@/lib/analytics'
import { isConstrainedConnection } from '@/lib/network'
import { invalidatePlan } from '@/hooks/usePlan'
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary'
import { RECALL_QUEUE_ERROR_EVENT, recallAttemptQueue, type RecallQueueErrorDetail } from '@/lib/recallAttemptQueue'

const LandingPage = lazyWithRetry(routeImports.landingPage, 'landing-page')
const Login = lazyWithRetry(routeImports.login, 'login')
const ProfileModal = lazyWithRetry(() => import('@/components/ProfileModal'), 'profile-modal')
const RedeemCodeDialog = lazyWithRetry(
  () => import('@/components/RedeemCodeDialog').then((mod) => ({ default: mod.RedeemCodeDialog })),
  'redeem-code-dialog',
)
const PlansPage = lazyWithRetry(() => import('@/pages/PlansPage'), 'plans-page')
const ResetPassword = lazyWithRetry(routeImports.resetPassword, 'reset-password')
const Onboarding = lazyWithRetry(routeImports.onboarding, 'onboarding')
const SharePage = lazyWithRetry(routeImports.sharePage, 'share-page')
// The /a /b /landing/* experiment routes were unshipped 2026-07-27 (beta trim):
// they carried the dead Sonanda brand and a "Not built" placeholder into prod.
// The pages were deleted 2026-09-26; their last version is in git history.
const Dashboard = lazyWithRetry(routeImports.dashboard, 'dashboard')
const DashboardPG = lazyWithRetry(routeImports.dashboardPG, 'dashboard-pg')
const Lens = lazyWithRetry(routeImports.lens, 'lens')
const Today = lazyWithRetry(routeImports.today, 'today')
const PictureBooks = lazyWithRetry(routeImports.pictureBooks, 'picture-books')
const GuidedCheckpoint = lazyWithRetry(routeImports.guidedCheckpoint, 'guided-checkpoint')
const CategoryListPage = lazyWithRetry(routeImports.categoryList, 'category-list')
const CategoryDetailPage = lazyWithRetry(routeImports.categoryDetail, 'category-detail')
const LevelDetailPage = lazyWithRetry(routeImports.levelDetail, 'level-detail')
const Generate = lazyWithRetry(routeImports.generate, 'generate')
const GenerateGO = lazyWithRetry(routeImports.generateGO, 'generate-go')
const Decks = lazyWithRetry(routeImports.decks, 'decks')
const DecksPG = lazyWithRetry(routeImports.decksPG, 'decks-pg')
const DeckView = lazyWithRetry(routeImports.deckView, 'deck-view')
const DeckViewPG = lazyWithRetry(routeImports.deckViewPG, 'deck-view-pg')
const VideoPlayer = lazyWithRetry(routeImports.videoPlayer, 'video-player')
const Study = lazyWithRetry(routeImports.study, 'study')
const StudyPG = lazyWithRetry(routeImports.studyPG, 'study-pg')
const StudyImage = lazyWithRetry(routeImports.studyImage, 'study-image')
const StudyImagePG = lazyWithRetry(routeImports.studyImagePG, 'study-image-pg')
const StudyModeSelector = lazyWithRetry(routeImports.studyModeSelector, 'study-mode-selector')
const StudyFlashcard = lazyWithRetry(routeImports.studyFlashcard, 'study-flashcard')
const StudyType = lazyWithRetry(routeImports.studyType, 'study-type')
const StudyAudio = lazyWithRetry(routeImports.studyAudio, 'study-audio')
const StudyCanvas = lazyWithRetry(routeImports.studyCanvas, 'study-canvas')
const CanvasDeckPicker = lazyWithRetry(routeImports.canvasDeckPicker, 'canvas-deck-picker')
const Music = lazyWithRetry(routeImports.music, 'music')
const MusicPG = lazyWithRetry(routeImports.musicPG, 'music-pg')
const Speak = lazyWithRetry(routeImports.speak, 'speak')
const ScriptLab = lazyWithRetry(routeImports.scriptLab, 'script-lab')
const Users = lazyWithRetry(routeImports.adminUsers, 'admin-users')
const Content = lazyWithRetry(routeImports.adminContent, 'admin-content')
const Metrics = lazyWithRetry(routeImports.adminMetrics, 'admin-metrics')
const Queue = lazyWithRetry(routeImports.adminQueue, 'admin-queue')
const Profiles = lazyWithRetry(routeImports.adminProfiles, 'admin-profiles')
const Voices = lazyWithRetry(routeImports.adminVoices, 'admin-voices')
const Quotas = lazyWithRetry(routeImports.adminQuotas, 'admin-quotas')
const Layer2Lab = lazyWithRetry(routeImports.adminLayer2Lab, 'admin-layer2-lab')
const CurriculumImageSets = lazyWithRetry(routeImports.adminCurriculumImageSets, 'admin-curriculum-image-sets')
const ObservabilityAggregate = lazyWithRetry(routeImports.adminObservabilityAggregate, 'admin-observability-aggregate')
const ObservabilityWordDetail = lazyWithRetry(routeImports.adminObservabilityWordDetail, 'admin-observability-word-detail')
const ObservabilityCost = lazyWithRetry(routeImports.adminObservabilityCost, 'admin-observability-cost')
const SlicerGame = lazyWithRetry(routeImports.slicerGame, 'slicer-game')
const SurfGame = lazyWithRetry(routeImports.surfGame, 'surf-game')

function RouteSuspenseFallback() {
  return <LingwaveLoader fullScreen />
}

function FullScreenRouteLoading() {
  return <LingwaveLoader fullScreen />
}

function shouldWaitForProfileGate(auth: AuthState) {
  return Boolean(
    auth.session &&
    !auth.profileLoadError &&
    (!auth.profileReady || auth.profileLoading)
  )
}

function shouldRedirectToOnboarding(auth: AuthState, pathname: string) {
  const { session, profile, profileReady, profileLoading, profileLoadError } = auth

  // The gate is the TARGET language, not base_language: profiles.base_language
  // carries a DB default ('English'), so a gate on it never fires — confirmed in
  // production 2026-07-27, which is how onboarding shipped as dead code. The
  // profile column is the durable answer; the local flag covers the window
  // before migration 20260727090000 is applied and any write-failure fallback.
  return Boolean(
    session &&
    profileReady &&
    !profileLoading &&
    !profileLoadError &&
    profile &&
    !profile.target_language?.trim() &&
    !hasLocallyChosenTargetLanguage(session.user.id) &&
    pathname !== '/onboarding'
  )
}

function ProtectedRoute() {
  const auth = useAuth()
  const location = useLocation()
  const { skin } = useSkin()

  // Start the home chunk download while the profile gate is still closed: the
  // route element (and therefore its import) only mounts once the gate opens,
  // which used to serialize "profile round trip" → "chunk download" (D-08).
  useEffect(() => {
    if (!auth.session) return
    prefetchRouteImport(skin === 'glassy' ? routeImports.dashboardPG : routeImports.dashboard)
  }, [auth.session, skin])

  if (auth.loading || shouldWaitForProfileGate(auth)) {
    return <FullScreenRouteLoading />
  }

  if (!auth.session) {
    return <Navigate to="/login" replace />
  }

  if (shouldRedirectToOnboarding(auth, location.pathname)) {
    return <Navigate to="/onboarding" replace state={{ from: location }} />
  }

  return <Outlet />
}

function OnboardingRoute() {
  const { session, loading: authLoading } = useAuth()

  if (authLoading) {
    return <FullScreenRouteLoading />
  }

  if (!session) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

function PublicRoute() {
  const auth = useAuth()
  const location = useLocation()

  if (auth.loading || shouldWaitForProfileGate(auth)) {
    return <FullScreenRouteLoading />
  }

  if (auth.session) {
    if (shouldRedirectToOnboarding(auth, location.pathname)) {
      return <Navigate to="/onboarding" replace state={{ from: location }} />
    }

    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}

function AuthProvider({ children }: { children: React.ReactNode }) {
  const authState = useAuthState()
  return <AuthContext.Provider value={authState}>{children}</AuthContext.Provider>
}

function AppRoutes() {
  const { skin } = useSkin()
  const { session } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  useCapacitorDeepLinks(navigate)

  // Warm the primary-nav route chunks so in-app transitions are cache hits.
  // Only for signed-in users: logged-out visitors on the landing page should
  // not pay for app chunks they may never open. Idle-only with a long timeout,
  // and never on metered / 2G links: the prefetch used to fire within 1.5 s and
  // compete with the home's own chunk graph on slow phones (D-07).
  useEffect(() => {
    if (!session || isConstrainedConnection()) return
    return scheduleIdleRoutePrefetch(getPrimaryNavRouteImports(skin), 10_000)
  }, [skin, session])

  return (
    <RouteErrorBoundary resetKey={location.pathname}>
    <Suspense fallback={<RouteSuspenseFallback />}>
    <Routes>
      {/* Fully public routes — no auth, no redirect */}
      <Route path="/share/:shareId" element={<SharePage />} />
      <Route path="/v/:shareId" element={<SharePage />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Public routes */}
      <Route element={<PublicRoute />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Onboarding (auth required, no layout, no base_language check) */}
      <Route element={<OnboardingRoute />}>
        <Route path="/onboarding" element={<Onboarding />} />
      </Route>

      {/* Protected routes with layout */}
      <Route element={<ProtectedRoute />}>
        {/* Video player is full-screen, no layout */}
        <Route path="/deck/:id/word/:wordId" element={<VideoPlayer />} />
        <Route
          path="/games/slicer"
          element={<SlicerGame />}
        />
        <Route path="/games/surf" element={<SurfGame />} />
        {/* Canvas is a headerless immersion mode (like the games above) — lifted out of the skin layouts so no global header overlaps its toolbar */}
        <Route path="/study/canvas" element={<StudyCanvas />} />
        {VISUAL_LENS_ENABLED ? <Route path="/lens" element={<Lens />} /> : null}
        <Route path="/today/worlds/:bookId?" element={<PictureBooks />} />

        {/* User-facing routes — skin-aware layout */}
        {skin === 'glassy' ? (
          <Route element={<PolishGlassLayout />}>
            <Route path="/dashboard" element={<DashboardPG />} />
            <Route path="/today" element={<Today />} />
            <Route path="/today/checkpoint" element={<GuidedCheckpoint />} />
            <Route path="/categories" element={<CategoryListPage />} />
            <Route path="/categories/:categorySlug" element={<CategoryDetailPage />} />
            <Route path="/categories/:categorySlug/level/:levelNumber" element={<LevelDetailPage />} />
            <Route path="/categories/:categorySlug/:levelNumber" element={<LevelDetailPage />} />
            <Route path="/decks" element={<DecksPG />} />
            <Route path="/generate" element={<GenerateGO />} />
            <Route path="/deck/:id" element={<DeckViewPG />} />
            <Route path="/study" element={<StudyModeSelector />} />
            <Route path="/study/video" element={<StudyPG />} />
            <Route path="/study/image" element={<StudyImagePG />} />
            <Route path="/study/flashcard" element={<StudyFlashcard />} />
            <Route path="/study/type" element={<StudyType />} />
            <Route path="/study/audio" element={<StudyAudio />} />
            <Route path="/study/canvas/select" element={<CanvasDeckPicker />} />
            <Route path="/alphabet" element={<ScriptLab />} />
            <Route path="/alphabet/:scriptId" element={<ScriptLab />} />
            <Route path="/music" element={<MusicPG />} />
            <Route path="/speak" element={<Speak />} />
            <Route path="/plans" element={<PlansPage />} />
          </Route>
        ) : (
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/today" element={<Today />} />
            <Route path="/today/checkpoint" element={<GuidedCheckpoint />} />
            <Route path="/categories" element={<CategoryListPage />} />
            <Route path="/categories/:categorySlug" element={<CategoryDetailPage />} />
            <Route path="/categories/:categorySlug/level/:levelNumber" element={<LevelDetailPage />} />
            <Route path="/categories/:categorySlug/:levelNumber" element={<LevelDetailPage />} />
            <Route path="/decks" element={<Decks />} />
            <Route path="/generate" element={<Generate />} />
            <Route path="/deck/:id" element={<DeckView />} />
            <Route path="/study" element={<StudyModeSelector />} />
            <Route path="/study/video" element={<Study />} />
            <Route path="/study/image" element={<StudyImage />} />
            <Route path="/study/flashcard" element={<StudyFlashcard />} />
            <Route path="/study/type" element={<StudyType />} />
            <Route path="/study/audio" element={<StudyAudio />} />
            <Route path="/study/canvas/select" element={<CanvasDeckPicker />} />
            <Route path="/alphabet" element={<ScriptLab />} />
            <Route path="/alphabet/:scriptId" element={<ScriptLab />} />
            <Route path="/music" element={<Music />} />
            <Route path="/speak" element={<Speak />} />
            <Route path="/plans" element={<PlansPage />} />
          </Route>
        )}

        {/* Admin routes always use AppLayout regardless of skin */}
        <Route element={<AppLayout />}>
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<Navigate to="/admin/content" replace />} />
            <Route path="/admin/queue" element={<Queue />} />
            <Route path="/admin/profiles" element={<Profiles />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/content" element={<Content />} />
            <Route path="/admin/metrics" element={<Metrics />} />
            <Route path="/admin/voices" element={<Voices />} />
            <Route path="/admin/quotas" element={<Quotas />} />
            <Route path="/admin/layer2-lab" element={<Layer2Lab />} />
            <Route path="/admin/curriculum" element={<CurriculumImageSets />} />
          </Route>
        </Route>

        <Route element={<AdminRoute />}>
          <Route element={<FerrariAdminLayout />}>
            <Route path="/admin/observability/aggregate" element={<ObservabilityAggregate />} />
            <Route path="/admin/observability/cost" element={<ObservabilityCost />} />
            <Route path="/admin/observability/word/:wordId" element={<ObservabilityWordDetail />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Suspense>
    </RouteErrorBoundary>
  )
}

function DocumentLanguageSync() {
  const { locale, localeReady } = useTranslation()
  const location = useLocation()
  const documentLocale = resolvePageDocumentLocale({
    pathname: location.pathname,
    search: location.search,
    browserLanguage: navigator.language,
    appLocale: locale,
  })
  const documentLocaleReady = location.pathname === '/' || localeReady

  useEffect(() => {
    if (!documentLocaleReady) return
    document.documentElement.lang = documentLocale
  }, [documentLocale, documentLocaleReady])

  return null
}

function LocaleReadyBoundary({ children }: { children: React.ReactNode }) {
  const { t, localeReady, localeLoadFailed, retryLocale } = useTranslation()

  if (!localeReady) {
    if (localeLoadFailed) {
      return (
        <main className="flex min-h-dvh items-center justify-center bg-[var(--background)] px-5 text-center">
          <div className="max-w-md rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-7">
            <h1 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {t('errors.route.title')}
            </h1>
            <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
              {t('errors.route.body')}
            </p>
            <button
              type="button"
              onClick={() => { void retryLocale().catch(() => undefined) }}
              className="mt-6 min-h-11 rounded-full bg-[var(--accent)] px-6 py-2.5 font-semibold text-[var(--on-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/30"
            >
              {t('errors.route.retry')}
            </button>
          </div>
        </main>
      )
    }
    return <LingwaveLoader fullScreen />
  }

  return children
}

// Stripe Checkout returns to /dashboard?billing=success|cancelled, but nothing
// read the marker, so a completed purchase ended in silence (owner feedback
// 2026-07-30). Toast the outcome once and strip the param from the URL.
function BillingReturnNotice() {
  const location = useLocation()
  const navigate = useNavigate()
  const { toast } = useToast()
  const { t } = useTranslation()
  const { refreshProfile } = useAuth()

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const billing = params.get('billing')
    if (billing !== 'success' && billing !== 'cancelled') return
    toast(
      billing === 'success' ? t('plans.checkoutSuccess') : t('plans.checkoutCancelled'),
      billing === 'success' ? 'success' : 'info',
    )
    if (billing === 'success') {
      // The plan grant lands via webhook seconds after Stripe redirects back.
      // Re-read entitlements + profile a few times so the badge and credits
      // update without a manual reload (audit 2026-09-03 F-10).
      invalidatePlan()
      for (const delay of [1_500, 4_000, 8_000, 15_000]) {
        window.setTimeout(() => {
          invalidatePlan()
          void refreshProfile()
        }, delay)
      }
    }
    params.delete('billing')
    navigate({ pathname: location.pathname, search: params.toString() }, { replace: true })
  }, [location.pathname, location.search, navigate, refreshProfile, t, toast])

  return null
}

// Portfolio 'visit' — once per SPA boot, after the auth restore settles so a
// logged-in visit carries the user's id. Classifies the path the load actually
// entered on (the catch-all redirect to "/" would otherwise overcount landing).
// Module-level flag: survives StrictMode's double effect invocation.
let visitTracked = false
function VisitPing() {
  const { loading } = useAuth()

  useEffect(() => {
    if (loading || visitTracked) return
    visitTracked = true
    analytics.track('visit', {
      page_type: classifyEntryPath(ANALYTICS_ENTRY_PATH),
      entry_path: ANALYTICS_ENTRY_PATH,
      skin: 'glassy',
    })
  }, [loading])

  return null
}

function RecallQueueBridge() {
  const { user } = useAuth()
  const { toast } = useToast()
  const { t } = useTranslation()

  useEffect(() => {
    const retry = () => { void recallAttemptQueue.drain() }
    const onVisible = () => { if (document.visibilityState === 'visible') retry() }
    const onFailure = (event: Event) => {
      const detail = (event as CustomEvent<RecallQueueErrorDetail>).detail
      toast(t('study.syncFailed'), 'error', { label: t('study.syncRetry'), onClick: detail.retry })
    }
    window.addEventListener('online', retry)
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener(RECALL_QUEUE_ERROR_EVENT, onFailure)
    return () => {
      window.removeEventListener('online', retry)
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener(RECALL_QUEUE_ERROR_EVENT, onFailure)
    }
  }, [t, toast])

  useEffect(() => {
    recallAttemptQueue.setUser(user?.id ?? null)
    return () => recallAttemptQueue.setUser(null)
  }, [user?.id])

  return null
}

function AppShellDialogs() {
  const { profileOpen, setProfileOpen, redeemOpen, setRedeemOpen } = useDialogs()
  return (
    <>
      <Suspense fallback={null}>
        {profileOpen ? <ProfileModal open={profileOpen} onOpenChange={setProfileOpen} /> : null}
        {redeemOpen ? <RedeemCodeDialog open={redeemOpen} onOpenChange={setRedeemOpen} /> : null}
      </Suspense>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
      <SkinProvider>
      <ToastProvider>
      <AuthProvider>
        <LanguageProvider>
          <DialogProvider>
            <DocumentLanguageSync />
            <LocaleReadyBoundary>
              <RecallQueueBridge />
              <BillingReturnNotice />
              <VisitPing />
              <AppRoutes />
              <AppShellDialogs />
            </LocaleReadyBoundary>
          </DialogProvider>
        </LanguageProvider>
      </AuthProvider>
      </ToastProvider>
      </SkinProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
