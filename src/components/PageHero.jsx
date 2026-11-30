import React from 'react';
import { ArrowRight } from 'lucide-react';

const isExternal = (href) => /^https?:\/\//.test(href);

const PageHero = ({ eyebrow, title, intro, image, imageAlt, imageWidth = 1200, imageHeight = 800, caption, primary, secondary, children, underNav = true }) => (
    <section className={`bg-paper text-ink ${underNav ? 'pt-28 md:pt-32' : 'pt-2 md:pt-4'} pb-16 md:pb-20 border-b border-ink/10`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
                {eyebrow && (
                    <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink/60">
                        <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
                        {eyebrow}
                    </p>
                )}
                <h1 className="font-display mt-5 text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.04] font-extrabold tracking-[-0.03em]">
                    {title}
                </h1>
                {intro && <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">{intro}</p>}
                {(primary || secondary) && (
                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                        {primary && (
                            <a
                                href={primary.href}
                                {...(isExternal(primary.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-primary px-7 py-4 font-semibold text-white hover:bg-brand-secondary transition-colors"
                            >
                                {primary.label} <ArrowRight size={18} />
                            </a>
                        )}
                        {secondary && (
                            <a
                                href={secondary.href}
                                {...(isExternal(secondary.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                className="inline-flex items-center justify-center gap-2 rounded-md border border-ink/20 px-7 py-4 font-semibold hover:border-ink transition-colors"
                            >
                                {secondary.label}
                            </a>
                        )}
                    </div>
                )}
                {children}
            </div>
            {image && (
                <figure className="lg:col-span-6 relative">
                    <img
                        src={image}
                        alt={imageAlt}
                        width={imageWidth}
                        height={imageHeight}
                        fetchPriority="high"
                        decoding="async"
                        className="w-full aspect-[4/3] object-cover rounded-lg"
                    />
                    {caption && (
                        <figcaption className="absolute left-4 bottom-4 rounded-md bg-paper px-4 py-3 text-sm font-semibold shadow-sm">
                            {caption}
                        </figcaption>
                    )}
                </figure>
            )}
        </div>
    </section>
);

export default PageHero;
