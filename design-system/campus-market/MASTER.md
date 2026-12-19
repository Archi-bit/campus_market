# Campus Market — Design System Master File (v3: Campus Ink & Signal)

> **Source Methodology:**
> - **Design System & UX Architecture:** `UI UX Pro Max` (Marketplace / Directory pattern, W3C Design Tokens, WCAG 2.2 AA, touch & IME-safe chat guidelines, chip reflow, focus-trapped modals)
> - **Visual Concept & Art Direction:** `Hallmark (Ink)` + `Design Taste (Worktop / Directory)` adapted for Bishkek student campuses (**EN + RU Cyrillic**).

---

## 1. Visual Concept Identity — «Campus Ink & Signal»

В отличие от предыдущей мягкой пастельно-книжной концепции v2 (`Piazzolla` + мягкий беж), новая концепция **Campus Ink & Signal** строится вокруг эстетики современного университетского каталога и швейцарского типографического стенда:

- **Светлая галерейная бумага** (`#FAF9F6`) + **чисто-белые рабочие поверхности** (`#FFFFFF`) с тонкими архитектурными границами (`1px solid #E2E4DF`) и опорными верхними линиями (`1.5px solid #111312`) — никаких «ватных» теней на статических карточках.
- **Глубокий графитовый чернильный (Obsidian Ink `#111312`)** для главных заголовков, активных вкладок навигации и кнопок первичного действия — максимальная чёткость и контраст (`17.7:1`).
- **Семантические сигналы вместо декоративного шума:**
  - **Campus Emerald (`#0A6B4E`)** — *Verified Student*, доступность товара, создание объявления (`+ Подать`), акцент активного кампуса и фокус-кольца (`6.51:1`).
  - **Academic Amber (`#6E4206` on `#FDF0D5`)** — *Обмен (Swap)* и рейтинговые звёзды (`7.61:1`).
  - **Slate Sky (`#16466E` on `#E6F1FA`)** — *Бесплатно (Free)* и студенческие запросы *«Ищу / Wanted»* (`8.58:1`).
  - **Signal Crimson (`#C62828`)** — счётчик непрочитанных сообщений, избранное и деструктивные действия (`5.62:1`).
- **Типографическая триада (100% нативная кириллица + латиница):**
  - **Display (`Unbounded`, 500–700):** бренд, заголовки экранов (`H1`), крупные цены (`1 200 KGS`) и ключевые метрики — живой, современный студенческий характер.
  - **UI & Body (`Onest`, 400–700):** карточки, навигация, формы, чат, описания — эталонная читаемость кириллицы и латиницы.
  - **Meta & Tabular (`IBM Plex Mono`, 400–600):** коды вузов (`AIU · BISHKEK`), счётчики категорий, теги сделок (`SELL / SWAP / FREE`), время сообщений и фильтры с `font-variant-numeric: tabular-nums`.

---

## 2. Color Tokens (WCAG 2.2 AA/AAA Verified)

| Semantic Token | Hex | Contrast Pairing | Ratio | Usage |
|---|---|---|---|---|
| `--bg-paper` | `#FAF9F6` | Ink on Paper | `17.72:1` | Основной фон страницы |
| `--bg-surface` | `#FFFFFF` | Ink on Surface | `18.65:1` | Карточки, формы, сайдбар, шапка |
| `--bg-well` | `#F2F2EE` | Ink-2 on Well | `11.8:1` | Поля ввода, сегментированные контролы, вторичные блоки |
| `--ink` | `#111312` | White on Ink | `18.65:1` | H1/H2, активные табы, основные кнопки |
| `--ink-2` | `#2C302E` | Ink-2 on Paper | `12.71:1` | Основной текст, описания |
| `--ink-muted` | `#575D59` | Muted on Paper | `6.40:1` | Вспомогательные подписи, метаданные |
| `--rule` | `#E2E4DF` | — | — | 1px архитектурные границы карточек и разделители |
| `--rule-strong` | `#C7CBC4` | — | — | Ховер-рамки и границы активных полей |
| `--signal-emerald` | `#0A6B4E` | White on Emerald | `6.51:1` | Verified Student, CTA «+ Подать», фокус |
| `--signal-emerald-soft` | `#E3F4EC` | `#074B36` text | `8.90:1` | Бейджи «Продажа / Верифицирован» |
| `--signal-amber-soft` | `#FDF0D5` | `#6E4206` text | `7.61:1` | Бейдж «Обмен» |
| `--signal-sky-soft` | `#E6F1FA` | `#16466E` text | `8.58:1` | Бейдж «Даром» и карточки «Ищу» |
| `--signal-crimson` | `#C62828` | White on Crimson | `5.62:1` | Unread badge, Saved heart, destructive actions |
| `--brand-telegram` | `#197BB5` | White on Telegram | `4.62:1` | Кнопка «Continue with Telegram» |

