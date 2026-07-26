import type { CharacterClipboardData, Status } from "./ccfolia"
import { zenkana2hankana } from "./utils"
import { fetchJsonp } from "./jsonp"
import * as Mar from "./marType"

const heroforce: { [key: string]: string } = {
    "": "",
    "エクステンション":
        "単体/本文/対象が行う攻撃の対象を「範囲（選択）」に変更する。もともと「範囲（選択）」「範囲」の場合には「対象：場面（選択）」「射程：視界」に変更する。/変更後の対象を「場面（選択）」に変更し、さらに「射程：視界」に変更する。",
    "グレイトサクセス":
        "単体/判定直後/メジャーアクションの判定をクリティカルにする。/使用した判定にリアクションは行えない。",
    "スーパーアタック":
        "単体/DR直前/10D点のダメージ増加を行う（ダメージを受けるキャラクター１人のみ）。ダメージを受ける対象がブレイクしている場合、さらに属性を〈神〉に変更。/さらにダメージ属性を〈神〉に変更し、ダメージを適用するキャラクターをHF以外で変更できなくなる。",
    "スクランブルアタック":
        "単体/DR直前/5D点のダメージ増加を行う（ダメージを受けるキャラクターすべて）。ダメージを受ける対象が1人でもブレイクしている場合、さらに属性を〈神〉に変更。/さらにダメージ属性を〈神〉に変更し、ダメージを適用するキャラクターをHF以外で変更できなくなる。",
    "ゼロダメージ":
        "自身/DR直後/実ダメージを0にする。追加で受けるバッドステータスや特技、アイテムの効果なども打ち消す。/このHFを「対象：場面（選択）」に変更する。",
    "ダブルアクセル":
        "単体☆×/イニシアチブ/対象にメインプロセスを行わせる。/このHFを「対象：単体☆」に変更する（自身に使えるようになる）。",
    "ディストラクション":
        "本文/オート/宣言されたHFの効果を打ち消す。/-",
    "ナイトメアムーン":
        "単体/判定直後/判定の達成値に-20する。クリティカルも打ち消す。ただし、HFによるクリティカルは打ち消せない《ライジングサン》を使用した判定に使用した場合には効果が相殺される）。/判定をファンブルにする。",
    "ハイスピード":
        "自身/イニシア/任意の場所に移動する。退場も可能。同じエンゲージにいる任意のキャラクターも移動、退場させることができる。/「宣言：判定直後」としてリアクションの判定に使用可能。判定をクリティカルにする。",
    "フェニックスホープ":
        "単体/オート/対象のHP、MPを最大値まで回復する。戦闘不能、死亡も回復できる。ただし、その場合の対象のFPは1となり、死亡はそのシーンで死亡したキャラクターのみ回復可能。/戦闘不能から回復した場合、FPを最大値まで回復する。",
    "ミラクルフェイト":
        "本文/オート/-/願いを１つ叶える。使用回数増加不可、コピー不可。",
    "ライジングサン":
        "単体/判定直後/判定の達成値に+20する。ファンブルも打ち消し、さらに達成値を+20する。《ナイトメアムーン》を使用した判定に使用した場合には効果が相殺される）。/判定をクリティカルにする。",
    "リブートコマンド":
        "単体☆/オート/HFの使用回数を1回分追加する。/-",
    "リベンジバイト":
        "本文/実ダメージ適用の際/あなたが受けた実ダメージを、その実ダメージを与えた相手にも同時に与える。最大で【力場値】点まで。HF以外で軽減不可。/効果を「最大で[【力場値】×2]点まで」に変更する。",
    "レインボースクリュー":
        "単体☆/イニシア/対象に5Dの〈神〉ダメージを与える。/与えるダメージを15Dに変更する。 "
}

const bodyClass: string[] = [
    "ベルトアーマー","プラトゥーン","プリティ","スーパーナチュラル","アーマメント","ミュータント","ヒートブラッド","ローカル","ジダイ"
]

