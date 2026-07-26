import { PaletteConsole } from "./components/PaletteConsole"
import { ToastHost } from "./components/ToastHost"
import { UsageNotes } from "./components/UsageNotes"
import { DiceIcon } from "./components/icons"

function App() {
    return (
        <div className="page">
            <header className="site-header">
                <div className="site-header__inner">
                    <span className="wordmark">
                        <DiceIcon className="wordmark__icon" />
                        たくぱれっと
                    </span>
                </div>
            </header>

            <main className="site-main">
                <PaletteConsole />
                <UsageNotes />
            </main>

            <footer className="site-footer">
                <span>@GenKuzumochi</span>
                <a href="https://github.com/GenKuzumochi/taku-palette/releases">Release Note @GitHub</a>
            </footer>

            <ToastHost />
        </div>
    )
}

export default App
