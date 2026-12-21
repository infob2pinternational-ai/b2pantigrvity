import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const NAV_LINKS = [
    { to: '/', label: 'Home', match: ['/'] },
    { to: '/about', label: 'About Us', match: ['/about'] },
    { to: '/services', label: 'Services', match: ['/services'] },
    { to: '/led-van-advertising', label: 'LED Vans', match: ['/led-van-advertising'] },
    { to: '/led-wall-rental', label: 'LED Wall', match: ['/led-wall', '/led-wall-rental'] },
    { to: '/lookwalker-advertising', label: 'Lookwalkers', match: ['/lookwalker', '/lookwalker-advertising'] },
    { to: '/vehicle-branding', label: 'Vehicle Branding', match: ['/vehicle-branding'] },
    { to: '/gallery', label: 'Gallery', match: ['/gallery'] },
    { to: '/blog', label: 'Blog', match: ['/blog'] },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const menuButton = useRef(null);
    const location = useLocation();
    const navDark = scrolled || location.pathname !== '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!mobileMenuOpen) return;
        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setMobileMenuOpen(false);
                menuButton.current?.focus();
            }
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [mobileMenuOpen]);

    // Close mobile menu on route change
    const [menuPath, setMenuPath] = useState(location.pathname);
    if (menuPath !== location.pathname) {
        setMenuPath(location.pathname);
        setMobileMenuOpen(false);
    }

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${navDark ? 'py-2' : 'py-4'}`}
            >
                <div
                    className={`mx-auto max-w-7xl flex justify-between items-center gap-6 px-4 sm:px-6 transition-all duration-500 ${navDark
                        ? 'xl:rounded-full xl:mx-6 2xl:mx-auto bg-white/85 backdrop-blur-xl border-b xl:border border-slate-200/70 shadow-[0_8px_30px_rgba(15,23,42,0.08)] py-2'
                        : 'py-2'
                        }`}
                >
                    <Link to="/" className="flex items-center shrink-0" aria-label="B2P International home">
                        <picture>
                            <source srcSet="/B2P_logo_trimmed.webp" type="image/webp" />
                            <img
                                src="/B2P_logo_trimmed.png"
                                alt="B2P International - LED Advertising & Marketing Agency Kerala"
                                width="127"
                                height="86"
                                decoding="async"
                                className={`w-auto object-contain drop-shadow-sm transition-all duration-500 ${navDark ? 'h-10 md:h-12' : 'h-12 md:h-14'}`}
                            />
                        </picture>
                    </Link>

                    <div
                        className={`hidden xl:flex items-center gap-1 rounded-full p-1.5 transition-all duration-500 ${navDark
                            ? 'bg-slate-100/80 border border-slate-200/70'
                            : 'bg-white/[0.07] border border-white/15 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.25)]'
                            }`}
                    >
                        {NAV_LINKS.map(({ to, label, match }) => {
                            const active = match.includes(location.pathname);
                            return (
                                <Link
                                    key={to}
                                    to={to}
                                    aria-current={active ? 'page' : undefined}
                                    className={`relative px-3.5 2xl:px-4 py-2 rounded-full text-[15px] font-semibold tracking-tight whitespace-nowrap transition-all duration-300 ${active
                                        ? (navDark
                                            ? 'bg-white text-brand-primary shadow-sm'
                                            : 'bg-white text-slate-900 shadow-[0_4px_14px_rgba(255,255,255,0.25)]')
                                        : (navDark
                                            ? 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                                            : 'text-white/80 hover:text-white hover:bg-white/10')
                                        }`}
                                >
                                    {label}
                                </Link>
                            );
                        })}
                    </div>

                    <a
                        href="#contact"
                        className="hidden xl:inline-flex group items-center gap-2 shrink-0 pl-6 pr-2 py-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold shadow-lg shadow-brand-primary/30 hover:shadow-brand-primary/50 hover:-translate-y-0.5 transition-all duration-300"
                    >
                        Contact Us
                        <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:rotate-[-30deg]">
                            <ArrowRight size={16} />
                        </span>
                    </a>

                    <button
                        className="xl:hidden flex flex-col gap-1.5 z-50 relative p-2 -mr-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        type="button"
                        aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-navigation-menu"
                        ref={menuButton}
                    >
                        <span className={`w-6 h-0.5 transition-all ${navDark ? 'bg-slate-900' : 'bg-white'} ${mobileMenuOpen ? 'rotate-45 translate-y-2 !bg-slate-900' : ''}`}></span>
                        <span className={`w-6 h-0.5 transition-all ${navDark ? 'bg-slate-900' : 'bg-white'} ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`w-6 h-0.5 transition-all ${navDark ? 'bg-slate-900' : 'bg-white'} ${mobileMenuOpen ? '-rotate-45 -translate-y-2 !bg-slate-900' : ''}`}></span>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                id="mobile-navigation-menu"
                data-open={mobileMenuOpen}
                inert={!mobileMenuOpen}
                aria-hidden={!mobileMenuOpen}
                onClick={(event) => {
                    if (event.target.closest('a')) setMobileMenuOpen(false);
                }}
                className={`xl:hidden fixed inset-0 bg-slate-50 z-40 flex flex-col items-center overflow-y-auto overscroll-contain gap-1 px-6 pt-24 pb-8 text-center transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <Link to="/" className={`text-2xl sm:text-3xl font-bold ${location.pathname === '/' ? 'text-brand-primary' : 'text-slate-900'}`}>Home</Link>
                <Link to="/about" className={`text-2xl sm:text-3xl font-bold ${location.pathname === '/about' ? 'text-brand-primary' : 'text-slate-900'}`}>About Us</Link>
                <Link to="/services" className={`text-2xl sm:text-3xl font-bold ${location.pathname === '/services' ? 'text-brand-primary' : 'text-slate-900'}`}>Services</Link>
                <Link to="/led-van-advertising" className={`text-2xl sm:text-3xl font-bold ${location.pathname === '/led-van-advertising' ? 'text-brand-primary' : 'text-slate-900'}`}>LED Vans</Link>
                <Link to="/led-wall-rental" onClick={() => setMobileMenuOpen(false)} className={`text-2xl sm:text-3xl font-bold ${location.pathname === '/led-wall' || location.pathname === '/led-wall-rental' ? 'text-brand-primary' : 'text-slate-900'}`}>LED Wall</Link>
                <Link to="/lookwalker-advertising" onClick={() => setMobileMenuOpen(false)} className={`text-2xl sm:text-3xl font-bold ${location.pathname === '/lookwalker' || location.pathname === '/lookwalker-advertising' ? 'text-brand-primary' : 'text-slate-900'}`}>Lookwalkers</Link>
                <Link to="/vehicle-branding" className={`text-2xl sm:text-3xl font-bold ${location.pathname === '/vehicle-branding' ? 'text-brand-primary' : 'text-slate-900'}`}>Vehicle Branding</Link>
                <Link to="/gallery" className={`text-2xl sm:text-3xl font-bold ${location.pathname === '/gallery' ? 'text-brand-primary' : 'text-slate-900'}`}>Gallery</Link>
                <Link to="/blog" className={`text-2xl sm:text-3xl font-bold ${location.pathname === '/blog' ? 'text-brand-primary' : 'text-slate-900'}`}>Blog</Link>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-2xl sm:text-3xl font-bold text-brand-primary">Contact Us</a>
            </div>
        </>
    );
};

export default Navbar;
