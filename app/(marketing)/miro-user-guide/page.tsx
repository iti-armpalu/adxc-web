import type { Metadata } from "next";
import { getSiteSeo } from "@/lib/cms/queries";
import { buildMetadata } from "@/lib/seo/build-metadata";

// All page copy lives here so it's easy to swap when the final content arrives.
const CONTENT = {
    metaTitle: "Using ADXC in Miro",
    metaDescription: "How to connect ADXC in Miro Sidekick, ask questions and buy answers.",
    title: "Using ADXC in Miro",
    intro: "ADXC answers consumer research questions inside Miro Sidekick, using premium data sources. You see the price of each answer before you buy it.",
    videoNote: "Video guides are coming soon.",
    steps: [
        {
            title: "Connect ADXC",
            body: "In Miro, open Sidekick and connect ADXC. A sign-in window opens.",
        },
        {
            title: "Sign in with your work email",
            body: "We email you a 6-digit code.",
        },
        {
            title: "Set up your account",
            body: "The first time, fill in a short form, then select “Allow Miro to use ADXC”.",
        },
        {
            title: "Ask a question",
            body: "Ask in Sidekick as usual. ADXC shows a quote with a short summary.",
        },
        {
            title: "Buy the answer",
            body: "Approve the quote to get the full answer. You only pay for answers you approve.",
        },
    ],
    help: {
        title: "Need help?",
        lead: "Email us at",
        email: "contact@adxc.ai",
    },
} as const;

// Not linked from nav, footer or sitemap; never indexed.
export async function generateMetadata(): Promise<Metadata> {
    const siteSeo = await getSiteSeo();
    return {
        ...buildMetadata({
            seo: { metaTitle: CONTENT.metaTitle, metaDescription: CONTENT.metaDescription },
            siteSeo,
            path: "/miro-user-guide",
        }),
        robots: {
            index: false,
            follow: false,
            nocache: true,
            googleBot: { index: false, follow: false },
        },
    };
}

export default function MiroUserGuidePage() {
    return (
        <section className="relative w-full mt-header bg-background overflow-hidden">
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

            <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-20">
                <h1 className="text-balance max-md:text-3xl max-md:leading-[1.1]">{CONTENT.title}</h1>
                <p className="mt-3 text-base text-foreground-alt md:mt-6 md:text-lg">{CONTENT.intro}</p>
                <p className="mt-3 text-sm text-muted-foreground">{CONTENT.videoNote}</p>

                <ol className="mt-10 space-y-4 md:mt-12">
                    {CONTENT.steps.map((step, i) => (
                        <li key={step.title} className="flex gap-4 bg-card border border-border rounded-lg p-5 sm:p-6">
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                                {i + 1}
                            </span>
                            <div>
                                <h2 className="text-lg font-medium text-primary md:text-xl">{step.title}</h2>
                                <p className="mt-1 text-foreground-alt">{step.body}</p>
                            </div>
                        </li>
                    ))}
                </ol>

                <div className="mt-10 md:mt-12">
                    <h2 className="text-lg font-medium text-primary md:text-xl">{CONTENT.help.title}</h2>
                    <p className="mt-1 text-foreground-alt">
                        {CONTENT.help.lead}{" "}
                        <a href={`mailto:${CONTENT.help.email}`} className="text-primary underline underline-offset-4">
                            {CONTENT.help.email}
                        </a>
                        .
                    </p>
                </div>
            </div>
        </section>
    );
}
