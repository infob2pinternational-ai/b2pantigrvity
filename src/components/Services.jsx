import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Printer,
    Megaphone,
    Radio,
    Calendar,
    Zap,
    Truck,
    MessageCircle,
    Bot,
    ArrowRight,
    Video,
    Palette,
    Monitor,
    Building,
    PersonStanding,
    Car,
    Search,
    Sparkles,
    CheckCircle2,
    PhoneCall,
    ChevronDown,
    SlidersHorizontal,
    Layers
} from 'lucide-react';
import Seo from './Seo';
import PageHero from './PageHero';
import {
    buildBreadcrumbSchema,
    buildFaqSchema,
    buildServiceSchema,
    buildWebPageSchema,
    localBusinessSchema,
} from '../lib/seo';

const SERVICES_TITLE = 'Advertising, Video & Printing Services Kerala | B2P';
const SERVICES_DESCRIPTION =
    '360° advertising & branding services in Kerala: LED vans, LED walls, lookwalkers, 4K corporate video shoots, 3D signage fabrication, and commercial printing.';

const serviceFaqs = [
    {
        question: 'What marketing & advertising services does B2P International offer in Kerala?',
        answer: 'We provide full 360° advertising services across Kerala including Mobile LED Van Advertising, Lookwalkers, LED Wall Rentals, Corporate Video Production, Creative Graphic Designing, Commercial Printing (flyers, brochures, visiting cards), 3D Signage Fabrication, and Outdoor Billboard Advertising.',
    },
    {
        question: 'Where do you provide LED van and mobile advertising services?',
        answer: 'We provide mobile LED van advertising and roadshow promotions throughout Thrissur, Kochi, Kozhikode, Trivandrum, and all major commercial centers in Kerala.',
    },
    {
        question: 'Do you offer custom 3D signage and shop board fabrication in Thrissur?',
        answer: 'Yes! We design, fabricate, and install Acrylic Sign Boards, 3D LED Letters, Glow Sign Boards, Shop Name Boards, and Directional Signages tailored for businesses across Thrissur and Kerala.',
    },
    {
        question: 'Can you handle commercial video production and ad shoots for brands?',
        answer: 'Absolutely. Our creative team produces high-impact Corporate Videos, Promotional Ad Shoots, Event Coverage reels, Social Media Videos, and Motion Graphics optimized for TV, LED screens, and digital campaigns.',
    },
    {
        question: 'How quickly can a mobile LED van or print campaign be deployed in Kerala?',
        answer: 'Mobile LED vans and Lookwalker roadshows can be deployed within 24-48 hours of artwork confirmation. Print orders (flyers, brochures) are processed with fast-turnaround delivery across Kerala.',
    },
];

const categories = [
    { id: 'all', label: 'All Services', icon: <Layers size={18} /> },
    { id: 'outdoor', label: 'Mobile & Outdoor', icon: <Truck size={18} /> },
    { id: 'video', label: 'Video & Media', icon: <Video size={18} /> },
    { id: 'design_print', label: 'Design & Printing', icon: <Printer size={18} /> },
    { id: 'signage', label: '3D Signage', icon: <Monitor size={18} /> },
    { id: 'digital', label: 'Digital & Growth', icon: <MessageCircle size={18} /> },
];

