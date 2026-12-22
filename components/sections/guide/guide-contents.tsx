"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/** Sticky contents list that highlights the section being read. */
export function GuideContents({ headings }: { headings: { id: string; text: string }[] }) {
    const [activeId, setActiveId] = useState<string | undefined>(headings[0]?.id)
    // After a click, that link stays active until the reader scrolls again
    // themselves. Short sections near the end can't reach the top of the screen.
    const clicked = useRef(false)

    useEffect(() => {
        const ids = headings.map((heading) => heading.id)
        const passed = new Set<string>()

        const update = () => {
            if (clicked.current) return
            const { scrollHeight } = document.documentElement
            const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2
            setActiveId(atBottom ? ids.at(-1) : (ids.findLast((id) => passed.has(id)) ?? ids[0]))
        }

        // The observed area is everything above a line 30% down the screen, so a
        // heading "intersects" once it has scrolled past that line.
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) passed.add(entry.target.id)
                    else passed.delete(entry.target.id)
                }
                update()
            },
            { rootMargin: "100000px 0px -70% 0px" }
        )
        for (const id of ids) {
            const element = document.getElementById(id)
            if (element) observer.observe(element)
        }

        const release = () => {
            clicked.current = false
        }
        const inputs = ["wheel", "touchmove", "keydown", "pointerdown"] as const
        inputs.forEach((type) => window.addEventListener(type, release, { passive: true }))
        // The observer doesn't fire at the bottom of the page, so check that on scroll.
        window.addEventListener("scroll", update, { passive: true })

        return () => {
            observer.disconnect()
            inputs.forEach((type) => window.removeEventListener(type, release))
            window.removeEventListener("scroll", update)
        }
    }, [headings])

    return (
        <div className="sticky top-32 max-h-[calc(100vh-10rem)] overflow-y-auto">
            <p className="text-caption uppercase text-muted-foreground mb-4">Contents</p>
            <ol className="border-l border-border">
                {headings.map(({ id, text }) => {
                    const active = id === activeId
                    return (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                aria-current={active ? "location" : undefined}
                                onClick={() => {
                                    clicked.current = true
                                    setActiveId(id)
                                }}
                                className={cn(
                                    "block border-l-2 py-1.5 pl-4 text-sm transition-colors",
                                    active
                                        ? "border-brand-600 font-bold text-brand-600"
                                        : "border-transparent text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {text}
                            </a>
                        </li>
                    )
                })}
            </ol>
        </div>
    )
}
