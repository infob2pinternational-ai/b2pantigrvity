import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero, { HolidaySnow, NewYearSparkles } from './components/Hero';
import HomeSeo from './components/HomeSeo';
import TrustBar from './components/TrustBar';
import SocialProof from './components/SocialProof';
import FloatButtons from './components/FloatButtons';
import WhyChooseUs from './components/WhyChooseUs';
import LocalSEO from './components/LocalSEO';
import { pageLoaders } from './pageLoaders';
import { holidaySeasonAt } from './lib/holidaySeason.js';
import { ArrowUpRight, Sparkles, TreePine } from 'lucide-react';

function useHolidaySeason() {
  // Keep server markup and the first client render identical.
  const [theme, setTheme] = useState(null);
  useEffect(() => {
    let timer;
    const refresh = () => {
      window.clearTimeout(timer);
      const now = Date.now();
      const season = holidaySeasonAt(now);
      if (season.theme) document.documentElement.setAttribute("data-season-first-paint", season.theme);
      else document.documentElement.removeAttribute("data-season-first-paint");
      setTheme(season.theme);
      if (season.nextChange !== null) {
        timer = window.setTimeout(refresh, Math.min(season.nextChange - now, 2_147_483_647));
      }
    };
    refresh();
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pageshow', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  return theme;
}

const HolidayGreeting = ({ top = false, newYear = false }) => (
  <aside aria-label={newYear ? "New Year at B2P International" : "Christmas at B2P International"} className={top ? 'holiday-greeting holiday-page-banner' : 'holiday-greeting holiday-gift-feature'}>
    {newYear ? <NewYearSparkles /> : top && <HolidaySnow />}
    <div className="holiday-greeting-content">
      {newYear ? <span aria-hidden="true" className="new-year-greeting-mark">2027</span> : <img src="/holiday-b2p-gift-wrap-mobile.webp" alt="" width="660" height="528" loading={top ? 'eager' : 'lazy'} decoding="async" className="holiday-greeting-art" />}
      <div className="holiday-greeting-copy">
        <p className="holiday-greeting-heading">{newYear ? <Sparkles size={18} aria-hidden="true" /> : <TreePine size={18} aria-hidden="true" />} {newYear ? "Happy New Year 2027 from B2P International" : "Merry Christmas from B2P International"}</p>
        {!top && <p className="holiday-greeting-note">{newYear ? "Make your brand shine in 2027. Plan your next campaign or event in Kerala." : "Planning a holiday campaign or event in Kerala?"}</p>}
        {!top && <a href="#contact">Talk to our team <ArrowUpRight size={17} aria-hidden="true" /></a>}
      </div>
    </div>
  </aside>
);

const HolidayPageBanner = ({ newYear }) => {
  const { pathname } = useLocation();
  return pathname === '/' ? null : <HolidayGreeting top newYear={newYear} />;
};

const HolidayHomeGreeting = ({ newYear }) => {
  const { pathname } = useLocation();
  return pathname === '/' ? <HolidayGreeting newYear={newYear} /> : null;
};

const Contact = lazy(() => import('./components/Contact'));

const lazyPages = Object.fromEntries(
  Object.entries(pageLoaders).map(([name, load]) => [name, lazy(load)]),
);

const ScrollToLocation = () => {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(null);

  useEffect(() => {
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;
    if (hash === '#contact') {
      document.getElementById('contact')?.scrollIntoView();
    } else if (changedPage && !hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

const LoadingBlock = ({ height = 'min-h-[160px]' }) => (
  <div className={`${height} w-full animate-pulse bg-slate-50`} aria-hidden="true" />
);

const ContactSection = () => {
  const { hash } = useLocation();
  const containerRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);
  const placeholder = <LoadingBlock height="min-h-[760px]" />;

  useEffect(() => {
    const node = containerRef.current;
    if (!node || shouldRender) {
      return undefined;
    }

    if (hash === '#contact' || !('IntersectionObserver' in window)) {
      const frame = window.requestAnimationFrame(() => setShouldRender(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [hash, shouldRender]);

  return (
    <section id="contact" aria-label="Contact B2P International" tabIndex={-1} ref={containerRef} className="scroll-mt-24">
      {shouldRender ? <Suspense fallback={placeholder}><Contact /></Suspense> : placeholder}
    </section>
  );
};

const Home = ({ holiday, newYear }) => (
  <>
    <HomeSeo />
    <Hero holiday={holiday} newYear={newYear} />
    <TrustBar />
    <WhyChooseUs />
    <SocialProof />
    <LocalSEO />
  </>
);

const PageWrapper = ({ children }) => (
  <div className="pt-28 pb-16 min-h-[70vh]">
    {children}
  </div>
);

const RouteElement = ({ children, height = 'min-h-[70vh]' }) => (
  <Suspense fallback={<LoadingBlock height={height} />}>
    {children}
  </Suspense>
);

function App({ router: Router = BrowserRouter, routerProps, pages = lazyPages } = {}) {
  const theme = useHolidaySeason();
  const holiday = theme !== null;
  const newYear = theme === "new-year";
  return (
    <Router {...routerProps}>
      <ScrollToLocation />
      <div className={`font-outfit text-slate-900 bg-slate-50 antialiased selection:bg-brand-primary selection:text-white overflow-x-hidden flex flex-col min-h-screen ${holiday ? 'holiday-theme' : ''} ${newYear ? 'new-year-theme' : ''}`}>
        <Navbar />

        <main className="flex-grow flex flex-col">
          {holiday && <HolidayPageBanner newYear={newYear} />}
          <Routes>
            <Route path="/" element={<Home holiday={holiday} newYear={newYear} />} />
            <Route path="/about" element={<RouteElement><PageWrapper><pages.About /></PageWrapper></RouteElement>} />
            <Route path="/services" element={<RouteElement><PageWrapper><pages.Services /></PageWrapper></RouteElement>} />
            <Route path="/gallery" element={<RouteElement><PageWrapper><pages.Gallery /></PageWrapper></RouteElement>} />
            <Route path="/blog" element={<RouteElement><PageWrapper><pages.Blog /></PageWrapper></RouteElement>} />
            <Route path="/company-profile" element={<RouteElement><pages.CompanyProfile /></RouteElement>} />
            <Route path="/led-van-advertising" element={<RouteElement><pages.LedVanAdvertising /></RouteElement>} />
            <Route path="/lookwalker" element={<Navigate to="/lookwalker-advertising" replace />} />
            <Route path="/lookwalker-advertising" element={<RouteElement><pages.Lookwalker /></RouteElement>} />
            <Route path="/led-wall" element={<Navigate to="/led-wall-rental" replace />} />
            <Route path="/led-wall-rental" element={<RouteElement><pages.LedWall /></RouteElement>} />
            <Route path="/vehicle-branding" element={<RouteElement><pages.VehicleBranding /></RouteElement>} />
            <Route path="/locations" element={<RouteElement><PageWrapper><pages.Locations /></PageWrapper></RouteElement>} />
            <Route path="/locations/thrissur" element={<RouteElement><PageWrapper><pages.ThrissurLocation /></PageWrapper></RouteElement>} />
            <Route path="/locations/kochi" element={<RouteElement><PageWrapper><pages.KochiLocation /></PageWrapper></RouteElement>} />
            <Route path="/locations/kozhikode" element={<RouteElement><PageWrapper><pages.KozhikodeLocation /></PageWrapper></RouteElement>} />
            <Route path="/locations/trivandrum" element={<RouteElement><PageWrapper><pages.TrivandrumLocation /></PageWrapper></RouteElement>} />
            <Route path="/locations/malappuram" element={<RouteElement><PageWrapper><pages.MalappuramLocation /></PageWrapper></RouteElement>} />
            <Route path="/locations/kannur" element={<RouteElement><PageWrapper><pages.KannurLocation /></PageWrapper></RouteElement>} />
            <Route path="/locations/palakkad" element={<RouteElement><PageWrapper><pages.PalakkadLocation /></PageWrapper></RouteElement>} />
            <Route path="/locations/kottayam" element={<RouteElement><PageWrapper><pages.KottayamLocation /></PageWrapper></RouteElement>} />
            <Route path="*" element={<RouteElement><PageWrapper><pages.NotFound /></PageWrapper></RouteElement>} />
          </Routes>
        </main>

        {holiday && <HolidayHomeGreeting newYear={newYear} />}
        <ContactSection />
        <Suspense fallback={<LoadingBlock height="min-h-[280px]" />}>
          <pages.Footer />
        </Suspense>
        <FloatButtons holiday={holiday} newYear={newYear} />
      </div>
    </Router>
  );
}

export default App;
