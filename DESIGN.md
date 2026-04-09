# Design Brief: Women's Day Romantic Greeting

## Purpose
Romantic personalized greeting for Women's Day. Emotionally resonant, tender aesthetic with floating petals and animated hearts.

## Tone
Romantic, elegant, tender, premium. Emotional depth through delicate motion and sophisticated typography.

## Color Palette
| Token | OKLCH | Hex Approx | Usage |
|-------|-------|-----------|-------|
| Garnet | 0.42 0.16 10 | #6B2C3E | Primary accent, emphasis |
| Rose | 0.72 0.14 20 | #D97CAF | Secondary accent, highlights |
| Blush | 0.93 0.04 15 | #F5E8E8 | Subtle backgrounds, hover states |
| Ivory | 0.98 0.01 60 | #FFFAF5 | Main background |
| Wine | 0.35 0.15 10 | #3A1A2E | Deep shadows, text |

## Typography
| Layer | Font | Weight | Scale | Usage |
|-------|------|--------|-------|-------|
| Display | Fraunces | 600–700 | 2.5rem–3.5rem | Hero heading, key messaging |
| Body | Crimson Pro | 400–600 | 1rem–1.25rem | Paragraph text, cards, message |
| Mono | Geist Mono | 400 | 0.875rem | Code blocks (if any) |

## Structural Zones
| Zone | Background | Treatment | Role |
|------|------------|-----------|------|
| Hero | Ivory | Gradient gradient overlay (rose→garnet), centered layout | Main messaging, floating animations |
| Card Stack | Blush/Ivory | Subtle shadow, 12px border-radius | Message cards, message content |
| Footer | Ivory | Minimal border-top, no background | Sign-off, attribution |

## Motion & Animation
- **Floating petals**: 8s linear downward animation, rotation, fade-out
- **Animated hearts**: 10s ease-out upward trajectory, scale down, fade
- **Sparkle dots**: 2s infinite pulse with scale
- **Text shimmer**: Rose→garnet gradient flowing left-to-right
- **Sway**: Gentle 4s rotation + horizontal drift on hero image
- **Stagger**: 28 elements at varying delay offsets for orchestrated entrance

## Signature Detail
Floating flower petals (rose, petal shapes) and animated hearts with seamless loop. Shimmer gradient on "To My Beautiful Girl" heading creates premium, ethereal quality. Dense motion (28 floating elements) creates immersive, envelope-like atmosphere.

## Constraints
- OKLCH-only colors (no hex, no rgb)
- Gentle, non-jarring animations (cubic-bezier curves, ease functions)
- Mobile-first responsive layout
- Maximum shadow depth: subtle, never harsh
- Accessible text contrast (AA+ verified)
