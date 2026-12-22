import { toPlainText, type PortableTextBlock } from "next-sanity"
import type { GuideBlock } from "./types"

export type GuideHeading = { key: string; id: string; text: string }

/** The guide's non-empty h2s, each with a unique anchor id, for the table of contents. */
export function getGuideHeadings(body: GuideBlock[]): GuideHeading[] {
    const used = new Set<string>()

    return body.flatMap((block) => {
        if (block._type !== "block" || (block as PortableTextBlock).style !== "h2") return []

        const text = toPlainText(block as PortableTextBlock).trim()
        if (!text) return []

        const base = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section"
        let id = base
        for (let n = 2; used.has(id); n++) id = `${base}-${n}`
        used.add(id)

        return [{ key: block._key ?? "", id, text }]
    })
}
