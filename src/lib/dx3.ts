// yutorize sends permissive CORS headers, so the sheet JSON can be read
// directly from the browser — no server-side proxy needed.
export async function getYtsheetDx(url: string) {
    const u = new URL(url)
    u.searchParams.set("mode", "json")
    const res = await fetch(u.href)
    if (!res.ok) throw new Error(`ゆとシートの取得に失敗しました (HTTP ${res.status})`)
    return res.json()
}

export function createYtsheetDx(data: Record<string, string | undefined> ) {
    let str = ""
    for (let i = 1; ; i++) {
        const name = data[`effect${i}Name`] ?? ""
        const note = data[`effect${i}Note`] ?? ""
        const lv = data[`effect${i}Lv`] ?? ""
        const fclty = data[`effect${i}Dfclty`] ?? ""
        const range = data[`effect${i}Range`] ?? ""
        const restrict = data[`effect${i}Restrict`] ?? ""
        const skill = data[`effect${i}Skill`] ?? ""
        const target = data[`effect${i}Target`] ?? ""
        const timing = data[`effect${i}Timing`] ?? ""
        const encroach = data[`effect${i}Encroach`] ?? ""
        str += `${name}/${lv}Lv/${timing}/${skill}/${fclty}/${range}/${target}/${encroach}/${restrict}/ ${note}\n`
        str += `:侵蝕+${encroach} ${name}\n`
        if (!name) break
    }
    return { commands: str, koma: str }
}