const hr: { [key: string]: string } = {"ベルトアーマー":"グレイトサクセス","プラトゥーン":"レインボースクリュー","プリティ":"フェニックスホープ","スーパーナチュラル":"フェニックスホープ","アーマメント":"ゼロダメージ","ヴァリアスライフ":"リベンジバイト","エンシェント":"ナイトメアムーン","オーラアーツ":"グレイトサクセス","シンクロス":"リブートコマンド","テックスーツ":"リブートコマンド","フォーチュン":"ダブルアクセル","マジシャン":"エクステンション","オーヴァーランダー":"ゼロダメージ","ダークナイト":"ナイトメアムーン","ニンジャ":"ハイスピード","ギフトシーカー":"ライジングサン","エージェント":"グレイトサクセス","サウンドソニック":"エクステンション","ジェミニィハート":"ハイスピード","スペーシアン":"ライジングサン","ラッキースター":"グレイトサクセス","ミュータント":"ライジングサン","ヒートブラッド":"リブートコマンド","デジタリスト":"グレイトサクセス","ドリーマー":"ライジングサン","ローカル":"レインボースクリュー","アームドエンジン":"ハイスピード","エクセレント":"グレイトサクセス","ファントム":"ナイトメアムーン","ジダイ":"グレイトサクセス","アドベンチャラー":"ライジングサン","ガンスリンガー":"グレイトサクセス","サムライ":"リベンジバイト","タイムリーパー":"ダブルアクセル","マオウ":"ゼロダメージ",
    "シンテラー": "グレイトサクセス",
    "ゴールドチッリ":"ライジングサン",
    "ステラウェア":"ナイトメアムーン",
    "マッスル":"ゼロダメージ",
    "アスリート":"ハイスピード",
    "クラフター":"エクステンション",
    "コマンダー":"ダブルアクセル",
    "スパイ":"ナイトメアムーン",
    "ソードナイト":"ライジングサン",
}

export type HeroForceOrigin = "body" | "soul" | "scenario"

export type HeroForceEntry = {
    label: string
    name: string // 未選択の場合は ""
    origin: HeroForceOrigin | null // 未選択の場合は null
    sourceClasses: string[] // origin が body/soul の場合、由来しうるクラス名（複数クラスが同名を共有することがある）
}

export type HeroForceReport = {
    entries: HeroForceEntry[]
    issues: string[]
}

function groupClassNamesByForce(classNames: string[]): Map<string, string[]> {
    const map = new Map<string, string[]>()
    for (const n of classNames) {
        const force = hr[n]
        if (!force) continue
        const list = map.get(force) ?? []
        list.push(n)
        map.set(force, list)
    }
    return map
}

