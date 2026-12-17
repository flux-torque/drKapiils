/** Subtle fade between routes (CSS, so content is never hidden behind hydration). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade">{children}</div>;
}
