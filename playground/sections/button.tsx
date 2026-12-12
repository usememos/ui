import { Button, buttonClasses, type ButtonVariant, Tooltip } from '@usememos/ui';
import { ArrowRight, ChevronDown, Ellipsis, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { SectionProps } from '.';

const variants: ButtonVariant[] = ['primary', 'neutral', 'ghost', 'danger'];

export function ButtonSection({ size }: SectionProps) {
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  };
  return (
    <>
      {variants.map((variant) => (
        <div className="pg-row" key={variant} data-variant={variant}>
          <Button variant={variant} size={size}>
            {variant === 'danger' ? 'Delete' : 'Save'}
          </Button>
          <Button variant={variant} size={size} icon={variant === 'danger' ? <Trash2 /> : <Plus />}>
            {variant === 'danger' ? 'Delete' : 'New note'}
          </Button>
          <Button variant={variant} size={size} iconEnd={variant === 'danger' ? <ArrowRight /> : <ChevronDown />}>
            {variant === 'danger' ? 'Delete all' : 'Show more'}
          </Button>
          <Button variant={variant} size={size} icon={<Ellipsis />} aria-label="More actions" />
          <Button variant={variant} size={size} loading>
            Save
          </Button>
          <Button variant={variant} size={size} disabled>
            {variant === 'danger' ? 'Delete' : 'Save'}
          </Button>
          <Tooltip.Root>
            <Tooltip.Trigger render={<Button variant={variant} size={size} icon={<Ellipsis />} aria-label="More actions" disabled />} />
            <Tooltip.Popup>More actions</Tooltip.Popup>
          </Tooltip.Root>
        </div>
      ))}
      <div className="pg-row" data-shape="pill">
        <Button shape="pill" size={size}>Save</Button>
        <Button shape="pill" size={size} icon={<Plus />}>New note</Button>
        <Button shape="pill" size={size} iconEnd={<ChevronDown />}>Show more</Button>
        <Button shape="pill" variant="ghost" size={size} icon={<Plus />} aria-label="Add" />
        <Button shape="pill" size={size} disabled>Save</Button>
        <a className={buttonClasses({ shape: 'pill', size })} href="#button">Open docs</a>
      </div>
      <div className="pg-row" data-loading-examples>
        <Button
          data-loading-case="text"
          variant="primary"
          size={size}
          loading={saving}
          loadingLabel="Saving"
          onClick={save}
        >
          Save changes
        </Button>
        <Button data-loading-case="leading" size={size} icon={<Plus />} loading={saving} onClick={save}>New note</Button>
        <Button data-loading-case="trailing" size={size} iconEnd={<ArrowRight />} loading={saving} onClick={save}>Continue</Button>
        <Button data-loading-case="both" size={size} icon={<Plus />} iconEnd={<ChevronDown />} loading={saving} onClick={save}>Create</Button>
        <Button data-loading-case="icon" size={size} icon={<Plus />} aria-label="Add" loading={saving} onClick={save} />
        <Button data-loading-case="icon-end" shape="pill" size={size} iconEnd={<ArrowRight />} aria-label="Next" loading={saving} onClick={save} />
        <Button data-loading-case="long" shape="pill" size={size} loading={saving} onClick={save} style={{ maxWidth: 240 }}>Speichern und Änderungen veröffentlichen</Button>
      </div>
      <div className="pg-row">
        <a className={buttonClasses({ variant: 'neutral', size })} href="#button">
          Open docs
          <ArrowRight aria-hidden />
        </a>
      </div>
    </>
  );
}
