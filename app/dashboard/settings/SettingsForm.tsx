'use client';

import { setPassword, setPreferences } from '@/src/actions/user';
import Input from '@/src/components/Input';
import Button from '@/src/components/Button';
import { useActionState, useState } from 'react';
import { UserData } from '@/src/db/queries';

export default function SettingsForm({ user }: { user: UserData }) {
  return (
    <div className="flex flex-col gap-4">
      <PreferencesForm userColor={user.color} />
      <PasswordForm />
    </div>
  );
}

function PasswordForm() {
  const [state, formAction, isPending] = useActionState(setPassword, undefined);
  const [inputValue, setInputValue] = useState<null | string>(null);

  const handleSubmit = (formData: FormData) => {
    formAction(formData);
    setInputValue(null);
  };

  return (
    <form
      className="flex flex-col gap-2 rounded-md bg-mauve-200 p-4"
      action={handleSubmit}
    >
      <Input
        onChange={(e) => setInputValue(e.target.value)}
        id="password"
        type="password"
        name="password"
        placeholder="Neues Passwort"
      />
      <Input
        id="confirm"
        type="password"
        name="confirm"
        placeholder="Passwort bestätigen"
      />
      {state?.error}
      {state?.success}
      <Button className="bg-active" type="submit" disabled={!inputValue}>
        Passwort ändern
      </Button>
    </form>
  );
}

function PreferencesForm({ userColor }: { userColor: string }) {
  const [state, formAction, isPending] = useActionState(
    setPreferences,
    undefined,
  );

  const handleSubmit = (formData: FormData) => {
    formAction(formData);
  };

  const colors = [
    'oklch(88.5% 0.062 18.334)',
    'oklch(92.4% 0.12 95.746)',
    'oklch(91.7% 0.08 205.041)',
  ];

  return (
    <form
      className="flex flex-col gap-2 rounded-md bg-mauve-200 p-4"
      action={handleSubmit}
    >
      <div className="flex gap-2">
        {colors.map((color) => (
          <label
            style={{ backgroundColor: color }}
            className="h-12 w-12 rounded-md ring-black/50 has-checked:ring-2"
            key={color}
          >
            <input
              className="hidden"
              id={color}
              name="color"
              defaultValue={color}
              type="radio"
              defaultChecked={color === userColor}
            />
          </label>
        ))}
      </div>
      {state?.success}
      <Button className="bg-active" type="submit">
        Farbe ändern
      </Button>
    </form>
  );
}