// ヒーローフォースは「ボディークラスから1つ・ソウルクラスから1つ・シナリオ提示のものを1つ」選ぶルール。
// この関数は各スロットの選択内容がボディー/ソウル/シナリオ提示のどれに由来するかを判定し、
// ルールに沿っているかどうかの所見をあわせて返す。
export function describeHeroForces(data: Mar.MarCharacter): HeroForceReport {
    // クラス名は選択式なら name、自由入力（カスタムクラス等）なら nametext にしか入らないことがある
    // （例：「ステラウェア」は name:null, nametext:"ステラウェア" のことがある）。
    // 他の集計関数（createMarParams など）と同じく nametext を優先してフォールバックする。
    const classNames = data.classes.map(c => c.nametext ?? c.name).filter((n): n is string => Boolean(n))
    const bodyClassNames = classNames.filter(n => bodyClass.includes(n))
    const soulClassNames = classNames.filter(n => !bodyClass.includes(n))
    const bodyClassesByForce = groupClassNamesByForce(bodyClassNames)
    const soulClassesByForce = groupClassNamesByForce(soulClassNames)

    // 同じヒーローフォース名を複数のクラスが共有していることが多い（例：ナイトメアムーンは
    // エンシェント/ダークナイト/ファントム/ステラウェア/スパイで共通）ため、名前が一致するかどうかは
    // 「その可能性がある」程度の目安でしかなく、確実な判定はできない。一致したものは素直に
    // ボディー/ソウル由来として扱い、判定に迷っても無理にシナリオ提示側へは倒さない。
    const classify = (name: string): { origin: HeroForceOrigin | null, sourceClasses: string[] } => {
        if (!name) return { origin: null, sourceClasses: [] }
        const bodySource = bodyClassesByForce.get(name)
        if (bodySource) return { origin: "body", sourceClasses: bodySource }
        const soulSource = soulClassesByForce.get(name)
        if (soulSource) return { origin: "soul", sourceClasses: soulSource }
        return { origin: "scenario", sourceClasses: [] }
    }

    const entries: HeroForceEntry[] = data.specials.map((s, i) => {
        const name = s?.name ?? ""
        const { origin, sourceClasses } = classify(name)
        return { label: `ヒーローフォース${i + 1}`, name, origin, sourceClasses }
    })

    const issues: string[] = []

    // ヒーローフォースは本来3枠（ボディー1・ソウル1・シナリオ提示1）のはず。
    // 枠数自体が3でない場合は前提が崩れているので、他のチェックは行わずこれだけ知らせる。
    if (entries.length !== 3) {
        issues.push("ヒーローフォースが3つではありません。")
        return { entries, issues }
    }

    const selectedCount = entries.filter(e => e.name !== "").length

    if (selectedCount === 0) {
        issues.push("すべてデフォルトのままです。変更し忘れていませんか？")
        return { entries, issues }
    }

    // クラス名の共有によって判定の精度が高くないため、警告は「該当がまったくない」
    // ケースに絞る（数を厳密に数えるチェックは誤検知が多いため行わない）。
    // また、そもそもそのクラスを持っていない場合はチェック自体をスキップする。
    if (bodyClassNames.length > 0 && !entries.some(e => e.origin === "body")) {
        issues.push("ボディークラスのヒーローフォースが選択されていないようです。")
    }
    if (soulClassNames.length > 0 && !entries.some(e => e.origin === "soul")) {
        issues.push("ソウルクラスのヒーローフォースが選択されていないようです。")
    }

    // 全枠が埋まっていて、かつ全部が所属クラス由来（＝シナリオ提示らしき枠が1つもない）場合、
    // シナリオ提示のヒーローフォースへの変更を忘れている可能性が高い。
    if (selectedCount === entries.length && !entries.some(e => e.origin === "scenario")) {
        issues.push("すべて所属クラス由来のヒーローフォースのようです。シナリオ提示のものに変更し忘れていませんか？")
    }

    return { entries, issues }
}

export function getMar(url: string) {
    const key = new URL(url).searchParams.get("key")
    return fetchJsonp(`https://character-sheets.appspot.com/mar/display?ajax=1&key=${key}`)
}

function createArmors(data: Mar.MarCharacter) {
    const x = data.armourstotal
    return `斬${x.slash}/刺${x.pierce}/殴${x.crash}/炎${x.fire}/氷${x.ice}/電${x.thunder}/光${x.light}/闇${x.dark}`
}

export function createMarParams(data: Mar.MarCharacter) {
    const classes: [string, number][] = data.classes.map(c => ([c.nametext ?? c.name, parseInt(c.level, 10)]))
    const res = []
    res.push({ label: "体力", value: data.abl.strong.dispbonus },
        { label: "反射", value: data.abl.reflex.dispbonus },
        { label: "知覚", value: data.abl.sense.dispbonus },
        { label: "理知", value: data.abl.intellect.dispbonus },
        { label: "意志", value: data.abl.will.dispbonus },
        { label: "幸運", value: data.abl.bllesing.dispbonus },
        { label: "命中", value: data.outfits.total.hit },
        { label: "回避", value: data.outfits.total.dodge },
        { label: "心魂", value: data.outfits.total.magic },
        { label: "魂魄", value: data.outfits.total.countermagic },
        { label: "行動", value: data.outfits.total.action })
    res.push(...classes.map(([name, level]) => ({ label: name + "CL", value: String(level) })))
    return res
}

