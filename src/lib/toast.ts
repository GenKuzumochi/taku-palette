export type Toast = {
    id: number
    message: string
    tone: "success" | "error"
}

type Listener = (toasts: Toast[]) => void

let toasts: Toast[] = []
let nextId = 0
const listeners = new Set<Listener>()

function emit() {
    for (const listener of listeners) listener(toasts)
}

function show(message: string, tone: Toast["tone"] = "success") {
    const id = nextId++
    toasts = [...toasts, { id, message, tone }]
    emit()
    window.setTimeout(() => dismiss(id), 3200)
}

function dismiss(id: number) {
    toasts = toasts.filter(t => t.id !== id)
    emit()
}

export const toastStore = {
    show,
    dismiss,
    subscribe(listener: Listener) {
        listeners.add(listener)
        listener(toasts)
        return () => {
            listeners.delete(listener)
        }
    },
}
