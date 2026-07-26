import { createMar, getMar, type HeroForceReport, type MarOption } from "./mar"
import { createYtsheetDx, getYtsheetDx } from "./dx3"
import type { MarCharacter } from "./marType"

export type SourceKind = "mar" | "dx3" | null

const MAR_PREFIXES = [
    "https://character-sheets.appspot.com/mar/",
    "http://www.character-sheets.appspot.com/mar/",
]
const DX3_PREFIX = "https://yutorize.work/ytsheet/dx3rd/"

export function detectSource(url: string): SourceKind {
    if (MAR_PREFIXES.some(prefix => url.startsWith(prefix))) return "mar"
    if (url.startsWith(DX3_PREFIX)) return "dx3"
    return null
}

export const SOURCE_LABELS: Record<Exclude<SourceKind, null>, string> = {
    mar: "マージナルヒーローズ倉庫",
    dx3: "ゆとシート DX3rd",
}

export type LoadResult = { koma: string; commands: string; heroForces?: HeroForceReport }

export async function loadCharacter(url: string, opt: MarOption): Promise<LoadResult> {
    const kind = detectSource(url)
    if (kind === "mar") {
        const json = await getMar(url)
        return createMar(json as MarCharacter, url, opt)
    }
    if (kind === "dx3") {
        const json = await getYtsheetDx(url)
        return createYtsheetDx(json)
    }
    throw new Error("対応していないURLです。キャラクターシート倉庫またはゆとシートのURLを貼り付けてください。")
}
