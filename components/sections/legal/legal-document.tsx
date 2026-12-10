import type { ReactNode } from "react"
import { FadeIn } from "@/components/ui/fade-in"

export type LegalBlock =
    | { type: "paragraph"; text: string }
    | { type: "list"; items: string[] }

export type LegalClause = {
    number: string
    heading?: string
    text: string
}

export type LegalSection = {
    number: string
    title: string
    blocks?: LegalBlock[]
    clauses?: LegalClause[]
    /** Free-form JSX body, for pages not written as numbered clauses */
    content?: ReactNode
}

type Props = {
    eyebrow?: string
    title: string
    subtitle?: string
    lastUpdated: string
    notice?: string
    preamble?: string[]
    sections: LegalSection[]
    closing?: string
}

const linkClass =
    "text-foreground underline decoration-brand-300 underline-offset-4 hover:decoration-brand-600 transition-colors"

const sectionId = (n: string) => `section-${n}`
const clauseId = (n: string) => `clause-${n.replace(".", "-")}`
const anchorFor = (ref: string) => (ref.includes(".") ? clauseId(ref) : sectionId(ref))

// Defined terms (**Term**), email addresses, and clause references ("clause 3.6", "s13.4")
const INLINE =
    /(\*\*[^*]+\*\*)|([\w.+-]+@[\w-]+\.[a-z]{2,})|\b(clauses?|s)\s?(\d{1,2}(?:\.\d{1,2})?)\b/g

function renderInline(text: string, targets: Set<string>): ReactNode[] {
    const out: ReactNode[] = []
    let last = 0

    for (const match of text.matchAll(INLINE)) {
        const [full, term, email, , ref] = match
        const index = match.index ?? 0
        if (index > last) out.push(text.slice(last, index))

        if (term) {
            out.push(
                <strong key={index} className="font-medium text-foreground">
                    {term.slice(2, -2)}
                </strong>,
            )
        } else if (email) {
            out.push(
                <a key={index} href={`mailto:${email}`} className={linkClass}>
                    {email}
                </a>,
            )
        } else if (ref && targets.has(ref)) {
            out.push(
                <a key={index} href={`#${anchorFor(ref)}`} className={linkClass}>
                    {full}
                </a>,
            )
        } else {
            out.push(full)
        }

        last = index + full.length
    }

    if (last < text.length) out.push(text.slice(last))
    return out
}

function Notice({ children }: { children: ReactNode }) {
    return (
        <div className="rounded-lg border border-brand-200 border-l-2 border-l-brand-600 bg-brand-50 px-5 py-4 text-sm leading-relaxed text-brand-800">
            {children}
        </div>
    )
}

export function LegalDocument({
    eyebrow = "Legal",
    title,
    subtitle,
    lastUpdated,
    notice,
    preamble = [],
    sections,
    closing,
}: Props) {
    const targets = new Set<string>()
    for (const section of sections) {
        targets.add(section.number)
        section.clauses?.forEach((clause) => targets.add(clause.number))
    }

    return (
        <div className="bg-card">
            {/* Hero */}
            <FadeIn>
                <section className="border-b border-border">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-16 sm:pt-40">
                        <p className="text-caption uppercase text-brand-600 mb-4">{eyebrow}</p>
                        <h1 className="tracking-tight text-foreground max-w-3xl">{title}</h1>
                        {subtitle && (
                            <p className="mt-3 text-lg text-foreground-alt">{subtitle}</p>
                        )}
                        <p className="mt-6 text-sm text-muted-foreground">Last updated: {lastUpdated}</p>
                    </div>
                </section>
            </FadeIn>

            {/* Body */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
                <nav aria-label="Contents" className="hidden lg:block">
                    <div className="sticky top-32">
                        <p className="text-caption uppercase text-muted-foreground mb-4">Contents</p>
                        <ol className="border-l border-border">
                            {sections.map((section) => (
                                <li key={section.number}>
                                    <a
                                        href={`#${sectionId(section.number)}`}
                                        className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-brand-600 hover:text-foreground"
                                    >
                                        <span className="w-5 shrink-0 tabular-nums text-brand-600">
                                            {section.number}
                                        </span>
                                        {section.title}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </div>
                </nav>

                <article className="max-w-[72ch] text-foreground-alt">
                    {(notice || preamble.length > 0) && (
                        <div className="space-y-5 text-sm leading-relaxed">
                            {notice && <Notice>{notice}</Notice>}
                            {preamble.map((paragraph, i) => (
                                <p key={i}>{renderInline(paragraph, targets)}</p>
                            ))}
                        </div>
                    )}

                    {sections.map((section) => (
                        <section
                            key={section.number}
                            id={sectionId(section.number)}
                            className="scroll-mt-32 mt-12 border-t border-border pt-10 first:mt-0 first:border-t-0 first:pt-0"
                        >
                            <h2 className="flex items-center gap-4 text-foreground">
                                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-base tabular-nums text-brand-600">
                                    {section.number}
                                </span>
                                {section.title}
                            </h2>

                            <div className="mt-6 space-y-5 text-sm leading-relaxed marker:text-brand-600">
                                {section.content}
                                {section.blocks?.map((block, i) =>
                                    block.type === "paragraph" ? (
                                        <p key={i}>{renderInline(block.text, targets)}</p>
                                    ) : (
                                        <ul key={i} className="space-y-2.5">
                                            {block.items.map((item, j) => (
                                                <li key={j} className="flex gap-3">
                                                    <span
                                                        className="mt-[0.55em] size-1.5 shrink-0 rounded-xs bg-brand-600"
                                                        aria-hidden
                                                    />
                                                    <span>{renderInline(item, targets)}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    ),
                                )}

                                {section.clauses?.map((clause) => (
                                    <div
                                        key={clause.number}
                                        id={clauseId(clause.number)}
                                        className="scroll-mt-32 grid grid-cols-[3rem_minmax(0,1fr)] gap-x-3"
                                    >
                                        <span className="tabular-nums font-medium text-brand-600">
                                            {clause.number}
                                        </span>
                                        <p>
                                            {clause.heading && (
                                                <strong className="font-medium text-foreground">
                                                    {clause.heading}{" "}
                                                </strong>
                                            )}
                                            {renderInline(clause.text, targets)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}

                    {closing && (
                        <div className="mt-12 border-t border-border pt-10">
                            <Notice>{closing}</Notice>
                        </div>
                    )}
                </article>
            </div>
        </div>
    )
}
