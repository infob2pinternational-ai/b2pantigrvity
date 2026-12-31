import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, TreePine } from 'lucide-react';
import { Link } from 'react-router-dom';
import SantaBookingIcon from './SantaBookingIcon';

export const HolidaySnow = () => (
    <div className="holiday-snow" aria-hidden="true">
        <div className="holiday-snow-layer holiday-snow-layer-back" />
        <div className="holiday-snow-layer holiday-snow-layer-front" />
    </div>
);

// Decorative celebration only, never captures pointer events or changes headline content.
export const NewYearSparkles = () => (
    <div className="new-year-sparkles" aria-hidden="true">
        <i /><i /><i /><i /><i /><i /><i /><i />
    </div>
);

const NewYearRide = () => (
    <div className="holiday-hero-art new-year-hero-art" aria-hidden="true">
        <picture className="holiday-ride-backdrop">
            <source media="(max-width: 767px)" srcSet="/new-year-2027-hero-mobile.webp" type="image/webp" />
            <img src="/new-year-2027-hero.webp" alt="" width="1600" height="900" loading="eager" decoding="async" fetchPriority="high" />
        </picture>
    </div>
);

const SantaRide = () => {
    const [ready, setReady] = useState(false);
    const [failed, setFailed] = useState(false);

    return (
        <div className="holiday-hero-art" aria-hidden="true">
            <picture className="holiday-ride-backdrop">
                <source media="(max-width: 640px)" srcSet={failed ? '/holiday-santa-sleigh-mobile.webp' : '/holiday-ride-backdrop-mobile.webp'} />
                <img src={failed ? '/holiday-santa-sleigh.webp' : '/holiday-ride-backdrop.webp'} alt="" width="1440" height="810" loading="eager" decoding="async" fetchPriority="high" onError={() => setFailed(true)} />
            </picture>
            {!failed && (
                <picture className="holiday-ride-santa" data-ride-ready={ready}>
                    <source media="(max-width: 640px)" srcSet="/holiday-ride-santa-mobile.webp" />
                    <img src="/holiday-ride-santa.webp" alt="" width="1050" height="525" loading="eager" decoding="async" onLoad={() => setReady(true)} onError={() => setFailed(true)} />
                </picture>
            )}
        </div>
    );
};

const HeroActions = ({ holiday, newYear, className = '' }) => (
    <div className={'flex flex-col sm:flex-row items-stretch sm:items-start gap-4 sm:gap-5 w-full sm:w-auto ' + className}>
        <a
            href="https://wa.me/918589909034?text=Hi%20B2P%20International%2C%20I%20came%20from%20your%20website%20and%20I%20want%20to%20start%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 rounded-full bg-white text-[#050914] font-black overflow-hidden flex items-center justify-center gap-3 transition-transform hover:scale-105 active:scale-95 text-center shadow-lg"
        >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-brand-primary to-brand-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            {newYear ? <Sparkles size={20} className="relative z-10 shrink-0" aria-hidden="true" /> : holiday && <SantaBookingIcon className="relative z-10 shrink-0" />}
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">{holiday ? 'Get a Quote' : 'Start Project'}</span>
            <ArrowRight size={20} className="relative z-10 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
        </a>
        <Link
            to="/led-van-advertising"
            className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-black text-white backdrop-blur-md transition-all hover:border-brand-primary hover:bg-white/10 active:scale-95 text-center"
        >
            {holiday ? 'Explore LED Vans' : 'View LED Van Advertising Service'}
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
        </Link>
    </div>
);

