export function LeftPanel() {
  return (
    <div className="space-y-3 p-4">
      <h2 className="text-base font-semibold">3D設定</h2>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="shading">
          シェーディング
        </label>
        <select
          id="shading"
          className="w-full rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0]"
          defaultValue="matte"
        >
          <option value="matte">Matte</option>
          <option value="glossy">Glossy</option>
          <option value="wireframe">Wireframe</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="background">
          背景
        </label>
        <select
          id="background"
          className="w-full rounded-md border border-white/15 bg-[#131313] px-3 py-2 text-sm text-[#e0e0e0]"
          defaultValue="dark"
        >
          <option value="dark">Dark</option>
          <option value="soft">Soft Gray</option>
          <option value="solid">Solid Black</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm text-[#cfcfcf]" htmlFor="rotation-speed">
          回転速度
        </label>
        <input
          id="rotation-speed"
          type="range"
          min={0}
          max={100}
          defaultValue={30}
          className="w-full accent-[#9a9a9a]"
        />
      </div>

      <fieldset className="space-y-1.5">
        <legend className="text-sm text-[#cfcfcf]">回転軸</legend>
        <div className="flex items-center gap-4 text-sm">
          <label className="inline-flex items-center gap-1.5">
            <input type="radio" name="axis" value="x" defaultChecked />
            X
          </label>
          <label className="inline-flex items-center gap-1.5">
            <input type="radio" name="axis" value="y" />
            Y
          </label>
          <label className="inline-flex items-center gap-1.5">
            <input type="radio" name="axis" value="z" />
            Z
          </label>
        </div>
      </fieldset>
    </div>
  )
}