export function createMar(data: Mar.MarCharacter, url: string, marOpt: MarOption): { commands: string, koma: string, heroForces: HeroForceReport } {
    const p = createMarPalette(data, marOpt)
    const st = getStatusCommand(data.skills)
    const heroForces = describeHeroForces(data)
    const name = data.base.name.match(/(.+?)[(（]/)?.[1] ?? data.base.name
    const obj: CharacterClipboardData = {
        kind: "character",
        data: {
            name,
            memo: `${data.base.name ?? ""} ${data.base.nameKana ? `(${data.base.nameKana})` : ""}\nPL:${data.base.player}\n\n` + createArmors(data),
            commands: p,
            externalUrl: url,
            initiative: parseInt(data.outfits.total.action),
            params: createMarParams(data),
            status: [
                { label: "FP", max: parseInt(data.outfits.total.fp, 10), value: parseInt(data.outfits.total.fp, 10) },
                { label: "HP", max: parseInt(data.outfits.total.hp, 10), value: parseInt(data.outfits.total.hp, 10) },
                { label: "MP", max: parseInt(data.outfits.total.mp, 10), value: parseInt(data.outfits.total.mp, 10) }
            ].concat(
                data.specials.map((x: { name?: string }) => ({ label: zenkana2hankana(x.name), max: 0, value: 1 })),
                [{ label: "財産点", max: parseInt(data.addfortunepoint, 10), value: parseInt(data.addfortunepoint, 10) }],
                st
            )
        }
    }

    return { commands: obj.data.commands!, koma: JSON.stringify(obj), heroForces }
}

function getStatusCommand(skills: Mar.Skill[]): Status[] {
    const res = []
    for (const skill of skills) {
        for (const l of (skill.memo?.split("\n") ?? [])) {
            const [, value, max, rawLabel] = l.match(/^;(\d+)\/(\d+)\s*(.*)$/) ?? []
            if (value) {
                const label = rawLabel || skill.name
                res.push({ value: parseInt(value, 10), max: parseInt(max, 10), label })
            } else {
                const [, max, rawLabel] = l.match(/;1?シーン(\d+)\s*(.*)$/) ?? l.match(/;1?ラウンド(\d+)\s*(.*)$/) ?? l.match(/;1?R(\d+)\s*(.*)$/) ?? l.match(/;1?シナリオ(\d+)\s*(.*)$/) ?? []
                if (!max) continue
                res.push({ value: parseInt(max, 10), max: parseInt(max, 10), label: rawLabel || skill.name })
            }
        }
    }
    return res
}

// name/class/timing等、単一の値が入る欄用。念のため前後の空白だけ落とす。
function singleLine(text: string | null | undefined): string {
    return (text ?? "").trim()
}

// ;（GM専用注記）/ :（ラベル操作）/ //（変数定義）はCCFOLIA側が行単体をコマンドとして
// 受け取って初めて機能する構文。これらが1つもない地の文だけの特技は、エスケープ改行(\n)で
// ヘッダー行の末尾に折りたたんで1コマンドにまとめる。1つでもあれば、折りたたまずに
// 行ごと独立したコマンドとして出力する（1行目が地の文ならヘッダー行の末尾に続ける）。
function isSpecialLine(line: string): boolean {
    return line.startsWith(";") || line.startsWith(":") || line.startsWith("//")
}

function buildSkillLines(header: string[], memoText: string | null | undefined): string[] {
    const rawLines = (memoText ?? "").split("\n").map(line => line.trim())
    const survivors = rawLines.filter(line => line !== "" && !line.startsWith(";"))
    const hasHeader = header.some(f => f !== "")

    if (!rawLines.some(isSpecialLine)) {
        if (!hasHeader && survivors.length === 0) return []
        return [[...header, survivors.join("\\n")].join(" / ")]
    }

    if (isSpecialLine(rawLines[0] ?? "")) {
        const lines: string[] = []
        if (hasHeader) lines.push(header.join(" / "))
        lines.push(...survivors)
        return lines
    }

    const [first, ...rest] = survivors
    return [[...header, first ?? ""].join(" / "), ...rest]
}

// 新モード：特殊行かどうかの判定自体を諦め、memoの改行を常に実改行として尊重する。
// 1行目だけは、それが ;/:／// で始まらない（＝地の文らしい）場合に限りヘッダー行の末尾に続ける。
function buildSkillLinesNew(header: string[], memoText: string | null | undefined): string[] {
    const rawLines = (memoText ?? "").split("\n").map(line => line.trim())
    const survivors = rawLines.filter(line => line !== "" && !line.startsWith(";"))
    const hasHeader = header.some(f => f !== "")

    if (isSpecialLine(rawLines[0] ?? "")) {
        const lines: string[] = []
        if (hasHeader) lines.push(header.join(" / "))
        lines.push(...survivors)
        return lines
    }

    if (!hasHeader && survivors.length === 0) return []
    const [first, ...rest] = survivors
    return [[...header, first ?? ""].join(" / "), ...rest]
}

// 互換モード：ver1オリジナルの getL。GM専用の注記行（;開始）を除いた残りをエスケープ改行(\n)で
// 1行に結合し、除外による継ぎ目のゴミを正規表現で後始末する。ver1は特技の全フィールド
// （name/class/.../memo）にこれを適用していたため、地の文以外の特殊構文があっても
// 折りたたんでしまう（=:や//は機能しない）。この不整合ごと含めて、ver1と完全に同じ挙動を再現する。
function getL(str: string | null | undefined): string {
    return str?.split("\n").filter(x => !x.startsWith(";")).join("\\n").replaceAll(";\\n", "\n").replaceAll("\\n\\n", "\n").trim() ?? ""
}

function buildSkillLinesCompat(rawHeader: (string | null | undefined)[], memoText: string | null | undefined): string[] {
    const headerL = rawHeader.map(getL)
    const memoL = getL(memoText)
    // ver1は結合後の文字列を " /  /  /  /  /  /  / "（8フィールド分空欄）と直接比較していた。
    // 同じ意味だが壊れにくい書き方として、全フィールドが空文字かどうかで判定する。
    if ([...headerL, memoL].every(f => f === "")) return []
    return [[...headerL, memoL].join(" / ")]
}

// 常時特技を省略するモードでは、シート作者が意図的に // で残した行だけを、
// 折りたたまず複数行のまま（実改行のまま）出力する。
function extractManualOverrideLines(text: string | null | undefined): string {
    return (text ?? "")
        .split("\n")
        .map(line => line.trim())
        .filter(line => line.startsWith("//"))
        .join("\n")
}

// 互換モード用：ver1は行のtrimをせず // 判定していたため、それをそのまま再現する。
function extractManualOverrideLinesCompat(text: string | null | undefined): string {
    return (text ?? "")
        .split("\n")
        .filter(line => line.startsWith("//"))
        .join("\n")
}

type SkillOutputKind = "skip" | "memoOnly" | "normal"

// 種別欄（type）で特技の出力形式を切り替える（互換モードでは適用しない、ver1準拠のため）。
// 「非出力」「;」→ 行ごと出力しない
// 「メモ」「-」→ 「名前 / メモ欄」のみ出力する（class/target/timing/range/cost は省略）。
//   名前が空欄ならメモ欄のみを出力する
function typeToOutputKind(type: string | null | undefined): SkillOutputKind {
    const t = (type ?? "").trim()
    if (t === "非出力" || t === ";") return "skip"
    if (t === "メモ" || t === "-") return "memoOnly"
    return "normal"
}

export type MemoPaletteMode = "new" | "convert" | "compat"

export type MarOption = Partial<{
    noPassive: boolean
    slashStatus: boolean
    memoPaletteMode: MemoPaletteMode
}>

function createCost(cost?: string): string | undefined {
    if (!cost) return undefined
    const [, val, tan] = cost.match(/(\d+)(MP|HP|FP)/i) ?? []
    if (!val || !tan) return undefined
    return `:${tan.toUpperCase()}-${val}`
}

export function createMarPalette(data: Mar.MarCharacter, { noPassive, slashStatus, memoPaletteMode = "new" }: MarOption) {
    const skills = data.skills.map(s => {
        // 種別欄による出力制御は互換モード（ver1準拠）では行わない。
        const kind = memoPaletteMode === "compat" ? "normal" : typeToOutputKind(s.type)
        if (kind === "skip") return ""

        if (noPassive && s.timing === "常時") {
            return memoPaletteMode === "compat"
                ? extractManualOverrideLinesCompat(s.memo)
                : extractManualOverrideLines(s.memo)
        }

        const costP = createCost(s?.cost)
        const memoText = s.memo?.replaceAll("{CL}", `{${s.class ?? ""}CL}`)
        const fmt = memoPaletteMode === "compat" ? getL : singleLine

        let lines: string[]
        if (memoPaletteMode === "compat") {
            lines = buildSkillLinesCompat([s.name, s.class, s.type, s.target, s.timing, s.range, s.cost], memoText)
        } else {
            const name = singleLine(s.name)
            const header = kind === "memoOnly"
                ? (name ? [name] : [])
                : [
                    name,
                    singleLine(s.class),
                    singleLine(s.type),
                    singleLine(s.target),
                    singleLine(s.timing),
                    singleLine(s.range),
                    singleLine(s.cost),
                ]
            lines = memoPaletteMode === "new" ? buildSkillLinesNew(header, memoText) : buildSkillLines(header, memoText)
        }

        if (costP) lines.push(`${costP} ${fmt(s.name)} ${fmt(s.timing)}`)
        return lines.join("\n")
    }).filter(x => x !== "").join("\n")

    const formatWeapon = (x: { strong?: string, name?: string, selected?: string, damagetype?: string, range?: string }) => {
        const str = createCost(x?.strong)
        return `${str ?? "//(代償なし) "} ${x?.name}${x?.selected ? "[E]" : ""} ${x?.damagetype ?? ""} ${x?.range ?? ""}`
    }
    const wapon = data?.outfits?.main_weapon_short?.map(formatWeapon).join("\n")
    const wapon2 = data?.outfits?.sub_weapon_short?.map(formatWeapon).join("\n")

    const classes: [string, number][] = data.classes.map(c => ([c.nametext ?? c.name, parseInt(c.level, 10)]))

    let res = ""
    if (slashStatus) res += `//体力=${data.abl.strong.dispbonus}
//反射=${data.abl.reflex.dispbonus}
//知覚=${data.abl.sense.dispbonus}
//理知=${data.abl.intellect.dispbonus}
//意志=${data.abl.will.dispbonus}
//幸運=${data.abl.bllesing.dispbonus}
//命中=${data.outfits.total.hit}
//回避=${data.outfits.total.dodge}
//心魂=${data.outfits.total.magic}
//魂魄=${data.outfits.total.countermagic}
${classes.map(([name, level]) => `//${name}CL=${level}`).join("\n")}
`
    res += `2d+{体力}[] 体力
2d+{反射}[] 反射
2d+{知覚}[] 知覚
2d+{理知}[] 理知
2d+{意志}[] 意志
2d+{幸運}[] 幸運
2d+{命中}[] 命中
2d+{回避}[] 回避
2d+{心魂}[] 心魂
2d+{魂魄}[] 魂魄
${data.base.level}D6 舞台裏回復
//---武器
${wapon}
${wapon2}
//---特技
${skills}
//---ヒーローフォース
${data.specials.map((x: { name?: string }) => x?.name + " " + heroforce[x?.name ?? ""]).join("\n")}
`
    return res
}
