# Size, spacing and layout

## Control sizes

The table applies to every input device. Visible dimensions, layout space and hit boundaries stay the same for a given size. Controls with a `size` prop use `xs`, `sm` or `md` (the default). Menu has one fixed density, defined in [Floating-list items](#floating-list-items); Badge has its own [text-density sizes](#badge-sizes). There is no `lg`. The size sets every value in its row together. Never mix rows in one component.

| Size | Height | Padding | Icon | Icon gap | Text | Radius | Check box |
| --- | --- | --- | --- | --- | --- | --- | --- |
| xs | `control-xs` 20px | 6px | 12px | 4px | 11 / 16px | `radius-sm` 4px | 14px |
| sm | `control-sm` 24px | 8px | 14px | 4px | 13 / 18px | `radius-sm` 4px | 16px |
| md (default) | `control-md` 32px | 12px | 16px | 6px | 14 / 20px | `radius-md` 6px | 18px |

- Use `sm` for dense toolbars, table rows and filters inside panels, and `md` elsewhere when a component offers sizes, including marketing pages, onboarding and sheets. A sidebar with 28px rows puts the `mu-compact` class on itself: md controls and rows inside are `control-compact` (28px) tall, with md text, icons, padding and radius (see [A sidebar navigation row](usage.md#a-sidebar-navigation-row)). It is the only height between sizes, and it is not a `size` value. Menu always uses 28px rows; Select and Combobox lists use them at sm, because a 24px row is cramped inside a 12px-radius popup. Emphasis comes from the `primary` variant, not from a bigger control.
- Use `xs` for secondary actions beside 13px text: actions on a row or an entry, inline formatting, filters in a tight header, checkboxes in a dense list. It is the height of a Badge, so they line up. Don't use `xs` for forms, for navigation, or for the main action of a screen.
- Only Button, Toggle, ToggleGroup, Checkbox, RadioGroup and Radio, Switch, Spinner and Skeleton take `xs`. Text entry, tabs and tables are too cramped at 20px, so their `size` is `sm | md`, and an `xs` inherited from a parent renders them at `sm`. Menu has no `size` prop and does not inherit a size.
- The icon side of a control has 2px less padding, so text and icon look centered. Floating-list items follow the separate contract below. Button and Toggle with `shape="pill"` instead keep equal size-row padding at both ends and use `radius-full`; an icon-only control is a circle. Heights, icon sizes and touch targets stay the same.
- Input capabilities never override a size row. Do not add touch-only minimum dimensions, margins, padding, text sizes or transparent hit-area extensions. A control uses its own boundary for hit testing; native labels keep their normal activation behavior. Responsive composition may follow available width, but touch input alone never changes geometry.

### Badge sizes

Badge is a passive label, so its `size` follows text density rather than the control rows above. It takes `xs | sm`, defaults to `sm`, and does not inherit a surrounding control's size. Both sizes stay 20px tall so labels and xs actions align; the smaller text and inline padding make xs less prominent without changing that alignment.

| Size | Height | Text | Inline inset | Icon | Icon gap | Radius |
| --- | --- | --- | --- | --- | --- | --- |
| xs | 20px | `caption-xs` 11 / 16px, 400 | 6px | 12px | 4px | `radius-full` |
| sm (default) | 20px | `caption` 13 / 18px, 400 | 8px | 12px | 4px | `radius-full` |

Inline inset is measured from the outside edge, including the 1px border. Both sizes read the xs control row for their geometry; sm adds half of `space-1` to each end. Prefer sm for user tags and longer or important status names, and xs for brief supporting labels such as New and counts. These are usage recommendations: either size supports every tone and user-chosen colors. Choose by the label's role and readability in context, not its tone. These are Badge-specific sizes, not new control rows. See [Badge](components/badge.md) and [Badge composition](usage.md#badges-beside-text-and-actions).

### Floating-list items

Menu, Select and Combobox list items, including inline Combobox lists and rows drawn with `menuClasses().item`, share the content-edge contract below. They do not inherit a button's horizontal padding.

Menu has one fixed density: 28px single-line rows (`control-compact`), 13 / 18px text at weight 400 (`caption`), 14px icons (`icon-sm`) and 4px row corners (`radius-sm`). Root menus, submenus and app-built rows styled with `menuClasses().item` use this density regardless of trigger size, surrounding size context or `mu-compact`. Neither `Menu.Root` nor `menuClasses()` takes a size option. The same action list stays predictable wherever it opens; callers do not choose its density. Rows with descriptions grow to fit their content without creating another size.

Select and Combobox keep `sm | md`: their list rows use 28px at sm and 32px at md, with the matching text, icons and radius. This Menu rule does not change their sizes. In the table, Menu always uses the sm column.

| Measurement | sm | md |
| --- | --- | --- |
| Row height | 28px | 32px |
| Row padding, both inline edges | 8px | 8px |
| Leading icon to label | 8px | 8px |
| Standalone trailing Menu icon box to row end | 6px | 6px |
| Group-label inline padding | 8px | 8px |

- Leading icons keep the same 8px inset as text-only items; do not apply the control's 2px icon-side reduction. This keeps the row's content edge independent of its children.
- A standalone trailing icon in a Menu row uses the control's shared 2px optical correction toward the inline end. This applies to built-in submenu arrows and app-supplied trailing icons alike. Icons keep their size-row square; do not add offsets for individual glyphs. Wrapped selection checks keep the ordinary 8px end inset.
- Menu and Select popups, Combobox lists and list Popovers keep 6px outer padding, including the surface border. A list Popover's title and description use the same 8px inline padding as its rows.
- A group separator is a 1px `line` with `space-1` (4px) above and below. Between two rows, their highlight boxes are 9px apart. The line extends to the inner edge of the surface border on both sides. This applies to `Menu.Separator`, `Select.Separator`, `Combobox.Separator` and `menuClasses().separator`, including in a list Popover. Where a separator meets a group heading or a list Popover header, the separator supplies the full 4px gap to the adjacent text line box. Omit the heading or header padding on that side.
- Menu's fine edge changes with display density; padding compensates so that its outer inset stays 6px. Cascading Menu surfaces overlap by `inset` (2px) while the first row stays aligned with its trigger; see [Menu layers](depth.md#menu-layers). This overlap is an optical surface relationship, not a layout gap or another control size.
- Row heights and padding are the same for mouse and touch input. Combobox grid cells keep their square-cell layout instead of list-item padding.
- Triggers, text fields, boxed List rows and panel Popovers keep their own spacing contracts. Apps reuse the list classes instead of adding another layer of horizontal padding.

### Measured insets

Documented padding measures from a part's outer border edge to its content box, including that part's border. A bordered container and an unbordered container with the same inset therefore align. Subtract each perimeter border from the CSS padding on that side; do not subtract it twice when the padded content is a child. Borderless and full-screen variants restore the full inset. Safe-area space is additional where the component documents it.

| Measurement | Reference edges |
| --- | --- |
| Control padding | Control's outer edge to text or the SVG square; reserve the control's own focus border |
| Surface padding | Surface's outer edge to its first/last content box, even when a child supplies the padding |
| Collection outer inset | Popup's outer edge to the row's highlight box |
| Row padding | Row's highlight edge to its leading/trailing content box |
| Content gap | Adjacent content boxes; no container border is added |

A boxed row collection's perimeter counts once in its outer rows/columns. Internal cell padding is measured from the cell edge; dividers separate rows and do not add horizontal indentation. At the same size, boxed records and tables share their outer content edge. Measure SVG squares, not the painted glyph inside a viewBox. Only the shared optical corrections above may move those squares.

### Reading direction

Start and end follow the component's reading direction. Inline start is left in LTR and right in RTL. Place the part, reserve its space and measure its travel from the same edge. This keeps the [Switch](components/switch.md) thumb inside its track, the [Dialog](components/dialog.md) close button clear of its title and the [Drawer](components/drawer.md) attached to its opening edge.

### Row anatomy

Rows in one sibling set share content columns: leading icon, label (and optional description), then trailing information or state. This applies to action and option lists, including app-owned lists built from the class functions.

- If any sibling has a leading icon, reserve the same icon square and gap in siblings without one. A wholly text-only set reserves neither. A named group starts its own set; a nested popup never changes its parent's columns. Grid pickers are cells, not list rows.
- Menu, Select and Combobox items put their `icon` element in a fixed leading square, whether it renders an SVG, an emoji or an identity mark. Its contents fit within the size row's icon box. Keep decorative content out of the label. App-owned rows wrap leading content with `menuClasses().icon` and `aria-hidden`; a direct leading SVG remains supported.
- The label and its description start on the same line. Multi-line rows grow; the icon and state marker align with the label's first line. Do not vertically center them against the combined text block.
- Labels take the remaining width and may shrink. Shortcuts, values and state markers do not shrink into the label. Choice rows reserve their check slot even when unchecked; ordinary action rows do not reserve a check they never show.
- Group headings align to the row's content edge before the icon column. A separator divides sibling sets without introducing another text inset; it bleeds to the surface's inner border edge, never across the perimeter border or into horizontal overflow.
- Missing content, selection, hover and disabled states do not change columns, padding or text weight. Text fitting follows [Content fitting](typography.md#content-fitting).

## Spacing

Layout spacing comes from one ladder of nine steps, and each step has a job. Two rules decide every gap:

- Closer means more related. A title is nearer to its own text than to the block before it.
- Within a bounded panel, the content inset is at least the ordinary gap between peer blocks. Page gutters, separation between page regions, and content-to-footer spacing have different jobs; use their documented steps instead of comparing them to a panel's stack gap.

| Token | Value | Job | Where |
| --- | --- | --- | --- |
| `space-1` | 4px | Parts of one thing | Label to control, legend to first option, title to description, control to hint; the gap between sm controls |
| `space-2` | 8px | Controls side by side; a title to its list | Buttons in a row, tags, a section title to its List, stacked options in a Fieldset or RadioGroup, the lines of an entry |
| `space-3` | 12px | Rows in a set; blocks on a small surface | Related fields in one form section, blocks in a Popover or Toast |
| `space-4` | 16px | Blocks in a container | Form groups, two blocks of one section; padding of popovers; page padding on phones |
| `space-5` | 20px | Padding of big surfaces | Padding of dialogs and drawers. Between other things use 16 or 24 |
| `space-6` | 24px | Groups | Sections and entries on a page, content to its footer; page padding on desktop |
| `space-8` | 32px | Regions of a page | A page header band to the content, one column to the next; above and below an empty state |
| `space-12` | 48px | Website sections | The rhythm between sections of a marketing page |
| `space-16` | 64px | Website hero and footer | The padding of a hero or a footer |

- `inset` (2px) is not a layout step. It is the gap between a well and the key inside it, and between items inside one cluster (a toolbar). Inside a well the gap is 0.
- Inside a control the size row sets the spacing (see [Control sizes](#control-sizes)): 6px between an md icon and its text, 6px of padding at xs, and 2px less padding on a control's icon side. Floating lists use the separate item contract above and a 6px outer inset. These are optical values of the control, not layout steps. Don't use 6px or 10px between things.
- `space-8`, `space-12` and `space-16` are for page and viewport layout, never ordinary padding or gaps inside controls and panels. Overlay viewports may reserve this space around a panel.

Dialog and Drawer panels use a 20px inset and a 16px gap between blocks. Panel Popovers use a 16px inset and a 12px gap. Within those panels, related fields and options follow the same spacing as they do in a page form.

| Surface | Padding | Between blocks | Title to description | Content to footer |
| --- | --- | --- | --- | --- |
| Dialog, Drawer | 20px | 16px | 4px | 24px |
| Popover | 16px | 12px | 4px | |
| Toast | 12px, 16px at the start | 12px | 0: one block of text | |
| Form section | | 12px between related fields, 16px between groups | | |
| Fieldset or RadioGroup | | 8px between stacked options | 4px from the legend to the first option | |
| Field | | 4px between label, control and hint | | |

A field's hint or visible error belongs inside that field. Measure the 12px gap to the next related field from the bottom of the last visible part. For horizontal radio groups, allow 16px between choices on the same line and 8px between wrapped lines.

Boxed List rows use an 8px block inset at sm and md. Keep 12px inline at sm and 16px at md so labels align with the outer columns of a bordered Table. A description, a wrapped label or a taller control grows the row by its own height.

The playground's component sections exercise size rows, insets and prop combinations. Focused option-row fixtures cover missing icons, long content and disabled saved choices across actions, choices and filtering. Browser assertions check measured edges and cross-component alignment; Linux screenshots check each component and open overlay. See [Component verification](testing.md).

### Spacing in an app

An app's own layout uses the same steps for the same jobs.

- In CSS, read the token: `gap: var(--mu-space-4)`.
- In Tailwind CSS, the class number is the token number, so `gap-4` is `space-4` (16px). The ladder is `1`, `2`, `3`, `4`, `5`, `6`, `8`, `12` and `16`. `0` and `px` are fine, and `gap-0.5` (2px) is `inset`, for the items of one cluster only.
- `p-1.5`, `p-2.5`, `p-7`, `p-10` and lengths such as `gap-[6px]` are not steps.
- Pick a step by its job, not by the nearest number. 6px between two buttons becomes `gap-2`, because they are controls side by side. 6px between a label and its field becomes `gap-1`, because they are parts of one thing.

The package exports the ladder, and a check for an app's tests:

- `spacingSteps` is the ladder in px: `[4, 8, 12, 16, 20, 24, 32, 48, 64]`.
- `offLadderSpacing(source)` returns the Tailwind CSS padding, margin and gap classes in a text whose value is not a step, as written: `["gap-1.5", "px-[10px]"]`. It reads the `p`, `m`, `gap` and `space` classes that have a number or a px or rem length, with or without a variant or a minus sign. It does not check widths, heights or positions, and it skips a value it cannot measure (`auto`, a variable, a `calc()`).

Run it over the app's source files:

```ts
import { offLadderSpacing } from "@usememos/ui";

const sources = import.meta.glob<string>("/src/**/*.{ts,tsx,css}", { query: "?raw", import: "default", eager: true });

it("uses only ladder steps for padding, margin and gap", () => {
  const off = Object.entries(sources).flatMap(([file, text]) => offLadderSpacing(text).map((name) => `${file}: ${name}`));
  expect(off).toEqual([]);
});
```

- Vitest reads a stylesheet with `?raw` only when `test.css` is `true` in its config. Without it every `.css` file comes back empty, so its `@apply` classes are skipped without an error.
- An app that is still moving to the ladder compares the count with a number, and lowers the number as it goes: `expect(off.length).toBeLessThanOrEqual(40)`.
- A real exception, such as padding that makes room for a side panel of a fixed width, is filtered out by name in the app's test, with a comment that says why.

## Radius

Concentric corners subtract the actual distance between their outer edges. A key inside a well uses outer radius − `inset`; content clipped just inside a border subtracts that border. Floating lists use their 6px outer inset (`radius-xl` − `radius-md`), so an md row's highlight is concentric with the popup's corner. Sm keeps its documented 4px size-row radius rather than inventing another radius for that context.

| Token | Value | Usage |
| --- | --- | --- |
| `radius-xs` | 2px | Keys inside sm wells (`radius-sm` minus the 2px inset); inline code |
| `radius-sm` | 4px | sm controls |
| `radius-md` | 6px | md controls, the default |
| `radius-lg` | 8px | Boxed record and table surfaces |
| `radius-xl` | 12px | Menus, select lists, popovers and toasts |
| `radius-2xl` | 16px | Dialogs and sheets |
| `radius-full` | 9999px | Avatars, radios, switches and their knobs, badges, and opt-in pill controls |

Ordinary controls use their size-row radius; inputs never use a pill. Badges always use `radius-full`. The explicit exception is Button/Toggle `shape="pill"` for compact reactions and similar content choices: their text controls are pills and their icon-only controls are circles. The shape changes corners and the documented optical padding, never size, text role or interaction treatment. Do not turn ordinary form actions or fields into pills with CSS.

## Sizes

| Token | Value | Usage |
| --- | --- | --- |
| `control-xs` | 20px | xs control height; Badge |
| `control-sm` | 24px | sm control height |
| `control-md` | 32px | Default control height |
| `control-compact` | 28px | Fixed Menu row height; md height inside `mu-compact`, for an app's sidebar; sm row height in select lists and combobox lists |
| `inset` | 2px | Well-to-key inset at every size |
| `focus-edge-width` | 1px | Normal focus edge width; 2px in forced-colors mode |
| `menu-edge-width` | 1px | Menu surface edge; 0.5px at 2dppx and above, 1px in forced colors |
| `icon-xs` | 12px | Icons in xs controls and badges |
| `icon-sm` | 14px | Icons in sm controls |
| `icon-md` | 16px | Icons in md controls and rows |
| `icon-stroke` | 1.25px | Stroke of every icon, in screen pixels, at every size. Only the checkbox check differs (2px) |

## Layout

| Token | Value | Usage |
| --- | --- | --- |
| `content-width` | 720px | Maximum width of a reading column: a timeline, a settings form, an article |
| `sidebar-width` | 240px | Width of a fixed navigation sidebar from `breakpoint-md` up |
| `menu-width` | 160px | Minimum width of a menu, select list or combobox list. Above it, the longest row sets the width |
| `menu-max-width` | 280px | Maximum width of a menu or select list: labels truncate and descriptions wrap here |
| `list-height` | 240px | Maximum height of a combobox list before it scrolls |
| `popover-width` | 280px | Default width of a popover |
| `tooltip-width` | 240px | Maximum width of a tooltip |
| `toast-width` | 360px | Width of a toast from `breakpoint-sm` up |
| `dialog-width` | 440px | Default width of a dialog |
| `drawer-width` | 320px | Default width of a drawer from the start or end edge |

- `content-width` and `sidebar-width` are suggested values for an app's page layout. No component uses them. An app that needs another width uses its own value instead of overriding the token.
- The other widths are component defaults. To change one instance, pass `className` or `style` to it.

## Breakpoints

Two breakpoints. They are values, not tokens: CSS custom properties can't be used in media queries, so there is no `--mu-breakpoint-*` variable and nothing to override. Write the value in the query and name the breakpoint in a comment.

| Breakpoint | Value | Usage |
| --- | --- | --- |
| breakpoint-sm | 640px | Below this: one column, dialogs and menus become sheets, toasts span the top |
| breakpoint-md | 1024px | From this: the sidebar is fixed and the content column is centered |

```css
/* Below breakpoint-sm */
@media (max-width: 639.98px) { … }
```

## Layers

| Token | Value | Usage |
| --- | --- | --- |
| `layer-popup` | 50 | Menus, select lists, popovers, tooltips. Equal to `layer-overlay` on purpose: the one opened last is on top, so a menu opened inside a dialog shows above it |
| `layer-overlay` | 50 | Dialogs, sheets and their backdrops |
| `layer-toast` | 60 | Toasts, above other overlays |

The [Toast](components/toast.md) close tooltip uses `layer-toast + 1` so the stack cannot cover its label. Other tooltips stay on `layer-popup`.

Use these tokens for every `z-index`. Don't invent new layers in product code.
