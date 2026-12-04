import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from './Seo';
import { buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema, localBusinessSchema } from '../lib/seo';

const GALLERY_TITLE = 'LED Van & Event Display Gallery | B2P Kerala';
const GALLERY_DESCRIPTION =
    'Explore campaign photos and case studies of LED van roadshows, LED wall installations, and lookwalker promotions across Thrissur, Kochi, and all of Kerala.';

const Gallery = () => {
    const groups = [
        {
            id: 'led-vans',
            title: 'LED van advertising',
            blurb: 'Single, double and triple-sided vans that carry your video ad through city streets, markets and highways.',
            link: { to: '/led-van-advertising', label: 'See LED van rental packages' },
            items: [
                { src: '/led-van-gallery-1.webp', w: 1536, h: 1024, alt: 'White B2P LED advertising van with a large side screen parked on a wet city street at dusk', caption: 'Single-screen LED van at dusk, where a bright screen is easiest to notice.' },
                { src: '/led-van-gallery-2.webp', w: 1448, h: 1086, alt: 'Two black B2P LED vans showing advertising videos in a city at night', caption: 'Double-sided LED vans show the same ad to traffic on both sides of the road.' },
                { src: '/led-van-gallery-3.webp', w: 1448, h: 1086, alt: 'Black B2P LED van with a lit side screen on a waterfront road', caption: 'High-brightness van screens stay readable in daylight and stand out after dark.' },
                { src: '/led-van-gallery-4.webp', w: 1448, h: 1086, alt: 'B2P LED van advertising display parked in front of a city skyline', caption: 'Route and timing planned around where your audience gathers.' },
            ],
        },
        {
            id: 'led-walls',
            title: 'LED wall rental for events',
            blurb: 'Indoor and outdoor LED screens for stages, launches, weddings, rallies and corporate events.',
            link: { to: '/led-wall-rental', label: 'See LED wall rental' },
            items: [
                { src: '/led-wall-1.webp', w: 1024, h: 682, alt: 'Large LED wall on an outdoor stage with seating and lighting rigs', caption: 'Outdoor stage LED wall with truss and lighting.' },
                { src: '/led-wall-2.webp', w: 1024, h: 576, alt: 'LED video wall behind a stage at a seated evening event', caption: 'Seated event with a full-width LED backdrop.' },
                { src: '/led-wall-3.webp', w: 1024, h: 576, alt: 'Crowd in front of a large LED screen at a live event', caption: 'Large-audience event where the screen is visible from the back rows.' },
                { src: '/led-wall-image2.webp', w: 960, h: 540, alt: 'Indoor hall stage with LED screens showing a live programme', caption: 'Indoor hall setup with multiple LED screens.' },
            ],
        },
        {
            id: 'lookwalkers',
            title: 'Lookwalker advertising',
            blurb: 'Walking LED screens worn by trained promoters in malls, markets and busy streets.',
            link: { to: '/lookwalker-advertising', label: 'See lookwalker advertising' },
            items: [
                { src: '/lookwalker-hero.webp', w: 1024, h: 1024, alt: 'Promoters carrying lookwalker LED screens through a busy city street', caption: 'Promoters in a high-footfall street.' },
                { src: '/lookwalker-gallery-1.webp', w: 1200, h: 600, alt: 'Two lookwalker promoters walking down a tree-lined road', caption: 'Walking screens put your message at eye level.' },
            ],
        },
        {
            id: 'vehicle-branding',
            title: 'Vehicle branding',
            blurb: 'Full and partial wraps for cars, autos, taxis and commercial fleets.',
            link: { to: '/vehicle-branding', label: 'See vehicle branding' },
            items: [
                { src: '/vehicle-branding-hero-1.webp', w: 1024, h: 562, alt: 'Branded car, truck, auto-rickshaw and taxi with advertising wraps', caption: 'A mixed fleet of cars, autos and trucks carrying one campaign.' },
                { src: '/vehicle-branding-hero-2.webp', w: 1024, h: 558, alt: 'Vehicles being wrapped at a vehicle branding installation centre', caption: 'Vinyl wraps being fitted at an installation centre.' },
            ],
        },
        {
            id: 'signage-print-video',
            title: 'Signage, printing and video',
            blurb: 'The rest of our work: shop signage, commercial printing and corporate video.',
            link: { to: '/services', label: 'See all services' },
            items: [
                { src: '/signage-preview.webp', w: 1376, h: 768, alt: 'Illuminated 3D shopfront sign at dusk', caption: '3D illuminated shopfront signage.' },
                { src: '/printing-preview.webp', w: 1376, h: 768, alt: 'Commercial printing press producing colourful print jobs', caption: 'Commercial printing for brochures, flyers and large formats.' },
                { src: '/video-production-preview.webp', w: 1376, h: 768, alt: 'Video production studio with cameras and lighting', caption: 'Corporate and promotional video production.' },
            ],
        },
    ];

    const benefits = [
        "High Visibility in High-Traffic Areas",
        "Cost-Effective Local Marketing",
        "Dynamic Video & Image Capabilities",
        "Targeted Geographic Campaigns"
    ];

    const faqs = [
        {
            q: "What areas do your LED advertising vans cover?",
            a: "Our mobile LED advertising vans operate extensively throughout Thrissur, Kochi, Kozhikode, Trivandrum, and all major cities and towns across Kerala. We can strategically route our vehicles to target your specific demographic footprint."
        },
        {
            q: "How does LED Van Advertising compare to traditional billboards?",
            a: "Unlike static billboards that rely on people passing by, our LED vans are mobile. They take your message directly to your audience, ensuring maximum reach. Additionally, the bright, dynamic nature of digital LED screens captures attention far better than traditional printed media."
        },
        {
            q: "Can I run video advertisements on the LED screens?",
            a: "Absolutely! Our high-resolution LED screens support full-motion video, animations, and static imagery. This allows you to tell a compelling story and engage viewers much more effectively than a static image."
        }
    ];

    return (
        <>
        <Seo
            title={GALLERY_TITLE}
            description={GALLERY_DESCRIPTION}
            keywords="LED van advertising gallery, Thrissur campaign photos, Kerala mobile advertising gallery, lookwalker campaigns, B2P International case studies"
            path="/gallery"
            schema={[
                localBusinessSchema,
                buildWebPageSchema({
                    name: GALLERY_TITLE,
                    description: GALLERY_DESCRIPTION,
                    path: '/gallery',
                    type: 'CollectionPage',
                }),
                buildBreadcrumbSchema([
                    { name: 'Home', path: '/' },
                    { name: 'Gallery', path: '/gallery' },
                ]),
                buildFaqSchema(faqs.map((item) => ({ question: item.q, answer: item.a }))),
            ]}
        />
        <section id="gallery-hero" className="py-24 bg-slate-50 relative">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6 leading-tight"
                    >
                        Our Campaign <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">Gallery</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-slate-600 leading-relaxed"
                    >
                        Discover the power of mobile outdoor marketing. Browse through our successful LED Van campaigns, roadshows, and lookwalker activations across Thrissur and Kerala.
                    </motion.p>
                </div>

                {/* Image Gallery, grouped by service */}
                <div className="space-y-20 mb-20">
                    {groups.map((group) => (
                        <section key={group.id} aria-labelledby={`gallery-${group.id}`}>
                            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                                <div className="max-w-2xl">
                                    <h2 id={`gallery-${group.id}`} className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">{group.title}</h2>
                                    <p className="text-slate-600 text-lg leading-relaxed">{group.blurb}</p>
                                </div>
                                <Link to={group.link.to} className="inline-flex items-center gap-2 font-semibold text-brand-primary hover:gap-3 transition-all shrink-0">
                                    {group.link.label} <ArrowRight size={18} />
                                </Link>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {group.items.map((img) => (
                                    <figure key={img.src} className="rounded-2xl overflow-hidden bg-white border border-slate-200">
                                        <img
                                            src={img.src}
                                            alt={img.alt}
                                            loading="lazy"
                                            decoding="async"
                                            width={img.w}
                                            height={img.h}
                                            className="w-full aspect-[4/3] object-cover"
                                        />
                                        <figcaption className="p-4 text-sm text-slate-600 leading-relaxed">{img.caption}</figcaption>
                                    </figure>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                {/* SEO Content Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Plan a Campaign Like These</h2>
                        <div className="space-y-4 text-slate-600 leading-relaxed">
                            <p>
                                When you browse the photos, look at where the audience would see the screen. At a roadside stop, the screen should face the main flow of pedestrians or traffic. At a stage event, check whether parked vehicles or the front rows could block the view from farther back.
                            </p>
                            <p>
                                Keep roadshow videos easy to understand in a few seconds. Lead with the brand and the main message, use lettering that reads from a distance, and include a location or event date when it matters. For a stationary display, the audience may have more time to read the details.
                            </p>
                            <p>
                                If a setup in the gallery looks right for your event, share the example along with your venue or route, dates, and the kind of audience you want to reach. Those details help us choose between a mobile LED vehicle, a stage screen, or a lookwalker team.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100"
                    >
                        <h3 className="text-2xl font-bold text-slate-900 mb-6">Why Choose Our LED Services?</h3>
                        <ul className="space-y-4 mb-8">
                            {benefits.map((benefit, i) => (
                                <li key={i} className="flex items-start gap-4">
                                    <CheckCircle2 className="w-6 h-6 text-brand-primary flex-shrink-0 mt-1" />
                                    <span className="text-lg text-slate-700">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <p className="text-slate-600 italic">
                                "Partnering with B2P International transformed our local reach. The LED van campaigns brought foot traffic directly to our stores during the festival season."
                            </p>
                            <p className="mt-4 font-bold text-slate-900">— Satisfied Retail Partner</p>
                        </div>
                    </motion.div>
                </div>

                {/* FAQ Section */}
                <div className="max-w-4xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-10 text-center">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        {faqs.map((faq, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
                            >
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{faq.q}</h3>
                                <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-slate-900 to-[#08111f] rounded-[2.5rem] p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl"
                >
                    <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay"></div>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-secondary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
                    
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-black mb-6">Ready to Dominate the Streets?</h2>
                        <p className="text-lg md:text-xl text-slate-300 mb-10">
                            Contact us today to book an LED Van or lookwalker for your next big campaign in Kerala. Let's make your brand unmissable.
                        </p>
                        <a 
                            href="/#contact" 
                            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-primary to-brand-secondary text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 hover:shadow-[0_0_30px_rgba(var(--brand-primary-rgb),0.4)] transition-all duration-300"
                        >
                            Start Your Campaign
                            <ArrowRight size={20} />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
        </>
    );
};

export default Gallery;
