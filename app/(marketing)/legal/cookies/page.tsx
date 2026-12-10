import type { Metadata } from "next"
import { LegalTemplate } from "@/components/sections/legal-template"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
    title: "Cookie Policy",
    description: `How ${siteConfig.name} uses cookies and similar technologies.`,
}

export default function CookiePolicyPage() {
    return (
        <LegalTemplate
            title="Cookie Policy"
            lastUpdated="April 2025"
            sections={[
                {
                    heading: "What are cookies?",
                    content: (
                        <p>
                            Cookies are small text files placed on your device when you visit a website.
                            They are widely used to make websites work, improve efficiency, and provide
                            information to site owners.
                        </p>
                    ),
                },
                {
                    heading: "How we use cookies",
                    content: (
                        <>
                            <p>{siteConfig.name} uses cookies in the following categories:</p>
                            <div className="space-y-4 pt-1">
                                <CookieCategory
                                    name="Essential"
                                    required
                                    description="These cookies are necessary for the website to function and cannot be switched off. They are set in response to actions you take, such as setting your cookie preferences."
                                    examples={[
                                        { name: "cookie_consent", purpose: "Stores your cookie consent preferences", duration: "12 months" },
                                    ]}
                                />
                                <CookieCategory
                                    name="Analytics"
                                    description="These cookies help us understand how visitors interact with the website. All data is aggregated and anonymous."
                                    examples={[
                                        { name: "Analytics provider", purpose: "Page views, session duration, referral source", duration: "Up to 2 years" },
                                    ]}
                                />
                                <CookieCategory
                                    name="Marketing"
                                    description="These cookies may be set to measure the effectiveness of marketing campaigns and deliver relevant content."
                                    examples={[
                                        { name: "Campaign tracking", purpose: "Attribution of traffic to marketing campaigns", duration: "Up to 90 days" },
                                    ]}
                                />
                            </div>
                        </>
                    ),
                },
                {
                    heading: "Your choices",
                    content: (
                        <>
                            <p>
                                When you first visit {siteConfig.name}, you will be asked to accept or decline
                                non-essential cookies. You can change your preferences at any time by clearing
                                your browser&apos;s local storage for this site, which will re-display the consent
                                banner on your next visit.
                            </p>
                            <p>
                                You can also control cookies through your browser settings. Note that disabling
                                certain cookies may affect the functionality of the site.
                            </p>
                        </>
                    ),
                },
                {
                    heading: "Third-party cookies",
                    content: (
                        <p>
                            We use Cloudflare Turnstile to protect our forms from spam. Turnstile may set
                            cookies or use browser storage to assess whether a submission is from a human.
                            Cloudflare&apos;s privacy policy applies to these interactions.
                        </p>
                    ),
                },
                {
                    heading: "Contact",
                    content: (
                        <p>
                            If you have questions about our use of cookies, please contact us at{" "}
                            <a
                                href={`mailto:${siteConfig.contactEmail}`}
                                className="text-foreground underline decoration-brand-300 underline-offset-4 hover:decoration-brand-600 transition-colors"
                            >
                                {siteConfig.contactEmail}
                            </a>
                            .
                        </p>
                    ),
                },
            ]}
        />
    )
}

type CookieCategoryProps = {
    name: string
    description: string
    required?: boolean
    examples: { name: string; purpose: string; duration: string }[]
}

function CookieCategory({ name, description, required, examples }: CookieCategoryProps) {
    return (
        <div className="rounded-lg border border-border p-4 space-y-3">
            <div className="flex items-center gap-2">
                <p className="font-medium text-foreground">{name}</p>
                {required && (
                    <span className="rounded-xs bg-brand-50 px-2 py-0.5 text-xs text-brand-700">
                        Always active
                    </span>
                )}
            </div>
            <p className="text-muted-foreground">{description}</p>
            <div className="border-t border-border pt-3 space-y-2">
                {examples.map((ex) => (
                    <div key={ex.name} className="grid grid-cols-3 gap-2 text-xs">
                        <span className="text-foreground font-medium truncate">{ex.name}</span>
                        <span className="text-muted-foreground">{ex.purpose}</span>
                        <span className="text-muted-foreground text-right">{ex.duration}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
