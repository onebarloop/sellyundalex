import { defineRelations } from 'drizzle-orm';
import * as schema from './schema';

export const relations = defineRelations(schema, (r) => ({
  spendings: {
    spender: r.one.users({
      from: r.spendings.spenderId,
      to: r.users.id,
    }),
  },
  users: {
    spendings: r.many.spendings(),
  },
}));
