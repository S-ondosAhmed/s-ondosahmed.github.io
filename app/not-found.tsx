import Link from "next/link";
export default function Missing() {
  return (
    <section className="inside">
      <small>404</small>
      <h1>Page not found</h1>
      <Link href="/">← Return home</Link>
    </section>
  );
}
