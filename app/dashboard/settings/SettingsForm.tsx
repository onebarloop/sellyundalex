'use client';

import { setPassword, setPreferences } from '@/src/actions/user';
import Input from '@/src/components/Input';
import Button from '@/src/components/Button';
import { useActionState, useEffect, useState, useTransition } from 'react';
import { UserData } from '@/src/db/queries';
import { useToast } from '@/src/hooks/useToast';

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
      className="flex flex-col gap-2 overflow-hidden rounded-md border-2 border-mauve-400"
      action={handleSubmit}
    >
      <h3 className="bg-mauve-300 p-2 font-bold">Passwort ändern</h3>
      <div className="flex flex-col gap-2 px-2 pb-2">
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
        <Button className="bg-active" type="submit" disabled={!inputValue}>
          Passwort ändern
        </Button>
      </div>
      {state?.error}
      {state?.success}
    </form>
  );
}

function PreferencesForm({ userColor }: { userColor: string }) {
  const [isPending, startTransition] = useTransition();
  const [selected, setSelected] = useState(userColor);
  const { showToast } = useToast();

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const { message, color } = await setPreferences(formData);
      showToast(message, color);
    });
  };

  const colors = [
    'oklch(80.8% 0.114 19.571)',
    'oklch(83.7% 0.128 66.29)',
    'oklch(87.9% 0.169 91.605)',
    'oklch(90.5% 0.182 98.111)',
    'oklch(89.7% 0.196 126.665)',
    'oklch(87.1% 0.15 154.449)',
    'oklch(84.5% 0.143 164.978)',
    'oklch(85.5% 0.138 181.071)',
    'oklch(86.5% 0.127 207.078)',
    'oklch(82.8% 0.111 230.318)',
    'oklch(80.9% 0.105 251.813)',
    'oklch(78.5% 0.115 274.713)',
    'oklch(81.1% 0.111 293.571)',
    'oklch(82.7% 0.119 306.383)',
    'oklch(83.3% 0.145 321.434)',
    'oklch(82.3% 0.12 346.018)',
    'oklch(81% 0.117 11.638)',
  ];

  return (
    <form
      className="flex flex-col gap-2 overflow-hidden rounded-md border-2 border-mauve-400"
      action={handleSubmit}
    >
      <h3 className="bg-mauve-300 p-2 font-bold">Userfarbe</h3>
      <div className="grid grid-cols-7 gap-2 px-2">
        {colors.map((color) => (
          <label
            style={{ backgroundColor: color }}
            className="aspect-square w-full rounded-md ring-black/50 has-checked:ring-2"
            key={color}
          >
            <input
              className="hidden"
              id={color}
              name="color"
              value={color}
              type="radio"
              defaultChecked={color === userColor}
              onChange={() => setSelected(color)}
            />
          </label>
        ))}
      </div>
      <div className="p-2">
        <Button
          className="bg-active"
          type="submit"
          disabled={selected === userColor || isPending}
        >
          Farbe ändern
        </Button>
      </div>
    </form>
  );
}
