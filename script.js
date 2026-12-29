const PROFILES = [
  {
    "id": "personne-1",
    "name": "Mourchidah",
    "theme": "cherry-full",
    "encrypted": {
      "salt": "5yQhuEOg5AeiujtSm7TjVA==",
      "iv": "OOZ991RrtsbBNDGt",
      "data": "AgMQiqa3CH4VtumU/Y6/rQpRBnpKVI/IQv267IPghrSfTkulGqNmS5G9LobBUuMzl/ArUTp+B+McwAg/WhdXnRZ9APToLrt7oXmS0jG58IubGIN5ErA8yoeiaATPGwp++VXLMbny4k7zAWYqQlpiGcuNyqPY9H90Vp3NDqRJuPh3/0TRsVVtbYYqNncl1l+ypU+F4qsD4UYYytOJsNYPYcI2JGujsokoKsWiGmiRZA6XdQUcZo6LPcLjV4IwkpDJ8WCMTa/PIO2/rJXPHQeLcGcBRdKQ8z3AM6ZvPqCI20Jqsg6z/++TVAOxGPZft+YUNEHqG836fwSPpLMDc8npCycp2TC9U4ycFD+3OJsk7ZDB2YfoTRLAnFWyjUlSqAdfeXvnrXCFUtQH+FVyQlNKYGYJwer1FdRykYjZGQ3lRUJBnlRI0XEaxatteZXOrtVee1QuKvbGX4RoPgiQGfdlgrQU7TJ+0adjXiMrFdV0tktpOkjZLm6Bp50fesXifpX/1gUN/atFjOrPGhvkcFwrWVDtfOVNcIztB7wPXw8+92xeopU4ygIjQiYnrwuokyZTdYJsleWUMI35qdcoxtDLsnQoT2i4KcEfHA59w31rJMwSyzuixdfI5ed34qaFXQLQuNmJiRHCL7I+ll7tj1IBn2LJtaGWV5d+XUPAupzsLkOuLc5wBf0QJuI39L4bQzbzHoa9mhYMr5wyrQaZL1lEN6mz0YmerfqWflGL4vjgWHsotjgQBpryrBUOaJl+t/cA3lMag8jr7M6n66aXLKMDgAVkUi7Z5rg4xv56e2g+gDjcqs8RqtwQz+2aa5S8MSPH5g5eMXf0tYS0Eri4knfyOjmYil8XG5AzRF0dyQ9rLYmxfnwkG10xRU6dH7rrPiRpdno+Ouo1PY8HzJCmRnRpU+FfFopZaj0KArQDrZsHgeD+jBBUu6/S2WKRadcHTZjATRg13v/IMNzHGarEtsKvhLRrNx+IMQxZODNmuYqct2wnxK9PdrQJG98NDR3goYpCG5rq4gSKNzO8AkQcaB4CIIYp7+Cnx41wqnNoIAQJHwGJAeU4wwR30s7gt9yYWcQX9rKOiqhgbr67MOYECU6OBnHH9eTrgO2N0SxFUfircNjr0dyYvk1WFRBHNh6LbiKJNqP4mV9lZ2v1N0O0SW1K13aSi7ROD94VGi55w6MHQAFWJ/UBxwr8hv2aYq5x9emZbh4yNqTrmKoZARnnAVuyrhIjMnpzQS4sa/OraGGb8r1+HsJKKfLSBEDUcvRNZC5xxw9eERq+bAdsWg0aeGAccEVOVu7ZZVbsGUFYdomwHkf4+Cy173BjPpIg65o6gNpeojvw7mv6D1+s6J0G+Bn1YlePnjWVF0xaPNpbfqlj63QWXbt8kLbvouFUhcUNJxmobwBYbhvxEig6ozo77rlaMEczTj9H8jiertPnryylVlmZdSlzH5ngW714tnGN72OOEg=="
    }
  },
  {
    "id": "personne-2",
    "name": "Nathalie",
    "theme": "pink-stripes-full",
    "encrypted": {
      "salt": "rRMPyWgvAOqZs2G5PR7QMw==",
      "iv": "50fXkOYreCkwwCFl",
      "data": "CZ3cz6pnVuEvbD3VuSVeX3TuMhtgupz8JOzKYPTDSsaV6fjWEGwd1WO97XI4X8AX3QFcE9jDueYcvKmAN+/G6Q/DEU96Lt1ZHBFkt37Pp7w0lyQqDlOQgVYR827JupqHdao8UdLP5dPEsPPt3PC5TmpOGUhL2GCAial/fd9PacFPeZYWJFyjhHZrQmka5S/HilhFnxRNz2rkwZzConJWQnyui9VJMe/7OzKkxQzkAJoU7rS5z4901/ZflQTyDDLMYZTjjUo28eguE38V73pwQIQ7LgusyO126DhFnr3431CZNK0J1/7hfqfDv/m26FYRKbFeUGqJ20CplgD6OjT2AzRuSHNivc6p7C+nr2hJFwlG9ZzuU31ayhXjKwhqy14+nofS+POXu+xroqHWdNEWNnBL80wYj5tGaVbNwNQSA9kBSTkyBHhIKs8mgdMTUKaikwc+UUbIyUe59RzjqSjbsZw4oBjVLAzWQGbMIMIMqF8OoIqrXxFb4saVM8V/yAgvqWjocShy4yyurBVPTBKqDs7q29dXfXltC+t2L/ipQYd879SOnPi+xIhtw6BtPDzIva73HWy4vK58vURCT6vOQSxy2Nq02DQ5aqkPg84Qy66qd4Sj3Xeaedk1DU+238uU6MHlPouj3HhDng+wkI5tytFWSB2WGi6+pS1vtSz6mMCdiyWyaudrnD7X67eujlGKoiQzdXW77+nInzFQVhMPqJxrROz4x9P49Z19Mpf1pXePZdaRHTJsZ9SlCM8Ipclp61t5vemzNbIE1QBOqQOyh6Xa1i85UOQ3tpncSP08DwYysWrE6C8YisXwlf7J8juEGAZsoUzxXFBUvdFqxl5eYl7BuLBYHmJS4DH4D/mj41pBZQiVkbQfS/hxFey1GdF5Eehjowwe4P6qcOl9VPdr01jd6w/WqvKsOv80Fz3XnFR6g8iqf5RU7btG0FrMle8/HKzOsuB9R4XCy9v5C+J5FvQ1HUOl8/xsq4Fp9GfjwEDgH0u5oJml3m2WXXJD48cbrnEfwL7ovKdPujhMmXwif+A7uWoE0zwPCnYirwg7VzC8f+GC5KDpsfJSRdfLobrosvjRbQpctrLYYXbNQ1z3HwSm6y+O7kygTGD54CMuAr8suXJ7EpGzj/bOjGW9p+fwJF/e5jlyI8pRqjH5c2rzEZ/LJNzes/D2FmxY2XUXncmOKwhVb/boEUqOLiMsrfxbalf8Z1Y+uJ8pvGCDjIaobGZo7X0v9TEYtcxfO020TdfIuUjD50G87oNvpAOWTxFzkSsajBP169klYWytrdcatCFS8sUG/nz4nplB3tf7AGUcpQJhTo1EygZcbH5RePkGch50mC6xuJ1jEy759dxUmmrAtOhaES1BBv4Wabc="
    }
  },
  {
    "id": "personne-3",
    "name": "Dora",
    "theme": "sky-sun-full",
    "encrypted": {
      "salt": "kd8EPjNdbgj0wYHe38QEeA==",
      "iv": "3p9gpwd6zYvE3SmS",
      "data": "JplatTZPxzvqpatpH/RBsbpo+SY9CFw9ZHHbVRMRA4N5pVechliwOuOhGYokl59WKvU3LR1yEfKNsJ0y7ysRHlEDVZI8gXBa9Lna//VkEPYVL5R8WXA94fd2O1wEu5EAIRZU4G6Xe5kusHKl270Hw/WVg/teFHjDDl4JOlQVfcVDGT4nVWYqfkaDxl7lZvgByzPcVNZ+uvZTQoQ4HW/R0bdUpaUOkTVPjkdWnGt0yy/byFpiu1sj5jaLD3Wfwa0tS7GwpSdgkmYoRLIWW0K9Sctiz36wBxkwJcHb39eCjJv6MZA7SSeGflpguQAWPCkSgtH/ohsif9967qKORMV3ZTacPvRkLlWjKuaEWw4eOeJz5iGvD7zT6W9amiyCcwR/6zHItanP08X5FZ0sqCiZKtBdOoUbqHgmsYONoQV81INk0S3VwnVlgmDqz+ayuX9cMBC93IhO0hF2eRUZ3YOSRsxPa3JgugDT+IzUucWH1yb04disvuDsouRukuafvvk5Rn+HWpCE93eTWl/tmKKUK1CAF9dOsd6qgV95C6nisteb"
    }
  }
];

