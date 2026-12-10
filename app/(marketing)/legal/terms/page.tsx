import type { Metadata } from "next"
import { LegalDocument } from "@/components/sections/legal/legal-document"
import { siteConfig } from "@/config/site"
import {
    termsClosing,
    termsLastUpdated,
    termsNotice,
    termsPreamble,
    termsSections,
} from "./terms-content"

export const metadata: Metadata = {
    title: "Terms of Service",
    description: `Terms governing your use of the ${siteConfig.name} platform.`,
}

export default function TermsPage() {
    return (
        <LegalDocument
            title="Terms of Service"
            subtitle="End User Licence Agreement"
            lastUpdated={termsLastUpdated}
            notice={termsNotice}
            preamble={termsPreamble}
            sections={termsSections}
            closing={termsClosing}
        />
    )
}
