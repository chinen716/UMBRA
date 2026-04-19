import type { ChangeEvent } from 'react'
import { useSceneState } from '../store/sceneState'

export function RightPanel() {
  const overlayText = useSceneState((state) => state.overlayText)
  const textFontFamily = useSceneState((state) => state.textFontFamily)
  const textFontSize = useSceneState((state) => state.textFontSize)
  const textColor = useSceneState((state) => state.textColor)
  const textAlign = useSceneState((state) => state.textAlign)
  const setOverlayText = useSceneState((state) => state.setOverlayText)
  const setTextFontFamily = useSceneState((state) => state.setTextFontFamily)
  const setTextFontSize = useSceneState((state) => state.setTextFontSize)
  const setTextColor = useSceneState((state) => state.setTextColor)
  const setTextAlign = useSceneState((state) => state.setTextAlign)

  const handleSizeChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTextFontSize(Number(event.currentTarget.value))
  }

  return (
    <div className="space-y-4 p-4">
      <h2 className="text-base font-semibold">テキスト設定</h2>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="text-input">
          テキスト入力
        </label>
        <textarea
          id="text-input"
          rows={4}
          className="min-h-10 w-full resize-none rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0]"
          placeholder="テキストを入力"
          value={overlayText}
          onChange={(event) => setOverlayText(event.currentTarget.value)}
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="font-family">
          フォント
        </label>
        <select
          id="font-family"
          className="min-h-10 w-full rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0]"
          value={textFontFamily}
          onChange={(event) => setTextFontFamily(event.currentTarget.value)}
        >
          <option value="sans-serif">Sans</option>
          <option value="serif">Serif</option>
          <option value="monospace">Monospace</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="font-size">
          サイズ
        </label>
        <input
          id="font-size"
          type="range"
          min={12}
          max={120}
          value={textFontSize}
          onChange={handleSizeChange}
          className="h-10 w-full accent-[#9a9a9a]"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="font-color">
          色
        </label>
        <input
          id="font-color"
          type="color"
          value={textColor}
          onChange={(event) => setTextColor(event.currentTarget.value)}
          className="h-10 w-full rounded-md border border-white/15 bg-[#131313] p-1"
        />
      </div>

      <fieldset className="space-y-1.5">
        <legend className="text-sm text-[#cfcfcf]">配置</legend>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setTextAlign('left')}
            className={`min-h-10 rounded-md border px-2 py-2 text-sm ${
              textAlign === 'left'
                ? 'border-zinc-300 bg-zinc-200/20 text-zinc-100'
                : 'border-white/15 bg-[#131313]'
            }`}
          >
            左
          </button>
          <button
            type="button"
            onClick={() => setTextAlign('center')}
            className={`min-h-10 rounded-md border px-2 py-2 text-sm ${
              textAlign === 'center'
                ? 'border-zinc-300 bg-zinc-200/20 text-zinc-100'
                : 'border-white/15 bg-[#131313]'
            }`}
          >
            中央
          </button>
          <button
            type="button"
            onClick={() => setTextAlign('right')}
            className={`min-h-10 rounded-md border px-2 py-2 text-sm ${
              textAlign === 'right'
                ? 'border-zinc-300 bg-zinc-200/20 text-zinc-100'
                : 'border-white/15 bg-[#131313]'
            }`}
          >
            右
          </button>
        </div>
      </fieldset>
    </div>
  )
}
