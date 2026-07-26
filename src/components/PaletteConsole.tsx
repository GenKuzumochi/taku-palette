import { useMemo, useRef, useState } from "react"
import { detectSource, loadCharacter, SOURCE_LABELS, type SourceKind } from "../lib/loader"
import type { HeroForceOrigin, HeroForceReport, MemoPaletteMode } from "../lib/mar"
import { toastStore } from "../lib/toast"
import { CopyIcon, DiceIcon, ImportIcon, TokenIcon } from "./icons"

type OutputMode = "commands" | "koma"
type Status = OutputMode | null

const ORIGIN_PREFIX: Record<Exclude<HeroForceOrigin, "scenario">, string> = {
    body: "ボディークラス：",
    soul: "ソウルクラス：",
}

const MEMO_MODE_OPTIONS: { value: MemoPaletteMode, label: string, hint: string }[] = [
    { value: "new", label: "新モード", hint: "改行を尊重（推奨）" },
    { value: "convert", label: "改行変換モード", hint: "特殊な行が含まれるもの以外、\\nにまとめる" },
    { value: "compat", label: "互換モード", hint: "旧バージョンと同じ処理" },
]

export function PaletteConsole() {
    const [url, setUrl] = useState("")
    const [noPassive, setNoPassive] = useState(true)
    const [memoPaletteMode, setMemoPaletteMode] = useState<MemoPaletteMode>("new")
    const [output, setOutput] = useState("")
    const [outputMode, setOutputMode] = useState<OutputMode | null>(null)
    const [status, setStatus] = useState<Status>(null)
    const [error, setError] = useState<string | null>(null)
    // マージナルヒーローズの駒作成時のみセットされる。null = 対象外（ダブルクロス、または未生成）。
    const [heroForces, setHeroForces] = useState<HeroForceReport | null>(null)
    const [rollKey, setRollKey] = useState(0)
    const textareaRef = useRef<HTMLTextAreaElement>(null)

    const source: SourceKind = useMemo(() => detectSource(url.trim()), [url])
    const canSubmit = url.trim().length > 0 && status === null

    const run = async (mode: OutputMode) => {
        setError(null)
        setHeroForces(null)
        setStatus(mode)
        setRollKey(k => k + 1)
        try {
            const result = await loadCharacter(url.trim(), { noPassive, slashStatus: mode === "commands", memoPaletteMode })
            const text = mode === "commands" ? result.commands : result.koma
            setOutput(text || "")
            setOutputMode(mode)
            if (mode === "koma") setHeroForces(result.heroForces ?? null)
            requestAnimationFrame(() => textareaRef.current?.focus())
        } catch (e) {
            setError(e instanceof Error ? e.message : String(e))
        } finally {
            setStatus(null)
        }
    }

    const handleCopy = async () => {
        if (!output) return
        try {
            await navigator.clipboard.writeText(output)
            toastStore.show("クリップボードにコピーしました", "success")
        } catch {
            toastStore.show("コピーに失敗しました。テキストを選択して手動でコピーしてください", "error")
        }
    }

    return (
        <div className="console">
            <section className="console-card">
                <header className="console-card__head">
                    <h2 className="console-card__title">URLからチャパレを生成</h2>
                    <ul className="source-list">
                        <li className="source-pill">キャラクターシート倉庫（マージナルヒーローズ）</li>
                        <li className="source-pill">ゆとシート（ダブルクロス エフェクト一覧のみ）</li>
                    </ul>
                </header>

                <div className="prompt-row">
                    <span className="prompt-glyph" aria-hidden="true">❯</span>
                    <input
                        className="prompt-input"
                        type="url"
                        inputMode="url"
                        placeholder="https://character-sheets.appspot.com/mar/... または https://yutorize.work/ytsheet/dx3rd/..."
                        value={url}
                        onChange={e => setUrl(e.target.value)}
                        aria-label="キャラクターシートURL"
                    />
                    {source && <span className="detected-badge">{SOURCE_LABELS[source]}</span>}
                </div>

                <div className="settings-row">
                    <label className="switch-row">
                        <span className={`switch ${noPassive ? "is-on" : ""}`}>
                            <input
                                type="checkbox"
                                checked={noPassive}
                                onChange={e => setNoPassive(e.target.checked)}
                            />
                            <span className="switch__thumb" aria-hidden="true" />
                        </span>
                        <span className="switch-row__text">
                            常時特技を出力しない
                            <span className="switch-row__hint">（<code>//</code>行は出力されます）</span>
                        </span>
                    </label>

                    <fieldset className="radio-group">
                        <legend className="radio-group__label">特技メモ欄出力モード(マージナルヒーローズ)</legend>
                        <div className="radio-group__options">
                            {MEMO_MODE_OPTIONS.map(opt => (
                                <label key={opt.value} className="radio-option">
                                    <input
                                        type="radio"
                                        name="memoPaletteMode"
                                        checked={memoPaletteMode === opt.value}
                                        onChange={() => setMemoPaletteMode(opt.value)}
                                    />
                                    <span className="radio-option__text">
                                        {opt.label}
                                        <span className="radio-option__hint">{opt.hint}</span>
                                    </span>
                                </label>
                            ))}
                        </div>
                    </fieldset>
                </div>

                <div className="action-row">
                    <button
                        type="button"
                        className="btn btn--primary"
                        disabled={!canSubmit}
                        onClick={() => run("commands")}
                    >
                        <DiceIcon key={`dice-${rollKey}`} className={status === "commands" ? "icon icon--rolling" : "icon"} />
                        チャットパレットを生成
                    </button>
                    <button
                        type="button"
                        className="btn btn--secondary"
                        disabled={!canSubmit}
                        onClick={() => run("koma")}
                    >
                        <TokenIcon className="icon" />
                        駒データを生成
                    </button>
                </div>

                {error && (
                    <p className="error-banner" role="alert">
                        <strong>ファンブル：</strong>{error}
                    </p>
                )}

                {heroForces !== null && (
                    <div className="hero-force-report">
                        <ul className="hero-force-report__list">
                            {heroForces.entries.map(e => (
                                <li key={e.label}>
                                    <span className="hero-force-report__slot">{e.label}</span>
                                    {e.name && e.origin ? (
                                        <>
                                            <strong className="hero-force-report__name">{e.name}</strong>
                                            {e.origin !== "scenario" && (
                                                <span className={`origin-tag origin-tag--${e.origin}`}>
                                                    {ORIGIN_PREFIX[e.origin]}{e.sourceClasses.join("/")}
                                                </span>
                                            )}
                                        </>
                                    ) : (
                                        <span className="hero-force-report__empty">未設定</span>
                                    )}
                                </li>
                            ))}
                        </ul>

                        {heroForces.issues.length === 0 ? (
                            <></>
                        ) : (
                            <div className="warning-banner" role="alert">
                                <p className="warning-banner__title">
                                    要確認
                                    <span className="warning-banner__caveat">（特技や手入力は考慮外のため、正常な場合は無視してください）</span>
                                </p>
                                <ul>
                                    {heroForces.issues.map(w => <li key={w}>{w}</li>)}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </section>

            <section className={`terminal ${outputMode ? "" : "terminal--empty"}`}>
                <div className="terminal__bar">
                    <span className="terminal__label">
                        <ImportIcon className="icon" />
                        出力
                    </span>
                    <button type="button" className="btn btn--primary btn--copy" onClick={handleCopy} disabled={!output}>
                        <CopyIcon className="icon" />
                        コピー
                    </button>
                </div>
                <textarea
                    ref={textareaRef}
                    className="terminal__textarea"
                    value={output}
                    onChange={e => setOutput(e.target.value)}
                    placeholder="ここに生成結果が表示されます。生成後もそのまま編集できます。"
                    spellCheck={false}
                />
            </section>
        </div>
    )
}
