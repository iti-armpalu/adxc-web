import { PortableText, type PortableTextComponents } from "next-sanity"
import { YouTubeEmbed } from "@/components/sections/youtube-embed"
import { PromptCard } from "@/components/sections/guide/prompt-card"
import type {
    GuideBlock,
    GuideCalloutBlock,
    GuidePromptListBlock,
    GuideTableBlock,
    GuideYouTubeBlock,
} from "@/lib/cms/types"
import { getYouTubeId } from "@/lib/youtube"

const text: PortableTextComponents = {
    block: {
        normal: ({ children }) => <p className="mt-4 first:mt-0">{children}</p>,
    },
    list: {
        bullet: ({ children }) => (
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-brand-600 first:mt-0">{children}</ul>
        ),
        number: ({ children }) => (
            <ol className="mt-4 list-decimal space-y-2 pl-5 marker:font-medium marker:text-brand-600 first:mt-0">
                {children}
            </ol>
        ),
    },
    marks: {
        strong: ({ children }) => <strong className="font-bold text-foreground">{children}</strong>,
        code: ({ children }) => (
            <code className="rounded-xs bg-brand-100 px-1.5 py-0.5 font-mono text-[0.875em] text-brand-700">
                {children}
            </code>
        ),
        link: ({ value, children }) => {
            const href: string = value?.href ?? ""
            const external = /^https?:/.test(href)
            return (
                <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-primary underline decoration-brand-300 underline-offset-4 transition-colors hover:decoration-brand-600"
                >
                    {children}
                </a>
            )
        },
    },
}

function GuideTable({ value }: { value: GuideTableBlock }) {
    return (
        <div
            role="region"
            aria-label={value.headers?.join(", ") || "Table"}
            tabIndex={0}
            className="mt-6 overflow-x-auto rounded-xl border border-brand-200 bg-card focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <thead className="bg-brand-50">
                    <tr>
                        {value.headers?.map((header, i) => (
                            <th key={i} scope="col" className="px-4 py-3 font-bold text-brand-700">
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {value.rows?.map((row) => (
                        <tr key={row._key} className="border-t border-brand-200">
                            {row.cells?.map((cell, i) => (
                                <td key={i} className="px-4 py-3 align-top first:font-medium first:text-foreground">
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

function GuideVideo({ value }: { value: GuideYouTubeBlock }) {
    const videoId = value.url ? getYouTubeId(value.url) : null

    return (
        <figure className="mt-6">
            {videoId ? (
                <YouTubeEmbed videoId={videoId} title={value.caption || "Video"} />
            ) : (
                // No usable link in Studio yet, so say so rather than drop the block.
                <div className="flex aspect-video w-full items-center justify-center rounded-lg border border-dashed border-brand-300 bg-brand-50 text-sm text-brand-700">
                    Video coming soon
                </div>
            )}
            {value.caption && (
                <figcaption className="mt-3 text-sm text-muted-foreground">{value.caption}</figcaption>
            )}
        </figure>
    )
}

function GuideCallout({ value }: { value: GuideCalloutBlock }) {
    return (
        <aside className="mt-6 rounded-xl border border-brand-200 bg-brand-50 p-5 sm:p-6">
            {value.title && <p className="mb-2 text-lg font-bold text-brand-700">{value.title}</p>}
            {value.body && <PortableText value={value.body} components={text} />}
        </aside>
    )
}

function GuidePrompts({ value }: { value: GuidePromptListBlock }) {
    return (
        <div className="mt-8">
            {value.heading && <h3 className="text-xl text-foreground">{value.heading}</h3>}
            <ul className="mt-4 space-y-3">
                {value.prompts?.map((prompt, i) => <PromptCard key={i} prompt={prompt} />)}
            </ul>
        </div>
    )
}

/** headingIds: anchor id for each h2, keyed by block _key. */
export function GuideBody({ body, headingIds }: { body: GuideBlock[]; headingIds: Map<string, string> }) {
    const components: PortableTextComponents = {
        ...text,
        block: {
            normal: ({ children }) => <p className="mt-4 first:mt-0">{children}</p>,
            h2: ({ children, value }) => (
                <h2
                    id={headingIds.get(value._key ?? "")}
                    className="mt-14 scroll-mt-32 border-t border-border pt-10 text-foreground first:mt-0 first:border-t-0 first:pt-0"
                >
                    {children}
                </h2>
            ),
            h3: ({ children }) => <h3 className="mt-8 text-xl text-foreground first:mt-0">{children}</h3>,
        },
        types: {
            table: GuideTable,
            youtube: GuideVideo,
            callout: GuideCallout,
            promptList: GuidePrompts,
        },
    }

    return <PortableText value={body} components={components} />
}
