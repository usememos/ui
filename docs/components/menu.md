# Menu

Lists actions for one thing, opened from a trigger.

## Example

```tsx
import { Button, Menu } from "@usememos/ui";
import { Ellipsis, FolderInput, Pin, Trash2 } from "lucide-react";

<Menu.Root>
  <Menu.Trigger render={<Button variant="ghost" icon={<Ellipsis />} aria-label="More actions" />} />
  <Menu.Popup align="end">
    <Menu.Item icon={<Pin />} shortcut="P" onClick={pin}>Pin</Menu.Item>
    <Menu.SubmenuRoot>
      <Menu.SubmenuTrigger icon={<FolderInput />}>Move to</Menu.SubmenuTrigger>
      <Menu.Popup>
        <Menu.Item onClick={() => move("inbox")}>Inbox</Menu.Item>
      </Menu.Popup>
    </Menu.SubmenuRoot>
    <Menu.Separator />
    <Menu.Item icon={<Trash2 />} danger onClick={confirmDelete}>Delete</Menu.Item>
  </Menu.Popup>
</Menu.Root>
```

## Parts

| Part | Base UI part | Renders |
| --- | --- | --- |
| `Menu.Root` | `Menu.Root` | Nothing. Groups a trigger and its popup; no size option |
| `Menu.Trigger` | `Menu.Trigger` | The control that opens it, usually a Button through `render` |
| `Menu.Popup` | `Menu.Portal`, `Positioner`, `Popup` | The list, a `<div role="menu">` portaled to the body. Also a submenu's list |
| `Menu.Item` | `Menu.Item` | One action. Takes `icon`, `shortcut`, `description`, `danger` |
| `Menu.CheckboxItem` | `Menu.CheckboxItem` with its indicator | An option that turns on or off, with a check at the end |
| `Menu.RadioGroup` | `Menu.RadioGroup` | Groups RadioItems; holds the value |
| `Menu.RadioItem` | `Menu.RadioItem` with its indicator | One choice, with a check at the end when chosen |
| `Menu.Group` | `Menu.Group` | A labeled set of items |
| `Menu.GroupLabel` | `Menu.GroupLabel` | The name of a Group or RadioGroup |
| `Menu.Separator` | `Menu.Separator` | A line between groups |
| `Menu.SubmenuRoot` | `Menu.SubmenuRoot` | Nothing. Holds a SubmenuTrigger and a Popup |
| `Menu.SubmenuTrigger` | `Menu.SubmenuTrigger` | The row that opens a submenu, with a chevron at the end. Takes `icon` |

## Props

```ts
interface Menu.RootProps extends BaseMenu.Root.Props {}
interface Menu.PopupProps extends BaseMenu.Popup.Props {
  side?: Side; align?: Align; // Positioner props; default side "bottom"
  container?: HTMLElement | ShadowRoot | React.RefObject<HTMLElement | ShadowRoot | null> | null; // portal target
}
interface Menu.ItemProps extends BaseMenu.Item.Props {
  icon?: IconElement;
  shortcut?: React.ReactNode; // at the end of the row, "⌘ D"
  description?: React.ReactNode; // a line of text-secondary text under the label; the row grows to two lines
  danger?: boolean;           // destructive: red text
}
// CheckboxItem and RadioItem take icon, shortcut and description too. SubmenuTrigger takes icon.

function menuClasses(): {
  popup: string; item: string; dangerItem: string; icon: string; label: string; text: string; description: string;
  shortcut: string; separator: string; groupLabel: string;
};
```

Base UI's props pass through: `open`, `defaultOpen`, `onOpenChange`, `modal` on the root; `onClick`, `closeOnClick`, `disabled`, `label` on items; `checked`, `defaultChecked`, `onCheckedChange` on CheckboxItem; `value`, `defaultValue`, `onValueChange` on RadioGroup; `value` on RadioItem.

## Rules

