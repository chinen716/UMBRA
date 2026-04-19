import { useState } from 'react'
import { LeftPanel } from './LeftPanel'
import { PreviewArea } from './PreviewArea'
import { RightPanel } from './RightPanel'

export function Layout() {
  const [isLeftPanelOpen, setIsLeftPanelOpen] = useState(false)
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-[#e0e0e0]">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <main className="order-1 flex min-h-[52vh] flex-1 sm:min-h-[60vh] lg:order-2">
          <PreviewArea />
        </main>

        <aside className="order-2 w-full border-t border-white/10 bg-[#1a1a1a] lg:order-1 lg:w-[300px] lg:border-r lg:border-t-0">
          <button
            type="button"
            className="flex min-h-10 w-full items-center justify-between px-4 py-2 text-left text-sm sm:hidden"
            onClick={() => setIsLeftPanelOpen((prev) => !prev)}
            aria-expanded={isLeftPanelOpen}
            aria-controls="left-panel-content"
          >
            3D設定
            <span className="text-xs text-zinc-400">
              {isLeftPanelOpen ? '閉じる' : '開く'}
            </span>
          </button>
          <div id="left-panel-content" className={isLeftPanelOpen ? 'block' : 'hidden sm:block'}>
            <LeftPanel />
          </div>
        </aside>

        <aside className="order-3 w-full border-t border-white/10 bg-[#1a1a1a] lg:order-3 lg:w-[320px] lg:border-l lg:border-t-0">
          <button
            type="button"
            className="flex min-h-10 w-full items-center justify-between px-4 py-2 text-left text-sm sm:hidden"
            onClick={() => setIsRightPanelOpen((prev) => !prev)}
            aria-expanded={isRightPanelOpen}
            aria-controls="right-panel-content"
          >
            テキスト設定
            <span className="text-xs text-zinc-400">
              {isRightPanelOpen ? '閉じる' : '開く'}
            </span>
          </button>
          <div
            id="right-panel-content"
            className={isRightPanelOpen ? 'block' : 'hidden sm:block'}
          >
            <RightPanel />
          </div>
        </aside>
      </div>
    </div>
  )
}
