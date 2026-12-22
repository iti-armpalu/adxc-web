import { Fragment, type ReactNode } from "react"
import { PromptCard } from "@/components/sections/guide/prompt-card"
import { YouTubeEmbed } from "@/components/sections/youtube-embed"
import type { GuideContent } from "@/lib/cms/types"
import { getYouTubeId } from "@/lib/youtube"

export type GuideSection = { id: string; heading?: string; content: ReactNode }

const CREDITS_ID = "credits"

function GuideLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a
            href={href}
            {...(/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="text-primary underline decoration-brand-300 underline-offset-4 transition-colors hover:decoration-brand-600"
        >
            {children}
        </a>
    )
}

function Strong({ children }: { children: ReactNode }) {
    return <strong className="font-bold text-foreground">{children}</strong>
}

/** Plain text from Studio, plus **bold**, `code` and [text](https://…) links. */
function Inline({ text }: { text: string }) {
    const parts = text.split(/(\*\*.+?\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/)

    return parts.map((part, i) => {
        // Odd parts are the matches; even parts are the plain text between them.
        if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>
        if (part.startsWith("**")) return <Strong key={i}>{part.slice(2, -2)}</Strong>
        if (part.startsWith("`")) {
            return (
                <code
                    key={i}
                    className="rounded-xs bg-brand-100 px-1.5 py-0.5 font-mono text-[0.875em] text-brand-700"
                >
                    {part.slice(1, -1)}
                </code>
            )
        }
        const split = part.indexOf("](")
        return (
            <GuideLink key={i} href={part.slice(split + 2, -1)}>
                {part.slice(1, split)}
            </GuideLink>
        )
    })
}

function Paragraph({ text }: { text?: string }) {
    if (!text) return null
    return (
        <p className="mt-4 whitespace-pre-line first:mt-0">
            <Inline text={text} />
        </p>
    )
}

function Subheading({ text }: { text?: string }) {
    return text ? <h3 className="mt-8 text-xl text-foreground first:mt-0">{text}</h3> : null
}

function BulletList({ items }: { items: ReactNode[] }) {
    if (items.length === 0) return null
    return (
        <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-brand-600 first:mt-0">
            {items.map((item, i) => (
                <li key={i}>{item}</li>
            ))}
        </ul>
    )
}

function GuideTable({ label, headers, rows }: { label?: string; headers: string[]; rows: (string | undefined)[][] }) {
    return (
        <div
            role="region"
            aria-label={label || headers.join(", ")}
            tabIndex={0}
            className="mt-6 overflow-x-auto rounded-xl border border-brand-200 bg-card focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <thead className="bg-brand-50">
                    <tr>
                        {headers.map((header) => (
                            <th key={header} scope="col" className="px-4 py-3 font-bold text-brand-700">
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((cells, i) => (
                        <tr key={i} className="border-t border-brand-200">
                            {cells.map((cell, j) => (
                                <td key={j} className="px-4 py-3 align-top first:font-medium first:text-foreground">
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

/** The guide's sections in page order, leaving out any with nothing to show. */
export function getGuideSections(guide: GuideContent): GuideSection[] {
    const sections: GuideSection[] = []
    const email = guide.contactEmail && (
        <GuideLink href={`mailto:${guide.contactEmail}`}>{guide.contactEmail}</GuideLink>
    )

    const credits: ReactNode[] = [
        guide.creditAmount &&
            guide.creditTokens &&
            `You have ${guide.creditAmount} of research credit, which is ${guide.creditTokens} tokens (10 tokens = $1).`,
        guide.pricingNote && <Inline text={guide.pricingNote} />,
        guide.creditExpiry && `Credits expire ${guide.creditExpiry}, so use them while you have them.`,
        guide.feedbackBonus && guide.bookingUrl && (
            <>
                Book a 20-minute feedback call with us and we’ll add a further {guide.feedbackBonus}:{" "}
                <GuideLink href={guide.bookingUrl}>booking link</GuideLink>.
            </>
        ),
        email && <>To top up, email {email}.</>,
        guide.balanceNote && <Inline text={guide.balanceNote} />,
    ].filter(Boolean)
    if (credits.length > 0) {
        sections.push({ id: CREDITS_ID, heading: guide.creditsHeading, content: <BulletList items={credits} /> })
    }

    const videoId = guide.videoUrl ? getYouTubeId(guide.videoUrl) : null
    if (videoId) {
        sections.push({
            id: "demo",
            heading: guide.demoHeading,
            content: (
                <>
                    <Paragraph text={guide.demoIntro} />
                    <figure className="mt-6">
                        <YouTubeEmbed videoId={videoId} title={guide.videoCaption || "Video"} />
                        {guide.videoCaption && (
                            <figcaption className="mt-3 text-sm text-muted-foreground">{guide.videoCaption}</figcaption>
                        )}
                    </figure>
                </>
            ),
        })
    }

    if (guide.providers?.length) {
        sections.push({
            id: "data",
            heading: guide.dataHeading,
            content: (
                <>
                    <Paragraph text={guide.dataIntro} />
                    <GuideTable
                        label={guide.dataHeading}
                        headers={["Provider", "What it measures", "Markets"]}
                        rows={guide.providers.map((row) => [row.name, row.measures, row.markets])}
                    />
                    <Paragraph text={guide.dataClosing} />
                </>
            ),
        })
    }

    if (guide.useCases?.length) {
        sections.push({
            id: "use-cases",
            heading: guide.useCasesHeading,
            content: (
                <GuideTable
                    label={guide.useCasesHeading}
                    headers={["Task", "Use it to", "Main source"]}
                    rows={guide.useCases.map((row) => [row.task, row.useItFor, row.mainSource])}
                />
            ),
        })
    }

    const promptGroups = guide.promptGroups?.filter((group) => group.prompts?.some(Boolean)) ?? []
    if (promptGroups.length > 0) {
        sections.push({
            id: "prompts",
            heading: guide.promptsHeading,
            content: (
                <>
                    <Paragraph text={guide.promptsIntro} />
                    {promptGroups.map((group) => (
                        <div key={group._key} className="mt-8">
                            {group.heading && <h3 className="text-xl text-foreground">{group.heading}</h3>}
                            <ul className="mt-4 space-y-3">
                                {group.prompts?.filter(Boolean).map((prompt, i) => (
                                    <PromptCard key={i} prompt={prompt} />
                                ))}
                            </ul>
                        </div>
                    ))}
                </>
            ),
        })
    }

    const steps = guide.steps?.filter(Boolean) ?? []
    const visualRequests = guide.visualRequests?.filter(Boolean) ?? []
    if (steps.length > 0 || visualRequests.length > 0 || guide.pressureTest || guide.sharingNote) {
        sections.push({
            id: "using-adxc",
            heading: guide.usingHeading,
            content: (
                <>
                    {steps.length > 0 && (
                        <ol className="mt-4 list-decimal space-y-2 pl-5 marker:font-medium marker:text-brand-600">
                            {steps.map((step, i) => (
                                <li key={i}>
                                    <Inline text={step} />
                                </li>
                            ))}
                        </ol>
                    )}
                    {visualRequests.length > 0 && (
                        <>
                            <Subheading text={guide.visualHeading} />
                            <Paragraph text={guide.visualIntro} />
                            <BulletList items={visualRequests.map((request, i) => <Inline key={i} text={request} />)} />
                        </>
                    )}
                    <Paragraph text={guide.pressureTest} />
                    {guide.sharingNote && (
                        <>
                            <Subheading text={guide.sharingHeading} />
                            <Paragraph text={guide.sharingNote} />
                        </>
                    )}
                </>
            ),
        })
    }

    const tips = guide.tips?.filter((tip) => tip.lead || tip.text) ?? []
    const contact = email && guide.contactLine
    if (tips.length > 0 || contact) {
        sections.push({
            id: "tips",
            heading: guide.tipsHeading,
            content: (
                <>
                    <BulletList
                        items={tips.map(({ _key, lead, text }) => (
                            <Fragment key={_key}>
                                {lead && <Strong>{lead}</Strong>}
                                {/* No space before text that carries on with punctuation. */}
                                {lead && text && !/^[,.;:]/.test(text) && " "}
                                {text && <Inline text={text} />}
                            </Fragment>
                        ))}
                    />
                    {contact && (
                        <p className="mt-4">
                            {guide.contactLine} {email}.
                        </p>
                    )}
                </>
            ),
        })
    }

    return sections
}

export function GuideSections({
    sections,
    introParagraphs,
    whereItWorks,
}: {
    sections: GuideSection[]
    introParagraphs: string[]
    whereItWorks?: string
}) {
    const credits = sections.find((section) => section.id === CREDITS_ID)

    return (
        <>
            {introParagraphs.map((text, i) => (
                <Paragraph key={i} text={text} />
            ))}
            {credits && (
                <section className="mt-6 rounded-xl border border-brand-200 bg-brand-50 p-5 first:mt-0 sm:p-6">
                    {credits.heading && (
                        <h2
                            id={credits.id}
                            className="mb-2 scroll-mt-32 text-lg font-bold leading-relaxed tracking-normal text-brand-700"
                        >
                            {credits.heading}
                        </h2>
                    )}
                    {credits.content}
                </section>
            )}
            <Paragraph text={whereItWorks} />
            {sections
                .filter((section) => section !== credits)
                .map(({ id, heading, content }) => (
                    <section
                        key={id}
                        className="mt-14 border-t border-border pt-10 first:mt-0 first:border-t-0 first:pt-0"
                    >
                        {heading && (
                            <h2 id={id} className="scroll-mt-32 text-foreground">
                                {heading}
                            </h2>
                        )}
                        {content}
                    </section>
                ))}
        </>
    )
}
