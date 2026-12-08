// P1, clinic entry. A placeholder that shows the pattern: the route file stays thin and calls into
// the feature, which is imported only through its index.ts.
export function EntryPage({ clinic }: { clinic: string }) {
  return (
    <main>
      <h1>Afya Poa</h1>
      <p>Clinic: {clinic}</p>
    </main>
  );
}
