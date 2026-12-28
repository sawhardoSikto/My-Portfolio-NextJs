"use client";

import Image from "next/image";
import { useRef } from "react";
import { FiDownload, FiMaximize2, FiX } from "react-icons/fi";
import type { certificates } from "@/app/portfolio";
import styles from "./Certificate.module.css";

export default function Certificate({ certificate }: { certificate: typeof certificates[number] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { file, title, issuer, date, description } = certificate;
  const path = `/certificates/${file}`;

  return (
    <article className={styles.card} data-reveal="">
      <button
        type="button"
        className={styles.preview}
        aria-haspopup="dialog"
        aria-label={`Preview ${title}`}
        onClick={() => dialog.current?.showModal()}
      >
        <Image src={`${path}.png`} alt="" fill />
        <span><FiMaximize2 /> Preview</span>
      </button>
      <div className={styles.info}>
        <p className={styles.issuer}>{issuer}</p>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className={styles.actions}>
          <span>{date}</span>
          <a href={`${path}.pdf`} download aria-label={`Download ${title} certificate`}>
            Download PDF <FiDownload />
          </a>
        </div>
      </div>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={title}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className={styles.actions}>
            <strong>{title}</strong>
            <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>
              <FiX />
            </button>
          </div>
          <div className={styles.document}>
            <Image src={`${path}.png`} alt={`${title} certificate awarded to Sawhardo Biswas Sikto`} fill />
          </div>
          <div className={styles.actions}>
            <span>{date}</span>
            <a href={`${path}.pdf`} target="_blank" rel="noopener noreferrer">Open original PDF</a>
          </div>
        </div>
      </dialog>
    </article>
  );
}
