import type { Metadata } from "next";
import { GuideContents } from "@/components/sections/guide/guide-contents";
import { getGuideSections, GuideSections } from "@/components/sections/guide/guide-sections";
import { getGuide, getSiteSeo } from "@/lib/cms/queries";
import { buildMetadata } from "@/lib/seo/build-metadata";

const SLUG = "miro-user-guide";

// Not linked from nav, footer or sitemap. Indexed only if "Hide from Search
// Engines" is explicitly turned off in Studio.
// The first paragraph goes under the title, the rest above the first section.
function splitIntro(intro?: string) {
    const [lead = "", ...rest] = (intro ?? "").trim().split(/\n\s*\n/);
    return { lead, rest };
}

export async function generateMetadata(): Promise<Metadata> {
    const [guide, siteSeo] = await Promise.all([getGuide(SLUG), getSiteSeo()]);
    return {
        ...(guide &&
            buildMetadata({
                seo: { metaTitle: guide.title, metaDescription: splitIntro(guide.intro).lead },
                siteSeo,
                path: `/${SLUG}`,
            })),
        ...(guide?.hideFromSearch !== false && {
            robots: {
                index: false,
                follow: false,
                nocache: true,
                googleBot: { index: false, follow: false },
            },
        }),
    };
}

export default async function MiroUserGuidePage() {
    const guide = await getGuide(SLUG);

    if (!guide) {
        console.error(`[MiroUserGuidePage] no published guide with slug "${SLUG}" in Sanity`);

        return (
            <section className="min-h-[60vh] flex items-center justify-center px-4">
                <p className="text-muted-foreground text-center">
                    We&apos;re having trouble loading this page. Please try again shortly.
                </p>
            </section>
        );
    }

    const { lead, rest } = splitIntro(guide.intro);
    const sections = getGuideSections(guide);
    const headings = sections.flatMap(({ id, heading }) => (heading ? [{ id, text: heading }] : []));

    return (
        <>
            <section className="relative w-full mt-header bg-background overflow-hidden border-b border-border">
                {/* Diagonal glow — same as the other heroes */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        maskImage: "linear-gradient(135deg, transparent 35%, black 65%)",
                        WebkitMaskImage: "linear-gradient(135deg, transparent 35%, black 65%)",
                    }}
                >
                    <div
                        className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full"
                        style={{
                            background: "radial-gradient(circle, var(--color-brand-200) 0%, transparent 70%)",
                            opacity: 0.4,
                        }}
                    />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
                    <h1 className="max-w-3xl text-balance max-md:text-3xl max-md:leading-[1.1]">{guide.title}</h1>
                    {lead && (
                        <p className="mt-3 max-w-2xl whitespace-pre-line text-base text-foreground-alt md:mt-6 md:text-lg">
                            {lead}
                        </p>
                    )}
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
                <nav aria-label="Contents" className="hidden lg:block">
                    {headings.length > 0 && <GuideContents headings={headings} />}
                </nav>

                <article className="max-w-3xl leading-relaxed text-foreground-alt">
                    <GuideSections sections={sections} introParagraphs={rest} whereItWorks={guide.whereItWorks} />
                </article>
            </div>
        </>
    );
}
