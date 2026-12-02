# Separator

A line between groups of content, horizontal or vertical.

## Example

```tsx
import { Separator } from "@usememos/ui";

<Separator />
<Separator orientation="vertical" />
```

## Props

```ts
interface SeparatorProps extends BaseSeparator.Props {
  orientation?: "horizontal" | "vertical"; // default "horizontal"
}
```

Wraps Base UI's [Separator](https://base-ui.com/react/components/separator): a `<div role="separator">` with `aria-orientation`.

## Rules

- Prefer space over lines. Use a separator only where `space-6` alone doesn't make the groups clear.
- In a [ToggleGroup](toggle-group.md), a vertical Separator splits clusters. Menu, Select and Combobox provide their own separator parts. A list Popover uses `menuClasses().separator`. These follow the [floating-list spacing rule](../layout.md#floating-list-items).

## Style

- 1px `line`. The containing layout sets the space around a standalone Separator. A vertical separator stretches to the height of its row.
