import { LeftPanel } from './LeftPanel'
import { PreviewArea } from './PreviewArea'
import { RightPanel } from './RightPanel'

export function Layout() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-[#e0e0e0]">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="w-full border-b border-white/10 bg-[#1a1a1a] lg:w-[300px] lg:border-b-0 lg:border-r">
          <LeftPanel />
        </aside>

        <main className="flex min-h-[50vh] flex-1">
          <PreviewArea />
        </main>

        <aside className="w-full border-t border-white/10 bg-[#1a1a1a] lg:w-[320px] lg:border-l lg:border-t-0">
          <RightPanel />
        </aside>
      </div>
    </div>
  )
}
