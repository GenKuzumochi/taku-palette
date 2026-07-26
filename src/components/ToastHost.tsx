import { useEffect, useState } from "react"
import { toastStore, type Toast } from "../lib/toast"

export function ToastHost() {
    const [toasts, setToasts] = useState<Toast[]>([])

    useEffect(() => toastStore.subscribe(setToasts), [])

    if (toasts.length === 0) return null

    return (
        <div className="toast-host" role="status" aria-live="polite">
            {toasts.map(t => (
                <div key={t.id} className={`toast toast--${t.tone}`}>
                    {t.message}
                </div>
            ))}
        </div>
    )
}
