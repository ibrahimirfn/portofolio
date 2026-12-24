import { me } from '../content';

export default function Footer() {
  return (
    <footer className="foot">
      <p>© {new Date().getFullYear()} {me.name}</p>
      <ul>
        <li><a href={me.linkedin}>LinkedIn</a></li>
        <li><a href={me.github}>GitHub</a></li>
        <li><a href={`mailto:${me.email}`}>Email</a></li>
        <li><a href="#resume">Résumé</a></li>
      </ul>
    </footer>
  );
}
