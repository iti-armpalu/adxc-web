import type { Metadata } from "next";
import { GuideBody } from "@/components/sections/guide/guide-body";
import { getGuideHeadings } from "@/lib/cms/guide-headings";
import { getGuide, getSiteSeo } from "@/lib/cms/queries";
import { buildMetadata } from "@/lib/seo/build-metadata";

const SLUG = "miro-user-guide";

// Not linked from nav, footer or sitemap. Indexed only if "Hide from Search
// Engines" is explicitly turned off in Studio.
export async function generateMetadata(): Promise<Metadata> {
    const [guide, siteSeo] = await Promise.all([getGuide(SLUG), getSiteSeo()]);
    return {
        ...(guide &&
            buildMetadata({
                seo: { metaTitle: guide.title, metaDescription: guide.intro ?? "" },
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

    const body = guide.body ?? [];
    const headings = getGuideHeadings(body);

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
                    {guide.intro && (
                        <p className="mt-3 max-w-2xl whitespace-pre-line text-base text-foreground-alt md:mt-6 md:text-lg">
                            {guide.intro}
                        </p>
                    )}
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
                <nav aria-label="Contents" className="hidden lg:block">
                    {headings.length > 0 && (
                        <div className="sticky top-32 max-h-[calc(100vh-10rem)] overflow-y-auto">
                            <p className="text-caption uppercase text-muted-foreground mb-4">Contents</p>
                            <ol className="border-l border-border">
                                {headings.map((heading) => (
                                    <li key={heading.id}>
                                        <a
                                            href={`#${heading.id}`}
                                            className="block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-brand-600 hover:text-foreground"
                                        >
                                            {heading.text}
                                        </a>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    )}
                </nav>

                <article className="max-w-3xl leading-relaxed text-foreground-alt">
                    <GuideBody body={body} headingIds={new Map(headings.map((h) => [h.key, h.id]))} />
                </article>
            </div>
        </>
    );
}
