let counter = 0

/**
 * character-sheets.appspot.com only supports JSONP (no CORS headers), so a
 * plain <script> tag is the only way to read it from the browser. This is a
 * dependency-free stand-in for jQuery.getJSON's `callback=?` behaviour.
 */
export function fetchJsonp<T = unknown>(url: string, timeoutMs = 10_000): Promise<T> {
    return new Promise((resolve, reject) => {
        const callbackName = `__taku_pallet_jsonp_${Date.now()}_${counter++}`
        const script = document.createElement("script")
        let settled = false

        const win = window as unknown as Record<string, unknown>

        const cleanup = () => {
            delete win[callbackName]
            script.remove()
            window.clearTimeout(timer)
        }

        const timer = window.setTimeout(() => {
            if (settled) return
            settled = true
            cleanup()
            reject(new Error("リクエストがタイムアウトしました"))
        }, timeoutMs)

        win[callbackName] = (data: T) => {
            if (settled) return
            settled = true
            cleanup()
            resolve(data)
        }

        script.onerror = () => {
            if (settled) return
            settled = true
            cleanup()
            reject(new Error("データの取得に失敗しました"))
        }

        const separator = url.includes("?") ? "&" : "?"
        script.src = `${url}${separator}callback=${callbackName}`
        document.head.appendChild(script)
    })
}
