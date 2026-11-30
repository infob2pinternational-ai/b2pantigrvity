import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Phone, MapPin } from 'lucide-react';

const PHONE_DISPLAY = '+91 85899 09034';
const PHONE_LINK = 'tel:+918589909034';

const clients = [
    { name: 'Tanishq', image: '/tanishq.webp' },
    { name: 'Nesto Hypermarket', image: '/nesto.webp' },
    { name: 'Swiggy', image: '/swiggy.webp' },
    { name: 'LIC', image: '/lic.webp' },
    { name: 'KSFE', image: '/ksfe.webp' },
    { name: 'Tata Motors', image: '/tata-motors.webp' },
    { name: 'Renault', image: '/renault.webp' },
    { name: 'Asset Homes', image: '/asset.webp' },
    { name: 'Josco', image: '/josco.webp' },
];

const services = [
    {
        no: '01',
        title: 'LED Van Advertising',
        desc: 'Single, double and triple-sided LED vans that take your video ad through the busiest roads, junctions and markets you choose.',
        image: '/led-van-gallery-2.webp',
        to: '/led-van-advertising',
    },
    {
        no: '02',
        title: 'LED Wall Rental',
        desc: 'Indoor and outdoor LED screens for stage shows, launches, weddings, rallies and corporate events, installed and run by our crew.',
        image: '/led-wall-2.webp',
        to: '/led-wall-rental',
    },
    {
        no: '03',
        title: 'Lookwalker Advertising',
        desc: 'Walking digital screens worn by trained promoters, placed in malls, markets and events where people stop and look.',
        image: '/lookwalker-gallery-1.webp',
        to: '/lookwalker-advertising',
    },
    {
        no: '04',
        title: 'Vehicle Branding',
        desc: 'Full and partial wraps for cars, autos and commercial fleets, printed on weatherproof vinyl that lasts for years.',
        image: '/vehicle-branding-hero-1.webp',
        to: '/vehicle-branding',
    },
];

const extras = ['3D LED signage boards', 'Commercial printing', 'Corporate video production', 'Outdoor hoardings'];

const steps = [
    { title: 'Tell us the goal', desc: 'Launch, sale, event or election. Share your areas, dates and budget on a call or WhatsApp.' },
    { title: 'We plan the route', desc: 'We map high-footfall roads, junctions and timings for the people you want to reach.' },
    { title: 'Creative goes on screen', desc: 'Send your video or poster, or let our team design one sized for the screen.' },
    { title: 'Your campaign runs', desc: 'Vans, screens and crew on the ground, with a single contact person throughout.' },
];

const reasons = [
    { title: 'Seen where people are', desc: 'Your ad moves through the traffic, markets and junctions your customers already pass every day.' },
    { title: 'Bright in daylight', desc: 'High-brightness LED screens stay readable in direct sun and stand out even more after dark.' },
    { title: 'Any campaign, any size', desc: 'Onam sales, store openings, property launches, FMCG roadshows and election outreach.' },
    { title: 'One local team', desc: 'Planning, vehicles, screens and crew from our own base in Thrissur. No middlemen.' },
];

const campaigns = [
    { company: 'Tanishq', logo: '/tanishq.webp', person: 'Stinju John', role: 'Marketing Director', text: 'Festive retail campaigns to lift showroom footfall and keep the brand visible in busy shopping streets.' },
    { company: 'Nesto Hypermarket', logo: '/nesto.webp', person: 'Shiju Malayil', role: 'Marketing Manager', text: 'Store-launch and offer promotions with repeated neighbourhood reach around each hypermarket.' },
    { company: 'Asset Homes', logo: '/asset.webp', person: 'Santhosh', role: 'Marketing Head', text: 'Project awareness drives that brought the brand to target localities and supported site-visit interest.' },
];

const districts = [
    { name: 'Thrissur', to: '/locations/thrissur', note: 'Head office' },
    { name: 'Kochi', to: '/locations/kochi' },
    { name: 'Kozhikode', to: '/locations/kozhikode' },
    { name: 'Thiruvananthapuram', to: '/locations/trivandrum' },
    { name: 'Malappuram', to: '/locations/malappuram' },
    { name: 'Palakkad', to: '/locations/palakkad' },
    { name: 'Kannur', to: '/locations/kannur' },
    { name: 'Kottayam', to: '/locations/kottayam' },
];

const Eyebrow = ({ children, light = false }) => (
    <p className={`flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.16em] ${light ? 'text-paper/70' : 'text-ink/60'}`}>
        <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
        {children}
    </p>
);

