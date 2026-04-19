export const OUTPUT_PRESETS = [
  { id: '1080x1920', label: '1080 x 1920', width: 1080, height: 1920 },
  { id: '1080x1350', label: '1080 x 1350', width: 1080, height: 1350 },
  { id: '1080x1080', label: '1080 x 1080', width: 1080, height: 1080 },
  { id: '1920x1080', label: '1920 x 1080', width: 1920, height: 1080 },
  { id: '1200x628', label: '1200 x 628', width: 1200, height: 628 },
] as const

export type OutputPresetId = (typeof OUTPUT_PRESETS)[number]['id']

export function getOutputPresetById(id: OutputPresetId) {
  return OUTPUT_PRESETS.find((preset) => preset.id === id) ?? OUTPUT_PRESETS[0]
}