- Use one fixed density for root menus and submenus, independent of the trigger and surrounding controls. Do not pass `size` to `Menu.Root` or `menuClasses()`, or add `mu-compact` to size a menu. See [Floating-list items](../layout.md#floating-list-items).
- Act in `onClick`. Labels are verbs in sentence case.
- Item and SubmenuTrigger `icon` slots accept a Lucide element, an emoji in a span or a noninteractive identity mark. The decorative slot owns the icon square. App-built rows use `menuClasses().icon` on an `aria-hidden` wrapper. See [Row anatomy](../layout.md#row-anatomy).
- Put destructive items last, after a Separator, with `danger`. Confirm them with an [AlertDialog](dialog.md).
- CheckboxItems and RadioItems stay open on click, so people can change several. A RadioItem that picks one setting and is done (a visibility picker) takes `closeOnClick`.
- `description` explains a choice in a few words ("Only you can see it"). The item is named by its label and described by the description. Keep descriptions to one short line; they wrap when longer.
- For picking a value saved with a form, use [Select](select.md). For content that stays open while people use it (inputs, text, several controls), use [Popover](popover.md). See [Menu or Popover](../usage.md#menu-or-popover).
- To open a Dialog from an item, keep the Dialog outside the Menu and control its `open`. See [the recipe](../usage.md#a-menu-item-that-opens-a-dialog).
- Arrow keys move the highlight; typing jumps to an item; Escape and an outside click close it; focus returns to the trigger.
- An app's own floating list, such as an editor's suggestion list, takes `menuClasses()`: `popup` on the list, `item` on each row, and `data-highlighted` on the active row. `item` works on a `<div>`, a `<button>` or an `<a>`: it resets their width, border, fill, font and centered text. See [Class functions](../custom-components.md#class-functions).

## Style

- `mu-popup` with Menu's [fine edge and light depth](../depth.md#menu-layers). Root menus use `menu-depth`; nested and side-opening menus use `menu-nested-depth`. Keep the shared 6px outer inset (`radius-xl` − `radius-md`), including the actual perimeter edge. As wide as its longest row, at least `menu-width` (160px) and at most `menu-max-width` (280px), both clamped to the space available; labels truncate and descriptions wrap at the maximum. Scrolls when taller than the space available.
- Single-line rows are always 28px (`control-compact`), with `caption` text (13 / 18px, weight 400), 14px icons (`icon-sm`) and 4px corners (`radius-sm`); icons in `text-secondary`; the shortcut right-aligned in `text-secondary`. Text starts at the start edge. No alternate density exists.
- Rows and group labels use 8px inline padding, with an 8px icon-to-label gap. Leading icons do not reduce the start padding. A standalone trailing icon gets the shared 2px end correction, including in app-built rows; wrapped checks keep the 8px end inset. See [Floating-list items](../layout.md#floating-list-items).
- A row with a description grows: the label, then the description in `caption` and `text-secondary`, with the row's vertical padding above and below. The icon and the check stay on the label's line.
- `Menu.Separator` uses the shared [floating-list separator spacing](../layout.md#floating-list-items) in root menus and submenus.
- Rows keep their documented size on every input device; menus remain anchored floating lists, including submenus. The highlighted or keyboard-focused row uses `hover` with `radius-sm`, and so does a row whose menu is open (a SubmenuTrigger, or a `menuClasses().item` row that is a `Menu.Trigger`). Disabled rows and their icons use `text-disabled` without fading the whole row. `danger` rows use `danger`.
- A ghost trigger keeps its `hover` background while the menu is open.
- Opening and closing use the shared [Motion](../motion.md) fade and `space-1` offset over `duration-fade`. Both are immediate under reduced motion; item highlighting never animates.
- A menu below or above its trigger sits 4px from it. A submenu opens beside its trigger row with its outer edge overlapping the parent menu by `inset` (2px), regardless of opening side. Its offset from the row is the measured 6px outer inset minus that overlap. The same rule applies to a Menu opened from a row inside a list Popover. Keep the parent row highlighted while its menu is open; Base UI owns pointer intent and keyboard navigation across the overlap.
- A menu that opens to the side of its trigger (`side` left, right, `inline-start` or `inline-end`; a submenu always does), aligned to `start` or `end`, moves along the trigger by its own top padding (6px, read when it is placed). Its first row lines up with the trigger. With no room below, it opens upward instead and its last row lines up with the trigger. A menu that opens above or below, or is centered, does not move.