const HomePage = () => (
    <div className="bg-paper text-ink">
        {/* Hero */}
        <section className="pt-28 md:pt-32 pb-16 md:pb-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <div className="lg:col-span-6">
                        <Eyebrow>Thrissur · Serving all of Kerala since 2012</Eyebrow>
                        <h1 className="font-display mt-6 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.4rem] font-extrabold tracking-[-0.03em]">
                            Your ad, driven to the streets your <em>customers</em> use.
                        </h1>
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
                            B2P International runs LED van advertising, LED wall rental and walking-screen promotions across Kerala.
                            We plan the route, put your ad on screen and handle everything on the ground.
                        </p>
                        <div className="mt-9 flex flex-col sm:flex-row gap-3">
                            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-primary px-7 py-4 font-semibold text-white hover:bg-brand-secondary transition-colors">
                                Get a quote <ArrowRight size={18} />
                            </a>
                            <a href={PHONE_LINK} className="inline-flex items-center justify-center gap-2 rounded-md border border-ink/20 px-7 py-4 font-semibold hover:border-ink transition-colors">
                                <Phone size={18} /> {PHONE_DISPLAY}
                            </a>
                        </div>
                        <dl className="mt-12 grid grid-cols-3 border-t border-ink/15 pt-6 max-w-lg">
                            <div>
                                <dt className="text-xs uppercase tracking-wider text-ink/55">Since</dt>
                                <dd className="font-display mt-1 text-lg sm:text-2xl font-bold">2012</dd>
                            </div>
                            <div>
                                <dt className="text-xs uppercase tracking-wider text-ink/55">Coverage</dt>
                                <dd className="font-display mt-1 text-lg sm:text-2xl font-bold">14 districts</dd>
                            </div>
                            <div>
                                <dt className="text-xs uppercase tracking-wider text-ink/55">Van screens</dt>
                                <dd className="font-display mt-1 text-lg sm:text-2xl font-bold">1–3 sides</dd>
                            </div>
                        </dl>
                    </div>
                    <div className="lg:col-span-6">
                        <figure className="relative">
                            <img
                                src="/led-van-gallery-1.webp"
                                alt="B2P International LED advertising van with a large side screen"
                                width="1536"
                                height="1024"
                                fetchPriority="high"
                                decoding="async"
                                className="w-full aspect-[4/3] object-cover rounded-lg"
                            />
                            <figcaption className="absolute left-4 bottom-4 rounded-md bg-paper px-4 py-3 text-sm shadow-sm">
                                <span className="block font-semibold">LED van advertising</span>
                                <span className="text-ink/60">Routes planned around your audience</span>
                            </figcaption>
                        </figure>
                    </div>
                </div>
            </div>
        </section>

        {/* Clients */}
        <section className="border-y border-ink/10 bg-white py-10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <p className="text-sm font-medium text-ink/55 text-center lg:text-left">Brands that have advertised with us</p>
                <ul className="mt-6 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-x-8 gap-y-8 items-center">
                    {clients.map((c) => (
                        <li key={c.name} className="flex justify-center">
                            <img src={c.image} alt={`${c.name} logo`} width="120" height="48" loading="lazy" decoding="async" className="h-12 md:h-14 w-full max-w-[120px] object-contain mix-blend-multiply grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition" />
                        </li>
                    ))}
                </ul>
            </div>
        </section>

        {/* Services */}
        <section className="py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div className="max-w-2xl">
                        <Eyebrow>What we do</Eyebrow>
                        <h2 className="font-display mt-4 text-4xl md:text-5xl font-extrabold tracking-[-0.02em] leading-[1.05]">
                            Outdoor advertising that <em>moves</em>, lights up and gets noticed.
                        </h2>
                    </div>
                    <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-brand-primary hover:gap-3 transition-all shrink-0">
                        All services <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="mt-12 grid md:grid-cols-2 gap-x-8 gap-y-14">
                    {services.map((s) => (
                        <Link key={s.to} to={s.to} className="group block">
                            <div className="overflow-hidden rounded-lg bg-ink/5">
                                <img src={s.image} alt={s.title} width="1200" height="750" loading="lazy" decoding="async" className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                            </div>
                            <div className="mt-5 flex gap-5">
                                <span className="font-display text-sm font-bold text-brand-primary pt-1.5">{s.no}</span>
                                <div className="flex-1">
                                    <h3 className="font-display text-2xl font-bold flex items-center justify-between gap-4">
                                        {s.title}
                                        <ArrowUpRight size={22} className="text-ink/40 group-hover:text-brand-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
                                    </h3>
                                    <p className="mt-2 text-ink/70 leading-relaxed">{s.desc}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-8">
                    <span className="text-sm font-semibold text-ink/60 mr-2">Also from our team:</span>
                    {extras.map((e) => (
                        <Link key={e} to="/services" className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium hover:border-ink transition-colors">{e}</Link>
                    ))}
                </div>
            </div>
        </section>

        {/* How it works */}
        <section className="bg-ink text-paper py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="max-w-2xl">
                    <Eyebrow light>How a campaign works</Eyebrow>
                    <h2 className="font-display mt-4 text-4xl md:text-5xl font-extrabold tracking-[-0.02em] leading-[1.05]">
                        From first call to <em>vans on the road</em>.
                    </h2>
                </div>
                <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-paper/15 rounded-lg overflow-hidden">
                    {steps.map((step, i) => (
                        <li key={step.title} className="bg-ink p-7 md:p-8">
                            <span className="font-display text-5xl font-extrabold text-brand-primary">{i + 1}</span>
                            <h3 className="font-display mt-6 text-xl font-bold">{step.title}</h3>
                            <p className="mt-3 text-paper/70 leading-relaxed">{step.desc}</p>
                        </li>
                    ))}
                </ol>
                <div className="mt-12 flex flex-col sm:flex-row gap-3">
                    <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-primary px-7 py-4 font-semibold text-white hover:bg-white hover:text-ink transition-colors">
                        Start your campaign <ArrowRight size={18} />
                    </a>
                    <a href="https://wa.me/918589909034?text=Hi%20B2P%20International%2C%20I%27d%20like%20a%20quote%20for%20a%20campaign." target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md border border-paper/25 px-7 py-4 font-semibold hover:border-paper transition-colors">
                        Ask on WhatsApp
                    </a>
                </div>
            </div>
        </section>

        {/* Why */}
        <section className="py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-12 gap-12">
                <div className="lg:col-span-4">
                    <Eyebrow>Why B2P</Eyebrow>
                    <h2 className="font-display mt-4 text-4xl md:text-5xl font-extrabold tracking-[-0.02em] leading-[1.05]">
                        Built for Kerala roads and <em>Kerala crowds</em>.
                    </h2>
                    <img src="/led-wall-image2.webp" alt="LED wall set up for an indoor stage event" width="960" height="540" loading="lazy" decoding="async" className="mt-10 hidden lg:block w-full aspect-[4/3] object-cover rounded-lg" />
                </div>
                <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10 gap-y-12 lg:pt-16">
                    {reasons.map((r) => (
                        <div key={r.title} className="border-t-2 border-ink pt-6">
                            <h3 className="font-display text-2xl font-bold">{r.title}</h3>
                            <p className="mt-3 text-ink/70 leading-relaxed text-lg">{r.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Campaigns */}
        <section className="bg-white border-y border-ink/10 py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <Eyebrow>Recent clients</Eyebrow>
                <h2 className="font-display mt-4 text-4xl md:text-5xl font-extrabold tracking-[-0.02em] leading-[1.05] max-w-2xl">
                    Campaigns we have run for <em>Kerala brands</em>.
                </h2>
                <div className="mt-14 grid md:grid-cols-3 gap-6">
                    {campaigns.map((c) => (
                        <article key={c.company} className="flex flex-col rounded-lg border border-ink/10 bg-paper p-7">
                            <img src={c.logo} alt={`${c.company} logo`} width="140" height="56" loading="lazy" decoding="async" className="h-14 w-auto object-contain object-left self-start mix-blend-multiply" />
                            <p className="mt-6 text-lg leading-relaxed flex-1">{c.text}</p>
                            <div className="mt-8 border-t border-ink/10 pt-5">
                                <p className="font-semibold">{c.person}</p>
                                <p className="text-sm text-ink/60">{c.role}, {c.company}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>

        {/* Coverage */}
        <section className="py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5">
                    <Eyebrow>Where we work</Eyebrow>
                    <h2 className="font-display mt-4 text-4xl md:text-5xl font-extrabold tracking-[-0.02em] leading-[1.05]">
                        Based in Thrissur. <em>On the road</em> across Kerala.
                    </h2>
                    <p className="mt-6 text-lg leading-relaxed text-ink/70">
                        Our vans and crews run campaigns in all 14 districts, from Kasaragod to Thiruvananthapuram.
                        We plan routes around busy retail streets, transport hubs, event venues and residential areas,
                        so your ad reaches people where they already are.
                    </p>
                    <p className="mt-6 flex items-start gap-3 text-ink/80">
                        <MapPin size={20} className="mt-0.5 shrink-0 text-brand-primary" />
                        10/15 Devassy Square, Marathakam Centre, Puranattukara, Thrissur 680551
                    </p>
                </div>
                <ul className="lg:col-span-7 grid sm:grid-cols-2 border-t border-ink/15">
                    {districts.map((d) => (
                        <li key={d.to} className="border-b border-ink/15 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6">
                            <Link to={d.to} className="group flex items-center justify-between py-5 font-display text-xl font-bold hover:text-brand-primary transition-colors">
                                <span>
                                    {d.name}
                                    {d.note && <span className="ml-3 align-middle rounded bg-brand-primary/10 px-2 py-0.5 text-xs font-semibold text-brand-primary">{d.note}</span>}
                                </span>
                                <ArrowRight size={18} className="text-ink/30 group-hover:text-brand-primary group-hover:translate-x-1 transition" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    </div>
);

export default HomePage;
