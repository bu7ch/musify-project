// frontend/src/main.ts
import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector<HTMLDivElement>('#app')!;
  root.innerHTML = `
    <h1>Musify</h1>
    <p>Frontend en TypeScript pur – pas de JSX</p>
  `;
});