const CHERRY_SVG = `
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M25 26C26 17 31 11 38 8M25 26C22 18 17 13 11 11" stroke="#ffe4e6" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="17" cy="33" r="8.5" fill="#fb7185"/>
    <circle cx="33" cy="30" r="8" fill="#f43f5e"/>
    <circle cx="14.5" cy="30.5" r="2.2" fill="#ffe4e6" fill-opacity="0.7"/>
    <circle cx="30.5" cy="27.5" r="2" fill="#ffe4e6" fill-opacity="0.7"/>
  </svg>
`;

const profilesMount = document.getElementById('profilesMount');
const progressBar = document.getElementById('progressBar');
const enc = new TextEncoder();
const dec = new TextDecoder();

const fromB64 = (str) => Uint8Array.from(atob(str), (c) => c.charCodeAt(0));

async function decryptMessage(password, encrypted) {
  const salt = fromB64(encrypted.salt);
  const iv = fromB64(encrypted.iv);
  const data = fromB64(encrypted.data);

  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );

  const plainBuffer = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
  return dec.decode(plainBuffer);
}

function mountObliqueCherries(section) {
  const field = document.createElement('div');
  field.className = 'cherry-field';
  field.setAttribute('aria-hidden', 'true');

  const diagonals = [
    { startX: -8, startY: 58, endX: 52, endY: -8, count: 7, scale: 0.85 },
    { startX: 4, startY: 96, endX: 88, endY: 12, count: 11, scale: 1.05 },
    { startX: 28, startY: 108, endX: 106, endY: 28, count: 9, scale: 0.92 },
    { startX: -12, startY: 28, endX: 28, endY: -14, count: 5, scale: 0.78 }
  ];

  let idx = 0;
  diagonals.forEach((line) => {
    for (let i = 0; i < line.count; i++) {
      const t = line.count > 1 ? i / (line.count - 1) : 0;
      const item = document.createElement('div');
      item.className = 'cherry-item';

      const x = line.startX + (line.endX - line.startX) * t;
      const y = line.startY + (line.endY - line.startY) * t;

      item.style.left = `${x}%`;
      item.style.top = `${y}%`;
      item.style.setProperty('--cherry-scale', String(line.scale));
      item.style.animationDelay = `${(idx % 6) * 0.65}s`;
      item.style.animationDuration = `${5.8 + (idx % 4) * 1.1}s`;
      item.innerHTML = CHERRY_SVG;

      field.appendChild(item);
      idx++;
    }
  });

  section.prepend(field);
}

