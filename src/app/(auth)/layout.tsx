export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex justify-content-center align-items-center bg-[#ffffff] border-1 container">{children}</div>
    </section>
  );
}
