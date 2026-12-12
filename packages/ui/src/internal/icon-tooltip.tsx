import { useCallback, useState, type ReactElement } from 'react';
import * as Tooltip from '../components/tooltip';

interface IconTooltipProps {
  label: string;
  container?: Tooltip.PopupProps['container'];
  popupClassName?: string;
  children: ReactElement;
}

export function IconTooltip({ label, container, popupClassName, children }: IconTooltipProps) {
  const [shadowRoot, setShadowRoot] = useState<ShadowRoot | null>(null);
  const triggerRef = useCallback((element: HTMLElement | null) => {
    const root = element?.getRootNode();
    setShadowRoot(root?.nodeType === 11 ? root as ShadowRoot : null);
  }, []);
  return (
    <Tooltip.Root>
      <Tooltip.Trigger ref={triggerRef} render={children} />
      <Tooltip.Popup className={popupClassName} container={container === undefined ? shadowRoot ?? undefined : container}>{label}</Tooltip.Popup>
    </Tooltip.Root>
  );
}
