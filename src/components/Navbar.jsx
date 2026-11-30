import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const NAV_LINKS = [
    { to: '/', label: 'Home', match: ['/'] },
    { to: '/about', label: 'About', match: ['/about'] },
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
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    const [menuPath, setMenuPath] = useState(location.pathname);
    if (menuPath !== location.pathname) {
        setMenuPath(location.pathname);
        setMobileMenuOpen(false);
    }

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full z-50 bg-paper/95 backdrop-blur-sm transition-shadow duration-300 ${scrolled ? 'shadow-[0_1px_0_rgba(23,20,15,0.12)]' : ''}`}
            >
                <div className="mx-auto max-w-7xl flex justify-between items-center gap-6 px-4 sm:px-6 h-[76px]">
                    <Link to="/" className="flex items-center shrink-0" aria-label="B2P International home">
                        <picture>
                            <source srcSet="/B2P_logo_trimmed.webp" type="image/webp" />
                            <img
                                src="/B2P_logo_trimmed.png"
                                alt="B2P International - LED Advertising & Marketing Agency Kerala"
                                width="127"
                                height="86"
                                decoding="async"
                                className="h-11 md:h-12 w-auto object-contain"
                            />
                        </picture>
                    </Link>

                    <div className="hidden xl:flex items-center gap-7">
                        {NAV_LINKS.map(({ to, label, match }) => {
                            const active = match.includes(location.pathname);
                            return (
                                <Link
                                    key={to}
                                    to={to}
                                    aria-current={active ? 'page' : undefined}
                                    className={`relative py-2 text-[15px] font-medium whitespace-nowrap transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:bg-brand-primary after:transition-all after:duration-300 ${active
                                        ? 'text-ink after:w-full'
                                        : 'text-ink/65 hover:text-ink after:w-0 hover:after:w-full'
                                        }`}
                                >
                                    {label}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="hidden xl:flex items-center gap-5 shrink-0">
                        <a href="tel:+918589909034" className="text-[15px] font-semibold text-ink hover:text-brand-primary transition-colors">+91 85899 09034</a>
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-[15px] font-semibold text-paper hover:bg-brand-primary transition-colors"
                        >
                            Get a quote <ArrowRight size={16} />
                        </a>
                    </div>

                    <button
                        className="xl:hidden flex flex-col gap-1.5 z-50 relative p-2 -mr-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        type="button"
                        aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-navigation-menu"
                    >
                        <span className={`w-6 h-0.5 bg-ink transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`w-6 h-0.5 bg-ink transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`w-6 h-0.5 bg-ink transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                id="mobile-navigation-menu"
                className={`xl:hidden fixed inset-0 bg-paper z-40 flex flex-col justify-center items-center gap-6 px-6 text-center transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <Link to="/" className={`font-display text-2xl sm:text-3xl font-bold ${location.pathname === '/' ? 'text-brand-primary' : 'text-slate-900'}`}>Home</Link>
                <Link to="/about" className={`font-display text-2xl sm:text-3xl font-bold ${location.pathname === '/about' ? 'text-brand-primary' : 'text-slate-900'}`}>About Us</Link>
                <Link to="/services" className={`font-display text-2xl sm:text-3xl font-bold ${location.pathname === '/services' ? 'text-brand-primary' : 'text-slate-900'}`}>Services</Link>
                <Link to="/led-van-advertising" className={`font-display text-2xl sm:text-3xl font-bold ${location.pathname === '/led-van-advertising' ? 'text-brand-primary' : 'text-slate-900'}`}>LED Vans</Link>
                <Link to="/led-wall-rental" onClick={() => setMobileMenuOpen(false)} className={`font-display text-2xl sm:text-3xl font-bold ${location.pathname === '/led-wall' || location.pathname === '/led-wall-rental' ? 'text-brand-primary' : 'text-slate-900'}`}>LED Wall</Link>
                <Link to="/lookwalker-advertising" onClick={() => setMobileMenuOpen(false)} className={`font-display text-2xl sm:text-3xl font-bold ${location.pathname === '/lookwalker' || location.pathname === '/lookwalker-advertising' ? 'text-brand-primary' : 'text-slate-900'}`}>Lookwalkers</Link>
                <Link to="/vehicle-branding" className={`font-display text-2xl sm:text-3xl font-bold ${location.pathname === '/vehicle-branding' ? 'text-brand-primary' : 'text-slate-900'}`}>Vehicle Branding</Link>
                <Link to="/gallery" className={`font-display text-2xl sm:text-3xl font-bold ${location.pathname === '/gallery' ? 'text-brand-primary' : 'text-slate-900'}`}>Gallery</Link>
                <Link to="/blog" className={`font-display text-2xl sm:text-3xl font-bold ${location.pathname === '/blog' ? 'text-brand-primary' : 'text-slate-900'}`}>Blog</Link>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="font-display text-2xl sm:text-3xl font-bold text-brand-primary">Contact Us</a>
            </div>
        </>
    );
};

export default Navbar;
