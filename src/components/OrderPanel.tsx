import type { ReactNode } from 'react';

interface Props {
  title: string;
  count: number;
  /** Shown when there is nothing in the panel. */
  emptyText: string;
  children: ReactNode;
}

/** One area of the board, such as PENDING, with its list of cards. */
export function OrderPanel({ title, count, emptyText, children }: Props) {
  return (
    <section className="panel" aria-label={title}>
      <h2>
        {title}
        <span className="panel__count">{count}</span>
      </h2>
      {count === 0 ? <p className="panel__empty">{emptyText}</p> : <ul>{children}</ul>}
    </section>
  );
}
