# x.509 Certificate Decoder — Free Online Tool

**x.509 Certificate Decoder.** Decode x.509 SSL/TLS certificates (PEM): issuer, subject, validity, SAN domains and SHA-256 fingerprint. 100% in your browser. No sign-up, no ads, 100% client-side.

🌐 **Demo en vivo / Live demo:** [miguelacm.es/tools/certificate-decoder](https://miguelacm.es/tools/certificate-decoder)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## ✨ Features

- **🔐 Full details:** Issuer, subject, validity, serial, signature algorithm and SAN domains.
- **🧾 SHA-256 fingerprint:** Get the certificate fingerprint for verification and pinning.
- **🔒 100% private:** Certificates are parsed locally with node-forge. Nothing is uploaded.

---

## 🚀 Quick start

```bash
git clone https://github.com/m-a-c-m/CertificateDecoder.git
cd CertificateDecoder
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables (optional)

```env
NEXT_PUBLIC_SITE_URL=https://miguelacm.es/tools/certificate-decoder
NEXT_PUBLIC_EMBED_URL=https://miguelacm.es/embed/certificate-decoder
```

---

## 📦 Embed on your website

```html
<iframe
  src="https://miguelacm.es/embed/certificate-decoder"
  width="100%"
  height="700"
  style="border:none;border-radius:12px;"
  title="x.509 Certificate Decoder — miguelacm.es"
  loading="lazy"
></iframe>
```

### Link with attribution (recommended for backlink)

```html
<a href="https://miguelacm.es/tools/certificate-decoder" target="_blank" rel="noopener">
  x.509 Certificate Decoder — free tool by MACM
</a>
```

> 💡 The link option generates a real backlink that benefits the project.

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) | 16 | React framework |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling |
| [react-icons](https://react-icons.github.io/react-icons/) | 5 | Icons |
| `node-forge` | — | Core logic |

---

## 📄 License

MIT © [Miguel Ángel Colorado Marin (MACM)](https://miguelacm.es)

Built with ❤️ by **[MACM](https://miguelacm.es)** — Full Stack Developer & Cybersecurity Specialist from Guadalajara, Spain.

- 🌐 Portfolio: [miguelacm.es](https://miguelacm.es)
- 💼 LinkedIn: [linkedin.com/in/macm](https://www.linkedin.com/in/macm/)
- 🐙 GitHub: [github.com/m-a-c-m](https://github.com/m-a-c-m)
