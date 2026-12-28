"use client";

import { useState, type FormEvent } from "react";
import { FiSend } from "react-icons/fi";
import styles from "./ContactForm.module.css";

const recipient = "siktobiswas@gmail.com";

export default function ContactForm({ siteUrl }: { siteUrl: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "pending" | "invalid" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    if (!String(data.get("message")).trim() || !String(data.get("name")).trim()) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (/needs activation/i.test(result.message)) {
        setStatus("pending");
        return;
      }
      if (result.success !== true && result.success !== "true") throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      className={styles.form}
      method="post"
      action={`https://formsubmit.co/${recipient}`}
      onSubmit={handleSubmit}
      onInput={() => setStatus("idle")}
    >
      <input type="hidden" name="_subject" value="New message from your portfolio" />
      <input type="hidden" name="_url" value={siteUrl} />
      <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
      <fieldset disabled={status === "sending"}>
        <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Message<textarea name="message" rows={5} required maxLength={5000} /></label>
        <button type="submit" className="button">
          {status === "sending" ? "Sending…" : "Send message"} <FiSend />
        </button>
      </fieldset>
      <p role="status">
        {status === "sent" && "Message submitted. Thanks for getting in touch!"}
        {status === "invalid" && "Please enter your name and a message."}
        {status === "pending" && (
          <>Email delivery is awaiting activation. You can reach me directly at <a href={`mailto:${recipient}`}>{recipient}</a>.</>
        )}
        {status === "error" && (
          <>Couldn’t confirm submission. Please try again or email <a href={`mailto:${recipient}`}>{recipient}</a>.</>
        )}
      </p>
    </form>
  );
}
