import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getServiceBySlug, servicesData } from "@/data/services";
import styles from "./ServicePage.module.scss";

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Serviço não encontrado | X-Quadrado" };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = servicesData.filter((s) =>
    service.relatedSlugs.includes(s.slug),
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": service.schemaType,
    name: service.title,
    description: service.seoDescription,
    provider: {
      "@type": "Organization",
      name: "X-Quadrado",
      url: "https://xquadrado.com.br",
    },
  };

  return (
    <>
      <Header />
      <main className={styles.page}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <section className={styles.hero}>
          <div className={styles.inner}>
            <Link href="/#servicos" className={styles.backLink}>
              ← Voltar para serviços
            </Link>
            <span className={styles.eyebrow}>{service.eyebrow}</span>
            <h1>{service.headline}</h1>
            <p className={styles.subheadline}>{service.subheadline}</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`${styles.inner} ${styles.sectionGrid}`}>
            <span className={styles.sectionLabel}>01 / O QUE É</span>
            <p className={styles.introText}>{service.whatIs}</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`${styles.inner} ${styles.sectionGrid}`}>
            <span className={styles.sectionLabel}>02 / O PROBLEMA</span>
            <div className={styles.cardList}>
              {service.problems.map((item) => (
                <article className={styles.card} key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`${styles.inner} ${styles.sectionGrid}`}>
            <span className={styles.sectionLabel}>{service.deliverablesTitle}</span>
            <div className={styles.cardList}>
              {service.deliverables.map((item) => (
                <article className={styles.card} key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionDark}`}>
          <div className={`${styles.inner} ${styles.sectionGrid}`}>
            <span className={styles.sectionLabel}>04 / COMO FUNCIONA</span>
            <div className={styles.stepsList}>
              {service.steps.map((step, index) => (
                <article className={styles.stepItem} key={step.title}>
                  <span className={styles.stepNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className={styles.stepBody}>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`${styles.inner} ${styles.sectionGrid}`}>
            <span className={styles.sectionLabel}>05 / STACK & ESTRUTURA</span>
            <div className={styles.stackList}>
              {service.stack.map((row) => (
                <div className={styles.stackRow} key={row.label}>
                  <strong>{row.label}</strong>
                  <span>{row.items}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`${styles.inner} ${styles.sectionGrid}`}>
            <span className={styles.sectionLabel}>06 / ECOSSISTEMA INTEGRADO</span>
            <div className={styles.relatedGrid}>
              {relatedServices.map((rel) => (
                <Link
                  href={`/servicos/${rel.slug}`}
                  className={styles.relatedLink}
                  key={rel.slug}
                >
                  <span>{rel.number} / SERVIÇO</span>
                  <strong>{rel.title} ↗</strong>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionDark}`}>
          <div className={`${styles.inner} ${styles.sectionGrid}`}>
            <span className={styles.sectionLabel}>07 / PRÓXIMO PASSO</span>
            <div className={styles.ctaBox}>
              <h2>{service.ctaTitle}</h2>
              <p>{service.ctaText}</p>
              <Link href="/#contato" className={styles.ctaButton}>
                {service.ctaButton}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
