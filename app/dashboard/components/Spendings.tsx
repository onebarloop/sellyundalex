'use client';

import { remove } from '@/src/actions/spendings';
import type { Spending, User } from '@/src/db/schema';
import { AnimatePresence, motion } from 'motion/react';
import { Trash2, ShieldAlert, Calendar } from 'lucide-react';
import { useState } from 'react';
import { toCurrency } from '@/src/lib/utils';
import Popup from '@/src/components/Popup';
import Button from '@/src/components/Button';
import UpdateForm from './UpdateForm';
import { getSpendingIcon } from '@/src/lib/spendingIcons';
import { SpendingWithSpender } from '@/src/db/queries';
import { toMonth } from '@/src/lib/utils';

type Props = {
  spendings: SpendingWithSpender;
  userName: User['name'];
};

export default function Spendings({ spendings, userName }: Props) {
  const byMonth = Object.values(
    spendings.reduce(
      (acc, spending) => {
        const key = spending.spendingDate.toISOString().slice(0, 7); // YYYY-MM
        if (!acc[key]) {
          acc[key] = {
            month: key,
            items: [],
          };
        }
        acc[key].items.push(spending);
        return acc;
      },
      {} as Record<string, { month: string; items: typeof spendings }>,
    ),
  );

  return (
    <div className="relative">
      {byMonth.map(({ month, items }) => (
        <ul className="flex flex-col gap-2" key={month}>
          <h3 className="bg-background sticky top-0 z-10 w-full pb-4 font-bold">
            {toMonth(month)}
          </h3>
          <AnimatePresence initial={false}>
            {items.map((spending) => (
              <Spending
                spending={spending}
                userName={userName}
                key={spending.id}
              />
            ))}
          </AnimatePresence>
        </ul>
      ))}
    </div>
  );
}

function Spending({
  spending,
  userName,
}: {
  spending: SpendingWithSpender[number];
  userName: User['name'];
}) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleClick = () => {
    setShowDeleteDialog(!showDeleteDialog);
  };

  const spenderColor = spending.spender?.color;

  return (
    <motion.li
      className={`flex flex-col rounded-md border-l-8 last:mb-6`}
      style={{ borderLeftColor: spenderColor }}
      exit={{ opacity: 0, scale: 0 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      layout
    >
      <div className="flex items-center justify-between gap-2 bg-mauve-300 p-2 font-bold">
        <span className="inline-flex items-center gap-2">
          {getSpendingIcon(spending.spendingType, 18)}
        </span>
        <span className="mr-auto">{spending.title}</span>
        <div className="flex gap-2">
          <UpdateForm spending={spending} userName={userName} />
          <Popup
            trigger={
              <Button
                disabled={spending.spender?.name !== userName}
                className="border-none p-0!"
                onClick={handleClick}
              >
                <Trash2 size={18} />
              </Button>
            }
            onClick={handleClick}
            show={showDeleteDialog}
          >
            <Button
              onClick={() => remove(spending)}
              className="text-foreground border-foreground bg-active mt-8 flex items-center gap-4 rounded-md border-3 py-3 text-3xl font-bold"
            >
              <ShieldAlert size={40} />
              <span>Sicher?</span>
            </Button>
          </Popup>
        </div>
      </div>
      <div className="text-foreground flex justify-between bg-mauve-200 p-2 text-xs">
        <span className="">{toCurrency(spending.amount)}</span>
        <span className="inline-flex items-center gap-1">
          <Calendar className="" size={14} />
          {spending.spendingDate.toLocaleDateString('de-DE', {
            day: 'numeric',
            month: 'short',
          })}
        </span>
      </div>
    </motion.li>
  );
}