---

## 3. Typography & Optical Scaling System

- **Google Fonts:** `Unbounded:wght@500;600;700`, `Onest:wght@400;500;600;700`, `IBM+Plex+Mono:wght@400;500;600` (`display=swap`).
- **Desktop Optical Scale (100% zoom = 125% visual confidence):**
  - Mobile & Tablet (`< 1280px`): `html { font-size: 100%; }` (`16px` base; inputs `>= 16px` to prevent iOS auto-zoom).
  - Laptop (`1280px – 1679px`): `html { font-size: 112.5%; }` (`18px` base), `--container-max: 1460px`.
  - Wide Desktop (`>= 1680px`): `html { font-size: 118.75%; }` (`19px` base), `--container-max: 1620px`.
- **Tabular Figures:** All prices (`1 200 KGS`), counters, budgets, and chat timestamps enforce `font-variant-numeric: tabular-nums`.

---

## 4. Spacing, Radius & Elevation

- **Spacing Scale (4/8px grid):** `4 / 8 / 12 / 16 / 20 / 24 / 32 / 48 / 64px`.
- **Radii:** `--radius-sm: 8px` (inputs, tags), `--radius-md: 12px` (buttons, category tiles), `--radius-lg: 16px` (cards, panels), `--radius-pill: 999px` (pills, active nav caps).
- **Elevation Discipline (Hallmark `Ink`):** Resting cards are flat with crisp `1px solid var(--rule)` borders (`box-shadow: none`). Shadows (`0 18px 42px rgba(17,19,18,0.14)`) appear **strictly** on floating layers (modals, drawers, toasts, sticky mobile bar).

---

## 5. UX Architecture Rules (UI UX Pro Max + Design Taste)

1. **Navigation Clarity (Every Device):**
   - **Desktop / Tablet (`>= 768px`):** Persistent top bar with brand emblem, explicit navigation links (`Home · Catalog · Chats · Favorites · Profile`) using a **solid Obsidian Ink active pill**, inline search, `+ Post` Emerald CTA, and `EN | RU` switch.
   - **Mobile (`< 768px`):** Sticky bottom 5-tab bar (`Home · Catalog · + · Chats · Profile`) with `>= 44×44px` touch targets, safe-area inset padding, emerald center `+` trigger, and an **unmistakable solid Obsidian Ink active pill** (`#111312` bg + white icon/label) so active location is immediately legible at a glance.
2. **Category Matrix Parity (Home = Catalog):**
   - Home and Catalog render the **exact same full-width generous category tile matrix** with subtle paper tints, framed SVG icons, live counts in `IBM Plex Mono`, and Obsidian active state — never shrinking to tiny grey pills.
3. **Worktop Split Filtering (Catalog):**
   - Desktop: sticky left filter worktop (`296px`) with 2×2 Deal Type segmented control (prevents RU text crowding), price min/max with `inputmode="numeric"`, university select, condition, book language + removable active filter chips above the grid.
   - Mobile/Tablet: single-tap Filters button with live badge count opening a focus-trapped bottom drawer (`Escape` + backdrop close + focus return).
4. **Compact Zero-Waste Auth:**
   - Direct Gmail input (`inputmode="email"`) + live university domain recognition (`@alatoo.edu.kg` → Verified Student) + **`Confirm Gmail`** button directly below; **`Continue with Telegram`** preserved cleanly; Guest browsing link.
5. **IME-Safe Peer Chat & Trust Loop:**
   - Chat composer guards `e.isComposing || e.keyCode === 229` before sending on `Enter`, preserves `Shift+Enter`, retains explicit Send button, pins the active listing or student request at the top of the thread, and offers one-tap safe campus meetup chips.
6. **Accessibility & Motion Discipline:**
   - Zero emoji icons — 100% consistent `1.75px` stroke inline SVG icon system (`aria-hidden="true"` when paired with text, `aria-label` on icon-only controls).
   - Visible `2px solid var(--signal-emerald)` focus rings (`:focus-visible`), full keyboard navigation, `prefers-reduced-motion: reduce` support, no layout-shifting hover transforms.
