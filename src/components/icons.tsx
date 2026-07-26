type IconProps = { className?: string }

export function DiceIcon({ className }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" fill="none" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="8" cy="8" r="1.4" fill="currentColor" />
            <circle cx="16" cy="8" r="1.4" fill="currentColor" />
            <circle cx="12" cy="12" r="1.4" fill="currentColor" />
            <circle cx="8" cy="16" r="1.4" fill="currentColor" />
            <circle cx="16" cy="16" r="1.4" fill="currentColor" />
        </svg>
    )
}

export function CopyIcon({ className }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" fill="none" aria-hidden="true">
            <rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
    )
}

export function ImportIcon({ className }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" fill="none" aria-hidden="true">
            <path d="M12 3v11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M7.5 10 12 14.5 16.5 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    )
}

export function TokenIcon({ className }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
            <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    )
}
