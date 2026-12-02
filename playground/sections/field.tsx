import { Button, Checkbox, Field, Fieldset, Input, Select, Switch, Textarea } from '@usememos/ui';
import type { RowSize, SectionProps } from '.';

/** The form pattern: labels above controls, errors under them, actions at the end. */
export function FieldSection({ size }: SectionProps<RowSize>) {
  return (
    <form style={{ display: 'grid', gap: 'var(--mu-space-4)', maxWidth: 400 }} onSubmit={(event) => event.preventDefault()}>
      <div style={{ display: 'grid', gap: 'var(--mu-space-3)', minWidth: 0 }}>
        <Field.Root size={size}>
          <Field.Label>Name</Field.Label>
          <Input defaultValue="Memos" />
          <Field.Description>Shown on your public profile.</Field.Description>
        </Field.Root>
        <Field.Root size={size} invalid>
          <Field.Label>Email</Field.Label>
          <Input type="email" defaultValue="memos@" />
          <Field.Description>We only use it to sign you in.</Field.Description>
          <Field.Error match>Enter an email address, like name@example.com.</Field.Error>
        </Field.Root>
        <Field.Root size={size}>
          <Field.Label>About</Field.Label>
          <Textarea placeholder="A line or two about you" />
        </Field.Root>
      </div>
      <Fieldset.Root size={size}>
        <Fieldset.Legend>Notifications</Fieldset.Legend>
        <Field.Root>
          <Field.Label>
            <Checkbox defaultChecked /> Mentions
          </Field.Label>
        </Field.Root>
        <Field.Root>
          <Field.Label>
            <Checkbox /> Weekly digest
          </Field.Label>
        </Field.Root>
        <Field.Root disabled>
          <Field.Label>
            <Switch /> Product news
          </Field.Label>
        </Field.Root>
      </Fieldset.Root>
      <div style={{ display: 'grid', gap: 'var(--mu-space-3)', minWidth: 0 }}>
        <Field.Root size={size} orientation="horizontal">
          <Field.Label>Compact mode</Field.Label>
          <Field.Description>Show more notes on one screen.</Field.Description>
          <Switch />
        </Field.Root>
        <Field.Root size={size} orientation="horizontal">
          <Field.Label>Default visibility</Field.Label>
          <Select.Root items={{ private: 'Private', public: 'Public' }} defaultValue="private">
            <Select.Trigger>
              <Select.Value />
            </Select.Trigger>
            <Select.Popup>
              <Select.Item value="private">Private</Select.Item>
              <Select.Item value="public">Public</Select.Item>
            </Select.Popup>
          </Select.Root>
        </Field.Root>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--mu-space-2)', marginBlockStart: 'var(--mu-space-2)' }}>
        <Button variant="ghost" size={size}>
          Cancel
        </Button>
        <Button variant="primary" size={size} type="submit">
          Save
        </Button>
      </div>
    </form>
  );
}
