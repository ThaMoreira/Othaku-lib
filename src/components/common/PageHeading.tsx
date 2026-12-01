export function PageHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return <div className="page-heading"><div><div className="eyebrow">SUA BIBLIOTECA</div><h1>{title}<span className="purple-dot">.</span></h1><p>{subtitle}</p></div></div>
}
