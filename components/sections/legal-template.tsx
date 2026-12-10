import type { ReactNode } from "react"
import { LegalDocument } from "@/components/sections/legal/legal-document"

type Section = {
    heading: string
    content: ReactNode
}

type Props = {
    category?: string
    title: string
    lastUpdated: string
    sections: Section[]
}

// Simple legal pages (privacy, cookies) share the terms page layout;
// sections are numbered in order.
export function LegalTemplate({ category = "Legal", title, lastUpdated, sections }: Props) {
    return (
        <LegalDocument
            eyebrow={category}
            title={title}
            lastUpdated={lastUpdated}
            sections={sections.map((section, i) => ({
                number: String(i + 1),
                title: section.heading,
                content: section.content,
            }))}
        />
    )
}
