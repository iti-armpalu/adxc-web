import type { Metadata } from "next"
import { getAgenciesPage, getSiteSeo } from "@/lib/cms/queries"
import { buildMetadata } from "@/lib/seo/build-metadata"
import { PersonaHero } from "@/components/sections/persona/persona-hero"
import { AgenciesHowItWorks } from "@/components/sections/agencies/how-it-works"
import { AgenciesIntegrations } from "@/components/sections/agencies/integrations"
import { AgenciesPartners } from "@/components/sections/agencies/partners"
import { AgenciesCTA } from "@/components/sections/agencies/cta"
import { AgenciesOtherWays } from "@/components/sections/agencies/other-ways"

export async function generateMetadata(): Promise<Metadata> {
    const [agencies, siteSeo] = await Promise.all([getAgenciesPage(), getSiteSeo()])
    return buildMetadata({ seo: agencies?.seo, siteSeo, path: "/agencies" })
}

export default async function AgenciesPage() {
    const agencies = await getAgenciesPage()

    if (!agencies) {
        if (process.env.NODE_ENV === "development") {
            throw new Error(
                "getAgenciesPage() returned null — has the audience-agencies document been created in Sanity Studio?"
            )
        }

        console.error("[AgenciesPage] getAgenciesPage() returned null in production")

        return (
            <section className="min-h-[60vh] flex items-center justify-center px-4">
                <p className="text-muted-foreground text-center">
                    We&apos;re having trouble loading this page. Please try again shortly.
                </p>
            </section>
        )
    }

    return (
        <>
            <PersonaHero
                persona="agencies"
                label={agencies.heroLabel}
                headlineLine1={agencies.heroHeadlineLine1}
                headlineLine2={agencies.heroHeadlineLine2}
                headlineLine3={agencies.heroHeadlineLine3}
                subtext={agencies.heroSubtext}
            />
            <AgenciesPartners
                label={agencies.topPartnersLabel}
                logos={agencies.topPartnersLogos}
            />
            <AgenciesHowItWorks
                headline={agencies.howItWorksHeadline}
                features={agencies.howItWorksFeatures}
            />
            <AgenciesIntegrations
                headline={agencies.integrationsHeadline}
                subtext={agencies.integrationsSubtext}
                label={agencies.integrationsLabel}
                logos={agencies.integrationsLogos}
                moreText={agencies.integrationsMoreText}
            />
            <AgenciesCTA
                headline={agencies.ctaHeadline}
                subtext={agencies.ctaSubtext}
                buttonLabel={agencies.ctaButtonLabel}
            />
            <AgenciesOtherWays
                headline={agencies.otherWaysHeadline}
                cards={agencies.otherWays}
            />
        </>
    )
}