export function RightPanel() {
  return (
    <div className="space-y-3 p-4">
      <h2 className="text-base font-semibold">テキスト設定</h2>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="text-input">
          テキスト入力
        </label>
        <textarea
          id="text-input"
          rows={4}
          className="w-full resize-none rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0]"
          placeholder="テキストを入力"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="font-family">
          フォント
        </label>
        <select
          id="font-family"
          className="w-full rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0]"
          defaultValue="sans"
        >
          <option value="sans">Sans</option>
          <option value="serif">Serif</option>
          <option value="mono">Mono</option>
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
          defaultValue={32}
          className="w-full accent-[#9a9a9a]"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="font-color">
          色
        </label>
        <input
          id="font-color"
          type="color"
          defaultValue="#e0e0e0"
          className="h-10 w-full rounded-md border border-white/15 bg-[#131313] p-1"
        />
      </div>

      <fieldset className="space-y-1.5">
        <legend className="text-sm text-[#cfcfcf]">配置</legend>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            className="rounded-md border border-white/15 bg-[#131313] px-2 py-2 text-sm"
          >
            左
          </button>
          <button
            type="button"
            className="rounded-md border border-white/15 bg-[#131313] px-2 py-2 text-sm"
          >
            中央
          </button>
          <button
            type="button"
            className="rounded-md border border-white/15 bg-[#131313] px-2 py-2 text-sm"
          >
            右
          </button>
        </div>
      </fieldset>
    </div>
  )
}
