"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PromptCard({ prompt }: { prompt: string }) {
    const [copied, setCopied] = useState(false)

    const handleCopy = async () => {
        await navigator.clipboard.writeText(prompt)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <li className="flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row sm:justify-between sm:gap-6 sm:p-5">
            <p className="min-w-0 whitespace-pre-line text-foreground [overflow-wrap:anywhere]">{prompt}</p>
            <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopy}
                aria-label={`Copy prompt: ${prompt}`}
                className="min-w-24 text-primary hover:text-primary"
            >
                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                {copied ? "Copied" : "Copy"}
            </Button>
            <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
        </li>
    )
}
