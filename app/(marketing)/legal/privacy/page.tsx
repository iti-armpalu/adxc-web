import type { Metadata } from "next"
import { LegalDocument } from "@/components/sections/legal/legal-document"
import { siteConfig } from "@/config/site"
import { privacyFootnote, privacyLastUpdated, privacySections } from "./privacy-content"

export const metadata: Metadata = {
    title: "Privacy Notice",
    description: `How ${siteConfig.name} collects, uses, and protects your personal information.`,
}

export default function PrivacyPage() {
    return (
        <LegalDocument
            title="Privacy Notice"
            lastUpdated={privacyLastUpdated}
            sections={privacySections}
            footnote={privacyFootnote}
        />
    )
}
