export function UsageNotes() {
    return (
        <details className="usage-notes">
            <summary className="usage-notes__summary">特技備考欄の書き方（マージナルヒーローズ）</summary>
            <div className="usage-notes__body">
                備考欄で;から始まる行は特殊な記法と解釈されます。
                <dl className="usage-notes__list">
                    <dt><code>;3/5 ラベル</code></dt>
                    <dd>現在値/最大値のカウンターを駒のステータス欄に追加します。ラベルを省略すると特技名になります。</dd>

                    <dt><code>;シーン3 ラベル</code> / <code>;ラウンド3</code> / <code>;R3</code> / <code>;シナリオ3</code></dt>
                    <dd><code>;3/3 ラベル</code>と同じ（ラベルは省略可、省略時は特技名）。回数カウント用の場合に使うと意図がわかりやすいです。</dd>

                    <dt><code>;</code>で始まるその他の行</dt>
                    <dd>コメントとして扱われ、チャットパレットの本文には出力されません。</dd>

                    <dt><code>{"{CL}"}</code></dt>
                    <dd>その特技のクラスの「クラス名+CL」に置き換え。（例：<code>1d+{"{CL}"}*2</code>→<code>{"1d+{ベルトアーマーCL}*2"}</code>）</dd>

                    <dt>種別欄が「非出力」または「;」</dt>
                    <dd>その特技はチャットパレットに一切出力されません。</dd>

                    <dt>種別欄が「メモ」または「-」</dt>
                    <dd>「名前 / メモ欄」のみを出力します（クラス・タイミングなど他の欄は省略）。名前が空欄ならメモ欄のみを出力します。</dd>
                </dl>
                <p className="usage-notes__note">
                    上の「特技メモ欄出力モード」で選んだモードにより、<code>:</code> や <code>//</code> を含む行の扱いが変わります。迷ったら「新モード」を選んでください。
                </p>
            </div>
        </details>
    )
}
