"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./ContactForm.module.scss";

type FormStatus = "idle" | "submitting" | "success" | "error";

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzhGL0jD5gBGEzGUklfdgSgWSlap0xFwAP5RyaCOyPmHRrCuD1zlySVAAGJRH9Im6GP/exec";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    if (String(formData.get("website") || "").trim() !== "") {
      form.reset();
      setStatus("success");
      return;
    }

    if (!GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/")) {
      setErrorMessage("Endpoint do formulário não configurado.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const payload = {
        nome: String(formData.get("nome") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        telefone: String(formData.get("telefone") || "").trim(),
        empresa: String(formData.get("empresa") || "").trim(),
        area: String(formData.get("area") || "").trim(),
        mensagem: String(formData.get("mensagem") || "").trim(),
        privacidade: formData.has("privacyAcknowledged"),
        marketing: formData.has("marketingConsent"),
      };

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as {
        status?: string;
        message?: string;
      } | null;

      if (!response.ok || result?.status !== "ok") {
        throw new Error(
          result?.message ||
            "Não foi possível enviar agora. Tente novamente em alguns minutos.",
        );
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível enviar agora. Tente novamente em alguns minutos.",
      );
      setStatus("error");
    }
  }

  function resetForm() {
    startedAt.current = Date.now();
    setErrorMessage("");
    setStatus("idle");
  }

  return (
    <section className={styles.contact} id="contato">
      <div className={styles.inner}>
        <div className={styles.meta}>
          <span>08 / CONTATO</span>
          <span>X-QUADRADO</span>
        </div>

        <div className={styles.grid}>
          <div className={styles.intro}>
            <h2>
              Tem um projeto,
              <br />
              um problema ou
              <br />
              uma ideia?
            </h2>

            <p>
              Conte um pouco sobre o que você precisa.
              A X-Quadrado organiza o problema antes de propor a solução.
            </p>
          </div>

          <div className={styles.formWrap}>
            {status === "success" ? (
              <div className={styles.success} role="status" aria-live="polite">
                <span>Recebido.</span>

                <h3>
                  Vamos
                  <br />
                  conversar.
                </h3>

                <p>
                  Sua mensagem foi registrada com segurança.
                  Retornaremos pelo contato informado assim que possível.
                </p>

                <button type="button" onClick={resetForm}>
                  Enviar outra mensagem ↗
                </button>
              </div>
            ) : (
              <form
                className={styles.form}
                onSubmit={handleSubmit}
                aria-busy={status === "submitting"}
              >
                <div className={styles.honeypot} aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="nome">Nome *</label>
                  <input
                    id="nome"
                    name="nome"
                    type="text"
                    autoComplete="name"
                    minLength={2}
                    maxLength={120}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="email">E-mail *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </div>

                <div className={styles.twoColumns}>
                  <div className={styles.field}>
                    <label htmlFor="telefone">
                      Telefone / WhatsApp
                    </label>

                    <input
                      id="telefone"
                      name="telefone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={40}
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="empresa">Empresa</label>

                    <input
                      id="empresa"
                      name="empresa"
                      type="text"
                      autoComplete="organization"
                      maxLength={120}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="area">Área de interesse (opcional)</label>

                  <select id="area" name="area" defaultValue="">
                    <option value="">
                      Selecione uma área
                    </option>

                    <option value="sistemas-integrados">
                      Sistemas integrados & gestão
                    </option>

                    <option value="dados">
                      Dados & inteligência
                    </option>

                    <option value="automacao">
                      Automação & processos
                    </option>

                    <option value="design">
                      Design & comunicação
                    </option>

                    <option value="curso-marketing">
                      Curso: Marketing Digital na Prática
                    </option>

                    <option value="simulacao-jogos">
                      Simulação & matemática de jogos
                    </option>

                    <option value="outro">
                      Outro
                    </option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="mensagem">
                    Projeto, críticas ou sugestões (opcional)
                  </label>

                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows={5}
                    maxLength={3000}
                  />
                </div>

                <div className={styles.privacy}>
                  <label className={styles.checkbox}>
                    <input
                      type="checkbox"
                      name="privacyAcknowledged"
                      required
                    />

                    <span className={styles.fakeCheckbox} />

                    <span>
                      Li e estou ciente da{" "}
                      <Link href="/privacidade">
                        Política de Privacidade
                      </Link>{" "}
                      e do tratamento dos meus dados para atendimento
                      desta solicitação. *
                    </span>
                  </label>

                  <label className={styles.checkbox}>
                    <input
                      type="checkbox"
                      name="marketingConsent"
                    />

                    <span className={styles.fakeCheckbox} />

                    <span>
                      Quero receber conteúdos, novidades e comunicações
                      da X-Quadrado. <em>Opcional.</em>
                    </span>
                  </label>
                </div>

                {status === "error" && (
                  <p className={styles.error} role="alert">
                    {errorMessage}
                  </p>
                )}

                <div className={styles.actions}>
                  <p>
                    * Campos obrigatórios
                  </p>

                  <button type="submit" disabled={status === "submitting"}>
                    {status === "submitting" ? "Enviando…" : "Enviar contato ↗"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

