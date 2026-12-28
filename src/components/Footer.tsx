import { FiArrowUp } from "react-icons/fi";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <p>© {new Date().getFullYear()} Sawhardo Biswas Sikto</p>
      <a className="textLink" href="#home">Back to top <FiArrowUp /></a>
    </footer>
  );
}
