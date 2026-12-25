/** A list of "label : value" rows, one below the other */
export function DetailList({ children }) {
  return <dl>{children}</dl>
}

/**
 * Label in bold on the reading-start side, colon, then the value.
 * The colon sits at the start of the value column, so it mirrors in RTL.
 */
export function DetailRow({ label, children }) {
  return (
    <div className="grid grid-cols-[118px_minmax(0,1fr)] gap-x-1.5 border-b border-sand py-2.5 text-[15px] sm:grid-cols-[230px_minmax(0,1fr)] sm:text-[17px]">
      <dt className="font-bold">{label}</dt>
      <dd className="relative ps-4 break-words before:absolute before:start-0 before:content-[':']">
        {children}
      </dd>
    </div>
  )
}

/** A secondary line under a value */
export function DetailNote({ children }) {
  return <span className="block text-[13px] text-gold-dark sm:text-[15px]">{children}</span>
}
