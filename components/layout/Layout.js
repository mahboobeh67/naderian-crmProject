import Link from "next/link";

function Layout({ children }) {
  return (
    <>
      <header className="header">
        <h2>CRM Project</h2>
        <Link href="/add-customer">Add Customer</Link>
      </header>
      <div className="main">{children}</div>
      <footer className="footer">
        <a href="https://mahboobehnaderian.ir" target="_blank" rel="noreferrer">
          MahboobehNaderian
        </a>{" "}
        Next.js Project education | CRM Project &copy;
      </footer>
    </>
  );
}

export default Layout;
