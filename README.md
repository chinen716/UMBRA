# UMBRA - Creative Generator from 3D Data

ジュエリーや3Dプリント製品の作家向けに、3DデータからSNSや各種画面サイズのクリエイティブを作成するWebアプリケーション。

## Project Overview

UMBRA is a web application that transforms 3D models into ready-to-share creatives optimized for various platforms and screen sizes.

### MVP Scope (Promo Video)

- **Input**: STL file upload
- **Output Presets**: 
  - 1080x1920 (vertical)
  - 1080x1350 (instagram)
  - 1080x1080 (square)
  - 1920x1080 (horizontal)
  - 1200x628 (header)

### Core Features

- 3D model loading and display
- Auto-rotating model with adjustable rotation speed and axis
- Shading and background presets
- Multi-line text overlay with customization
- Video export in preset dimensions

## Project Structure

```
src/
├── components/        # Reusable UI components
├── features/         # Feature modules
│   ├── viewer/      # 3D model viewer
│   ├── export/      # Video export logic
│   └── text/        # Text overlay management
├── store/           # Centralized state management
└── lib/             # Utility functions
docs/                # Documentation
```

## Design Principles

- Dark, minimal UI with preview as the hero
- Preset-first over manual adjustments
- Centralized scene state
- Modular, readable code
- Preview matches export output

## Future Project Types

- Social Still
- Technical Turntable
- Three-View Sheet
- Dimension Sheet

## Future Features (Not in MVP)

- Bounding box calculation
- Model measurement
- Dimension display
- Three-view export
- Technical documentation style rendering

---

For development guidelines, see [AGENTS.md](AGENTS.md) and [docs/tasks.md](docs/tasks.md).
