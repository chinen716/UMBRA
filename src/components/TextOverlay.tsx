import { useSceneState } from '../store/sceneState'

export function TextOverlay() {
  const overlayText = useSceneState((state) => state.overlayText)
  const textFontFamily = useSceneState((state) => state.textFontFamily)
  const textFontSize = useSceneState((state) => state.textFontSize)
  const textColor = useSceneState((state) => state.textColor)
  const textAlign = useSceneState((state) => state.textAlign)

  if (!overlayText.trim()) {
    return null
  }

  const alignClass =
    textAlign === 'left'
      ? 'mr-auto text-left'
      : textAlign === 'right'
        ? 'ml-auto text-right'
        : 'mx-auto text-center'

  return (
    <div className="pointer-events-none absolute inset-0 z-10 p-4 sm:p-6">
      <p
        className={`w-full max-w-[88%] whitespace-pre-wrap break-words leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] ${alignClass}`}
        style={{
          fontFamily: textFontFamily,
          fontSize: `${textFontSize}px`,
          color: textColor,
        }}
      >
        {overlayText}
      </p>
    </div>
  )
}
