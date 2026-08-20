export default function Dashboard({ children }: { children: React.ReactNode }) {
  return (
    <section>
      {/**Menu lateral */}
      <main className="border-1 container">{children}</main>
    </section>
  );
}