const services = [
    {
        id: 1,
        title: "Mobile LED Advertising Vans",
        category: "outdoor",
        desc: "Dynamic moving billboards with ultra-bright LED screens, audio system, and GPS tracking to dominate city streets.",
        icon: <Truck size={32} className="text-brand-primary" />,
        image: "/led-van-advertising.webp",
        badge: "High Demand",
        highlights: [
            "14 Kerala Districts Coverage",
            "High Brightness Daylight Video",
            "Custom Route & Audio Setup"
        ],
        link: "/led-van-advertising",
        hasBooking: true
    },
    {
        id: 2,
        title: "LED Wall Displays & Video Walls",
        category: "outdoor",
        desc: "High-resolution indoor and outdoor modular LED video screens for concerts, corporate events, and rallies.",
        icon: <Zap size={32} className="text-brand-secondary" />,
        image: "/led-wall-1.webp",
        badge: "Event Favorite",
        highlights: [
            "Indoor & Outdoor Event Screens",
            "Custom Size Modular Setup",
            "Full On-Site Tech Support"
        ],
        link: "/led-wall-rental",
        hasBooking: true
    },
    {
        id: 3,
        title: "Lookwalker & iWalker Advertising",
        category: "outdoor",
        desc: "Illuminated mobile backpack displays carried by trained promoters into high-footfall markets, malls, and events.",
        icon: <PersonStanding size={32} className="text-brand-primary" />,
        image: "/lookwalker-demo.webp",
        badge: "Hyper-Local",
        highlights: [
            "Front & Back Lit Displays",
            "Trained Brand Ambassadors",
            "Direct Flyer Distribution"
        ],
        link: "/lookwalker-advertising",
        hasBooking: true
    },
    {
        id: 4,
        title: "Vehicle Branding & Car Wraps",
        category: "outdoor",
        desc: "Professional vehicle wraps for commercial trucks, cars, taxis, and autos using weatherproof, fade-resistant vinyl.",
        icon: <Car size={32} className="text-brand-secondary" />,
        image: "/vehicle-branding-hero-1.webp",
        badge: "Long Lasting",
        highlights: [
            "Full & Partial Vinyl Wraps",
            "Custom Design & Installation",
            "Fleet Advertising Solutions"
        ],
        link: "/vehicle-branding",
        hasBooking: true
    },
    {
        id: 5,
        title: "Corporate Video Production",
        category: "video",
        desc: "End-to-end commercial ad shoots, corporate films, product launch videos, and social media reels filmed in crisp 4K.",
        icon: <Video size={32} className="text-brand-primary" />,
        image: "/video-production-preview.webp",
        badge: "4K Cinematic",
        highlights: [
            "Corporate & Brand Ad Shoots",
            "Motion Graphics & Editing",
            "Event Coverage & Social Reels"
        ],
        hasBooking: true
    },
    {
        id: 6,
        title: "Creative Graphic Designing",
        category: "design_print",
        desc: "High-impact visual identity, logo design, campaign posters, social media graphics, and in-shop branding artwork.",
        icon: <Palette size={32} className="text-brand-secondary" />,
        badge: "Custom Design",
        highlights: [
            "Brand Identity & Logo Design",
            "Social Media Creative Kits",
            "Print-Ready High-Res Artwork"
        ],
        hasBooking: true
    },
    {
        id: 7,
        title: "Commercial Printing Solutions",
        category: "design_print",
        desc: "High-speed offset & digital printing for flyers, brochures, dangles, visiting cards, pamphlets, and letterheads.",
        icon: <Printer size={32} className="text-brand-primary" />,
        image: "/printing-preview.webp",
        badge: "Premium Finish",
        highlights: [
            "Flyers, Pamphlets & Brochures",
            "Visiting Cards & Letterheads",
            "Fast Delivery Across Kerala"
        ],
        hasBooking: true
    },
    {
        id: 8,
        title: "3D Acrylic Signage & Shop Boards",
        category: "signage",
        desc: "Custom 3D illuminated acrylic LED letters, glow sign boards, shopfront nameplates, and directional signs.",
        icon: <Monitor size={32} className="text-brand-secondary" />,
        image: "/signage-preview.webp",
        badge: "Illuminated 3D",
        highlights: [
            "3D Acrylic & LED Channel Letters",
            "Weatherproof Glow Sign Boards",
            "Professional On-Site Installation"
        ],
        hasBooking: true
    },
    {
        id: 9,
        title: "Outdoor Billboards & Hoardings",
        category: "outdoor",
        desc: "Prime hoarding spots, mini billboards, traffic island branding, and highway kiosks across key Kerala cities.",
        icon: <Building size={32} className="text-brand-primary" />,
        badge: "Prime Locations",
        highlights: [
            "High Traffic Highway Spots",
            "City Junction Kiosks",
            "Flexible Rental Durations"
        ],
        hasBooking: true
    },
    {
        id: 11,
        title: "AI-Driven Growth Solutions",
        category: "digital",
        desc: "Automated customer acquisition, AI chatbots, data analytics, and digital lead engines for modern businesses.",
        icon: <Bot size={32} className="text-brand-primary" />,
        image: "/ai-growth.webp",
        badge: "AI",
        highlights: [
            "Lead Generation Automation",
            "AI Customer Support Bots",
            "Performance Analytics"
        ],
        hasBooking: true
    },
    {
        id: 12,
        title: "Event & Roadshow Marketing",
        category: "outdoor",
        desc: "Turnkey promotional activations combining LED vans, Lookwalkers, sound systems, and promoter teams for launches.",
        icon: <Calendar size={32} className="text-brand-primary" />,
        badge: "Full Activation",
        highlights: [
            "Product Launch Campaigns",
            "Mall & Festival Roadshows",
            "Complete On-Ground Execution"
        ],
        hasBooking: true
    },
    {
        id: 13,
        title: "Corporate Advertising Solutions",
        category: "digital",
        desc: "Strategic multi-channel advertising campaigns tailored to enterprise clients seeking regional market leadership.",
        icon: <Megaphone size={32} className="text-brand-secondary" />,
        image: "/global-marketing.webp",
        badge: "Enterprise 360°",
        highlights: [
            "Multi-Media Strategy",
            "Targeted Regional Campaigns",
            "Dedicated Campaign Manager"
        ],
        hasBooking: true
    },
    {
        id: 14,
        title: "Public Relations & Media Strategy",
        category: "digital",
        desc: "Press release dissemination, newspaper coverage, digital PR, and event media coordination across Kerala.",
        icon: <Radio size={32} className="text-brand-secondary" />,
        badge: "Media Coverage",
        highlights: [
            "Kerala Print & TV Media PR",
            "Press Conference Setup",
            "Brand Reputation Management"
        ],
        hasBooking: true
    }
];

