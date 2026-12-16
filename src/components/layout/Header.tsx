import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.scss";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="X-Quadrado — Home">
          <span className={styles.logoFrame}>
            <Image
              src="/brand/marks/xq-icon-dark.png"
              alt=""
              fill
              priority
              sizes="48px"
            />
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Navegação principal">
          <Link href="/">Home</Link>
          <Link href="/#about">About</Link>
          <Link href="/#servicos">Serviços</Link>
          <Link href="/#projetos">Projetos</Link>
          <Link href="/#insights">Insights</Link>
        </nav>

        <Link href="/#contato" className={styles.contact}>
          Contato ↗
        </Link>
      </div>
    </header>
  );
}
