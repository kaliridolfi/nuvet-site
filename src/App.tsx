import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import Lenis from 'lenis';
import FloatingHeader, {
  HEADER_NAV_DESTINATIONS,
  type HeaderNavDestination,
} from './components/layout/FloatingHeader';
import AssistantWidget from './components/chat/AssistantWidget';
import HomePage from './pages/HomePage';
import DestaquesPage from './pages/DestaquesPage';

const LEGACY_DESTAQUES_HASHES = new Set([
  'agenda',
  'internacao',
  'volantes',
  'audio-ia',
  'plataforma',
  'agentes',
  'portal',
]);

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const lenisRef = useRef<Lenis | null>(null);
  const [activeNavIndex, setActiveNavIndex] = useState(0);
  const [isOverDarkStage, setIsOverDarkStage] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  const isDestaques = location.pathname.startsWith('/destaques');
  const isV2 = location.pathname === '/v2' || location.pathname.startsWith('/v2/');

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToId = useCallback((id: string) => {
    if (id === 'inicio') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 0.9 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -76, duration: 0.9 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Redirect legacy home hashes (e.g. /#audio-ia -> /destaques#audio-ia) and handle hash scroll
  useEffect(() => {
    const hash = location.hash.replace(/^#/, '');
    if (!isDestaques && hash && LEGACY_DESTAQUES_HASHES.has(hash)) {
      navigate(`/destaques#${hash}`, { replace: true });
      return;
    }

    if (hash) {
      const timer = window.setTimeout(() => scrollToId(hash), 80);
      return () => window.clearTimeout(timer);
    } else {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }
  }, [location.pathname, location.hash, isDestaques, navigate, scrollToId]);

  // Track active nav index & whether header sits over dark Hero/Intro vs light glass sections
  useEffect(() => {
    const updateNavAndTone = () => {
      setIsScrolled(window.scrollY > 36);
      if (isDestaques) {
        setActiveNavIndex(2); // Destaques
        const intro = document.getElementById('destaques-intro');
        if (intro) {
          const rect = intro.getBoundingClientRect();
          setIsOverDarkStage(rect.bottom > 80);
        } else {
          setIsOverDarkStage(window.scrollY < 260);
        }
        return;
      }

      if (isV2) {
        setIsOverDarkStage(false);
      } else {
        const stage = document.getElementById('inicio');
        if (stage) {
          const rect = stage.getBoundingClientRect();
          setIsOverDarkStage(rect.bottom > 84);
        }
      }

      const threshold = 180;
      const orderedIds: { id: string; idx: number }[] = [
        { id: 'duvidas', idx: 4 },
        { id: 'atendimento', idx: 5 },
        { id: 'planos', idx: 3 },
        { id: 'diferenciais', idx: 1 },
        { id: 'inicio', idx: 0 },
      ];

      for (const item of orderedIds) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          setActiveNavIndex(item.idx);
          return;
        }
      }
      setActiveNavIndex(0);
    };

    updateNavAndTone();
    window.addEventListener('scroll', updateNavAndTone, { passive: true });
    window.addEventListener('resize', updateNavAndTone, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateNavAndTone);
      window.removeEventListener('resize', updateNavAndTone);
    };
  }, [isDestaques, isV2]);

  const handleNavigateTarget = useCallback(
    (route: '/' | '/destaques', hash?: string) => {
      const effectiveRoute = route === '/' && isV2 ? '/v2' : route;
      const targetUrl = hash ? `${effectiveRoute}#${hash}` : effectiveRoute;
      if (location.pathname === effectiveRoute) {
        if (hash) {
          scrollToId(hash);
        } else {
          scrollToId('inicio');
        }
      } else {
        navigate(targetUrl);
      }
    },
    [isV2, location.pathname, navigate, scrollToId]
  );

  const handleHeaderNavigate = useCallback(
    (destination: HeaderNavDestination, index: number) => {
      setActiveNavIndex(index);
      handleNavigateTarget(destination.route, destination.hash);
    },
    [handleNavigateTarget]
  );

  return (
    <div className={`min-h-screen ${isV2 ? 'bg-[#f3f8f9]' : 'bg-[#030a0d]'}`}>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0f172a]"
      >
        Pular para o conteúdo
      </a>

      <FloatingHeader
        activeNavIndex={activeNavIndex}
        isOverDarkStage={isOverDarkStage}
        isScrolled={isScrolled}
        onNavigate={handleHeaderNavigate}
        onOpenWhatsAppFeature={() => scrollToId('whatsapp')}
      />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onNavigateTarget={handleNavigateTarget}
              onScrollToId={scrollToId}
            />
          }
        />
        <Route
          path="/v2"
          element={
            <HomePage
              heroTheme="light"
              onNavigateTarget={handleNavigateTarget}
              onScrollToId={scrollToId}
            />
          }
        />
        <Route
          path="/destaques"
          element={
            <DestaquesPage
              onNavigateTarget={handleNavigateTarget}
              onScrollToId={scrollToId}
            />
          }
        />
        <Route path="/destaques.html" element={<Navigate to="/destaques" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <AssistantWidget onNavigateTarget={handleNavigateTarget} />
    </div>
  );
}

export { HEADER_NAV_DESTINATIONS };

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
