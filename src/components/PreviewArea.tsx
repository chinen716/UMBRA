import { ThreePreview } from '../features/viewer'

export function PreviewArea() {
  return (
    <section className="flex flex-1 items-center justify-center bg-[#1a1a1a] p-6">
      <div className="relative aspect-[9/16] w-full max-w-[420px] overflow-hidden rounded-xl border border-white/10 bg-[#101010]">
        <ThreePreview />
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-black/55 px-2 py-1 text-[11px] tracking-wide text-[#bdbdbd]">
          STL loader: scaffold only
        </div>
      </div>
    </section>
  )
}
