# Toast

Confirms that something happened, or that it failed, without blocking the page.

## Example

```tsx
import { Toast } from "@usememos/ui";

// Once, around the app:
<Toast.Provider>
  <App />
  <Toast.Viewport />
</Toast.Provider>

// Anywhere inside:
const toast = Toast.useToastManager();
toast.add({ title: "Note archived", actionProps: { children: "Undo", onClick: unarchive } });
toast.add({ title: "Settings saved", type: "success" });
toast.add({ title: "Couldn't sync", description: "Check your connection.", type: "danger", timeout: 0 });
```

## Parts

| Part | Base UI part | Renders |
| --- | --- | --- |
| `Toast.Provider` | `Toast.Provider` | Nothing. Holds the toasts |
| `Toast.Viewport` | `Toast.Portal`, `Viewport`, and each toast's `Root`, `Content`, `Title`, `Description`, `Action`, `Close` | The stack of toasts, portaled to the body |
| `Toast.useToastManager` | `Toast.useToastManager` | A hook: `add`, `update`, `close`, `promise`, `toasts` |
| `Toast.createToastManager` | `Toast.createToastManager` | A manager for code outside React; pass it to the Provider as `toastManager` |

## Props

```ts
interface Toast.ViewportProps extends BaseToast.Viewport.Props {
  closeLabel?: string; // accessible name of each X; default "Close"
  container?: HTMLElement | ShadowRoot | React.RefObject<HTMLElement | ShadowRoot | null> | null; // portal target
}
// toast.add() options (Base UI): title, description, type, timeout, priority, actionProps, onClose, data.
// type sets the tone: "success", "warning", "danger", or none for neutral.
```

Base UI's props pass through: `timeout` (default 5000ms) and `limit` (default 3) on the Provider.

## Rules

- Title: what happened, past tense ("Note archived"). Add a description only when it helps.
- At most one action, such as "Undo", through `actionProps`.
- Errors stay until dismissed: pass `timeout: 0` with `type: "danger"`, and `priority: "high"` when people must hear it at once.
- Color only marks the icon; the words carry the meaning.
- Render one Viewport per app. F6 moves focus into the toasts.

## Style

- `mu-popup`, `toast-width` wide, top-right at `space-6` from the edges; below `breakpoint-sm`, full width across the top at `space-4`, below the status bar.
- The close button's tooltip sits above the entire toast stack. See [Layers](../layout.md#layers).
- A tone icon (`Info`, `CircleCheck`, `TriangleAlert`, `CircleAlert`) in `text-secondary`, `success`, `warning` or `danger`; title in `label`; description in `caption` `text-secondary`; the action as a small neutral Button; the X as a small ghost Button.
- The title and description follow [content fitting](../typography.md#content-fitting). Long URLs, filenames and identifiers can break within a word. Grow the toast to show every line and keep the action and close button visible and reachable.
- Newest in front; the ones behind peek out `space-2` below and shrink. A toast behind hides its text at once and gets a 1px `edge`, so its text never shows below a shorter front toast and the peeks stay visible in Dark. Hover or focus fans them out downward, `space-3` apart. Toasts slide in from above and can be swiped up or to the right. Opening and closing remain short, using `duration-settle`; they add no bounce or staged entrance. Under reduced motion visibility and stack changes are immediate, without a slide, scale or fade. See [Motion](../motion.md).