const Hero = ({ holiday, newYear }) => {
    return (
        <section
            id="home"
            className={'relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050914]' + (holiday ? ' holiday-hero' : '')}
        >
            {/* Background Image with 85% Opacity - Optimized Picture element for LCP */}
            {!holiday && <picture className="home-regular-media absolute inset-0 w-full h-full z-0 pointer-events-none">
                <source media="(max-width: 768px)" srcSet="/led-van-hero-bg-mobile.webp" type="image/webp" />
                <source srcSet="/led-van-hero-bg.webp" type="image/webp" />
                <img 
                    src="/led-van-hero-bg.webp" 
                    alt="B2P International LED Advertising Van Kerala"
                    width="1920"
                    height="1080"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover opacity-[0.85]"
                />
            </picture>}

            {/* Animated elements (No dark overlay) */}
            {!holiday && <div className="home-regular-media absolute inset-0 w-full h-full z-0">
                <div className="hero-orb hero-orb-primary"></div>
                <div className="hero-orb hero-orb-secondary"></div>
                <div className="hero-orb hero-orb-accent"></div>
                <div className="absolute inset-0 bg-[#050914]/50 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/15 to-[#050914]/30"></div>
                <div className="absolute inset-0 bg-noise-dots opacity-20 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.14),transparent_55%)]"></div>
            </div>}

            {holiday && (newYear ? <NewYearRide /> : <SantaRide />)}

            {holiday && (newYear ? <NewYearSparkles /> : <HolidaySnow />)}

            {holiday && <div aria-hidden="true" className="holiday-hero-trim pointer-events-none absolute inset-0" />}

            <div className={'container mx-auto px-4 sm:px-6 relative z-10 w-full max-w-7xl flex items-center pt-28 pb-24 md:pt-32 xl:pt-36' + (holiday ? ' holiday-hero-inner' : '')}>
                <div className="flex flex-col items-start justify-center w-full">

                    {/* Left Typography Side - Centered Vertically on the left */}
                    <div className={'w-full lg:w-2/3 text-left z-20' + (holiday ? ' holiday-hero-copy' : '')}>
                        <div className={holiday ? 'holiday-hero-greeting' : undefined}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className={`inline-flex max-w-full items-center gap-2 rounded-full border px-4 py-2 backdrop-blur-md mb-8 ${holiday ? 'border-amber-300/45 bg-[#421222]/95' : 'border-white/10 bg-white/5'}`}
                        >
                            {holiday ? (
                                <>
                                    {newYear ? <Sparkles aria-hidden="true" size={16} className="shrink-0 text-amber-300" /> : <TreePine aria-hidden="true" size={16} className="shrink-0 text-amber-300" />}
                                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-amber-100">
                                        {newYear ? "Happy New Year 2027" : "Merry Christmas & Happy New Year"}
                                    </span>
                                </>
                            ) : (
                                <>
                                    <Sparkles aria-hidden="true" size={16} className="shrink-0 text-brand-secondary" />
                                    <span className="text-xs font-bold tracking-[0.2em] text-slate-300 uppercase">Next-Gen Marketing Agency</span>
                                </>
                            )}
                        </motion.div>
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tighter text-white leading-[1.05]">
                            Mobile Advertising & Event LED Screens That Make{" "}{!holiday && <br className="hidden lg:block" />}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-white to-brand-secondary bg-[length:200%_auto] animate-gradient holiday-hero-title">
                                Your Brand Impossible to Ignore
                            </span>
                        </h1>
                        {holiday && <HeroActions holiday newYear={newYear} className="holiday-mobile-actions" />}

                        <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-2xl font-light leading-relaxed">
                            B2P International delivers high-impact visual solutions across Kerala. Whether you need powerful mobile marketing via our{" "}
                            <Link to="/led-van-advertising" className="font-semibold text-white underline decoration-brand-primary/70 underline-offset-4 transition-colors hover:text-brand-primary">
                                LED Advertising Vans
                            </Link>{" "}
                            or stunning event backdrops through our professional{" "}
                            <Link to="/led-wall-rental" className="font-semibold text-white underline decoration-brand-primary/70 underline-offset-4 transition-colors hover:text-brand-primary">
                                LED Wall Rentals
                            </Link>
                            , we ensure your message captures attention and engages thousands.
                        </p>

                        <div className="flex flex-wrap items-center gap-4 mb-10 text-white/90">
                            <div className="text-sm font-bold tracking-wide">
                                Trusted Since 2012
                            </div>
                            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-white/20"></span>
                            <div className="text-sm font-bold tracking-wide">
                                Based in Thrissur, Serving All Kerala
                            </div>
                        </div>

                        <HeroActions holiday={holiday} newYear={newYear} className={holiday ? 'holiday-desktop-actions' : ''} />
                    </div>

                </div>
            </div>

            {/* Scroll Indicator */}
            {!holiday && <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
            >
                <a href="#trust" aria-label="Scroll down" className="flex justify-center items-start w-6 h-10 border border-white/30 rounded-full p-1 hover:border-brand-primary transition-colors hover:bg-white/5 backdrop-blur-sm">
                    <motion.div
                        animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        className="w-1 h-2 bg-brand-primary rounded-full mt-0.5"
                    />
                </a>
            </motion.div>}
        </section>
    );
};

export default Hero;
