import Link from "next/link";
import { servicesData } from "@/data/services";
import styles from "./Services.module.scss";

export default function Services() {
  return (
    <section className={styles.services} id="servicos">
      <div className={styles.inner}>
        <div className={styles.header}>
          <span>03 / SERVIÇOS</span>

          <h2>
            Diferentes disciplinas.
            <br />
            Um único sistema.
          </h2>
        </div>

        <div className={styles.list}>
          {servicesData.map((service) => (
            <Link
              href={`/servicos/${service.slug}`}
              className={styles.item}
              key={service.number}
            >
              <span className={styles.number}>{service.number}</span>

              <h3>{service.title}</h3>

              <p>{service.shortDescription}</p>

              <span className={styles.arrow}>↗</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