function renderProfilePages() {
  profilesMount.innerHTML = '';

  PROFILES.forEach((profile) => {
    const section = document.createElement('section');
    section.className = 'panel';
    section.id = profile.id;
    section.dataset.theme = profile.theme;

    section.innerHTML = `
      <button class="btn-back" type="button" aria-label="Retour">← Retour</button>

      <div class="inner reveal">
        <h2>${profile.name}</h2>

        <div class="glass-box">
          <div class="lock-view">
            <form class="pass-form" onsubmit="return false;">
              <input
                class="pass-input"
                type="password"
                autocomplete="off"
                placeholder="Mot de passe"
              />
              <p class="error-msg" aria-live="polite"></p>
            </form>
          </div>

          <div class="secret-view">
            <p class="message"></p>
          </div>
        </div>
      </div>
    `;

    if (profile.theme === 'cherry-full') {
      mountObliqueCherries(section);
    }

    const lockView = section.querySelector('.lock-view');
    const secretView = section.querySelector('.secret-view');
    const messageEl = section.querySelector('.message');
    const input = section.querySelector('.pass-input');
    const errorMsg = section.querySelector('.error-msg');
    const backBtn = section.querySelector('.btn-back');

    let attemptId = 0;

    input.addEventListener('input', async () => {
      const value = input.value;
      const currentAttempt = ++attemptId;
      errorMsg.textContent = '';

      if (!value) return;

      try {
        const plainText = await decryptMessage(value, profile.encrypted);
        if (currentAttempt !== attemptId) return;

        messageEl.textContent = plainText;
        input.value = '';
        lockView.classList.add('hidden');
        secretView.classList.add('open');
        section.classList.add('is-unlocked');
      } catch {
        // Mot de passe encore incomplet ou incorrect : on reste silencieux pendant la frappe
      }
    });

    backBtn.addEventListener('click', () => {
      attemptId++;
      errorMsg.textContent = '';
      input.value = '';
      messageEl.textContent = '';
      secretView.classList.remove('open');
      lockView.classList.remove('hidden');
      section.classList.remove('is-unlocked');
    });

    profilesMount.appendChild(section);
  });
}

function syncThemeOnScroll() {
  const panels = document.querySelectorAll('.panel');
  const viewportCenter = window.innerHeight * 0.45;

  panels.forEach((panel) => {
    const rect = panel.getBoundingClientRect();
    if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
      document.body.dataset.theme = panel.dataset.theme;
    }
  });

  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

function initReveals() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.15 }
  );

  reveals.forEach((el) => observer.observe(el));
}

renderProfilePages();
initReveals();
window.addEventListener('scroll', syncThemeOnScroll, { passive: true });
syncThemeOnScroll();