/**
 * @param {{ header?: React.ReactNode, body?: React.ReactNode }} props
 */
export function Panel({ header = null, body = null }) {
  return (
    <section className="rounded-xl border border-solid border-neutral-100 bg-white">
      <div className="border-b border-solid border-neutral-100 p-3.5">{header}</div>
      <div className="p-3.5">{body}</div>
    </section>
  );
}