const Services = () => {

    const [activeTab, setActiveTab] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [openFaqIndex, setOpenFaqIndex] = useState(null);


    const phoneNumber = "918589909034";

    const handleWhatsAppBooking = (serviceName) => {
        const message = `Hello B2P International! I would like to get a quote and details for your ${serviceName} service in Kerala.`;
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    const filteredServices = services.filter((service) => {
        const matchesCategory = activeTab === 'all' || service.category === activeTab;
        const matchesSearch =
            service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            service.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <>
            <Seo
                title={SERVICES_TITLE}
                description={SERVICES_DESCRIPTION}
                keywords="LED van advertising Thrissur, lookwalker advertising Kerala, video production agency Thrissur, corporate video shoots Kerala, creative design agency Thrissur, brochure printing Thrissur, printing solutions Kerala, 3D signage boards Thrissur, acrylic LED letter sign boards Kerala, outdoor hoarding billboard advertising Thrissur"
                path="/services"
                schema={[
                    localBusinessSchema,
                    buildWebPageSchema({
                        name: SERVICES_TITLE,
                        description: SERVICES_DESCRIPTION,
                        path: '/services',
                        type: 'CollectionPage',
                    }),
                    buildServiceSchema({
                        name: '360° Advertising, Signage, Video Production & Printing Services in Thrissur and Kerala',
                        description: SERVICES_DESCRIPTION,
                        path: '/services',
                    }),
                    buildBreadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Services', path: '/services' },
                    ]),
                    buildFaqSchema(serviceFaqs),
                ]}
            />

            <div className="bg-paper text-ink">
                <PageHero
                    underNav={false}
                    eyebrow="Services"
                    title={<>Advertising and branding services <em>across Kerala</em></>}
                    intro="From mobile LED vans and 3D acrylic signage to video production and commercial printing, we deliver complete advertising solutions across all 14 districts of Kerala from our base in Thrissur."
                    image="/led-van-gallery-1.webp"
                    imageAlt="B2P International LED advertising van"
                    imageWidth={1536}
                    imageHeight={1024}
                    caption="One team for screens, vans, print and video"
                    primary={{ label: 'Get a free quote', href: '#contact' }}
                    secondary={{ label: 'Call +91 85899 09034', href: 'tel:+918589909034' }}
                >
                    <div className="mt-8 relative max-w-xl">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" size={20} />
                        <input
                            type="text"
                            aria-label="Search services"
                            placeholder="Search a service, e.g. LED van, video, signage, printing"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-20 py-3.5 rounded-md bg-white border border-ink/15 text-ink placeholder-ink/40 focus:outline-none focus:border-ink transition-colors"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-ink/60 hover:text-ink"
                            >
                                Clear
                            </button>
                        )}
                    </div>
                </PageHero>

                {/* Filters */}
                <section className="pt-12">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-wrap gap-2">
                        {categories.map((cat) => {
                            const count = cat.id === 'all'
                                ? services.length
                                : services.filter(s => s.category === cat.id).length;
                            const isActive = activeTab === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setActiveTab(cat.id)}
                                    aria-pressed={isActive}
                                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold border transition-colors ${isActive
                                        ? 'bg-ink text-paper border-ink'
                                        : 'bg-white text-ink/70 border-ink/15 hover:border-ink hover:text-ink'
                                        }`}
                                >
                                    {cat.label}
                                    <span className={isActive ? 'text-paper/60' : 'text-ink/40'}>{count}</span>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Services grid */}
                <section className="py-10 md:py-14">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6">
                        {filteredServices.length === 0 ? (
                            <div className="rounded-lg border border-ink/10 bg-white py-16 px-6 text-center">
                                <h3 className="text-2xl font-bold">No services found</h3>
                                <p className="mt-2 text-ink/60">Nothing matches "{searchQuery}". Try another keyword.</p>
                                <button
                                    type="button"
                                    onClick={() => { setSearchQuery(''); setActiveTab('all'); }}
                                    className="mt-6 rounded-md bg-ink px-6 py-3 font-semibold text-paper hover:bg-brand-primary transition-colors"
                                >
                                    Show all services
                                </button>
                            </div>
                        ) : (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredServices.map((service) => (
                                    <article key={service.id} className="group flex flex-col rounded-lg border border-ink/10 bg-white overflow-hidden">
                                        {service.image ? (
                                            <div className="aspect-[16/10] overflow-hidden bg-ink/5">
                                                <img
                                                    src={service.image}
                                                    alt={`${service.title} - B2P International advertising services Kerala`}
                                                    loading="lazy"
                                                    decoding="async"
                                                    width="1024"
                                                    height="640"
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                                />
                                            </div>
                                        ) : (
                                            <div className="aspect-[16/10] flex items-center justify-center bg-paper border-b border-ink/10 text-brand-primary">
                                                {React.cloneElement(service.icon, { size: 44, className: 'text-brand-primary' })}
                                            </div>
                                        )}
                                        <div className="flex flex-1 flex-col p-6">
                                            {service.badge && (
                                                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-primary">{service.badge}</p>
                                            )}
                                            <h3 className="mt-2 text-xl font-bold">{service.title}</h3>
                                            <p className="mt-2 text-ink/70 leading-relaxed">{service.desc}</p>
                                            {service.highlights && (
                                                <ul className="mt-5 space-y-2 border-t border-ink/10 pt-5">
                                                    {service.highlights.map((h) => (
                                                        <li key={h} className="flex items-start gap-2 text-sm text-ink/80">
                                                            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-primary" />
                                                            <span>{h}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                            <div className="mt-auto pt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                                                {service.link && (
                                                    <Link to={service.link} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-brand-primary transition-colors">
                                                        Details <ArrowRight size={16} />
                                                    </Link>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={() => handleWhatsAppBooking(service.title)}
                                                    className="inline-flex items-center gap-1.5 font-semibold text-brand-primary hover:text-brand-secondary transition-colors"
                                                >
                                                    <MessageCircle size={16} /> Get a quote
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-16 md:py-24 bg-white border-y border-ink/10">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-4">
                            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Frequently asked questions</h2>
                            <p className="mt-4 text-ink/70 text-lg">Timelines, pricing and how we plan campaigns in Kerala.</p>
                        </div>
                        <div className="lg:col-span-8 border-t border-ink/15">
                            {serviceFaqs.map((faq, index) => {
                                const isOpen = openFaqIndex === index;
                                return (
                                    <div key={faq.question} className="border-b border-ink/15">
                                        <button
                                            type="button"
                                            onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                                            aria-expanded={isOpen}
                                            className="w-full py-5 text-left flex justify-between items-center gap-4"
                                        >
                                            <span className="font-semibold text-lg">{faq.question}</span>
                                            <ChevronDown size={20} className={`shrink-0 text-ink/50 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                                        </button>
                                        {isOpen && (
                                            <p className="pb-6 pr-8 text-ink/70 leading-relaxed">{faq.answer}</p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Bottom CTA */}
                <section className="py-16 md:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6">
                        <div className="rounded-lg bg-ink text-paper p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                            <div className="max-w-2xl">
                                <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Planning a campaign in Kerala?</h2>
                                <p className="mt-3 text-paper/70 text-lg">Talk to our team about routes, venues, video and print, and get a package that fits your budget.</p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                                <button
                                    type="button"
                                    onClick={() => handleWhatsAppBooking('Custom Marketing Campaign')}
                                    className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-primary px-7 py-4 font-semibold text-white hover:bg-white hover:text-ink transition-colors"
                                >
                                    <MessageCircle size={18} /> WhatsApp us
                                </button>
                                <a href="tel:+918589909034" className="inline-flex items-center justify-center gap-2 rounded-md border border-paper/25 px-7 py-4 font-semibold hover:border-paper transition-colors">
                                    <PhoneCall size={18} /> Call now
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default Services;
