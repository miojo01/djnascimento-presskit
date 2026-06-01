# 🎧 DJ Nascimento | Official EPK (Electronic Press Kit)

![Next.js](https://img.shields.io/badge/next.js-%23000000.svg?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)

Um Electronic Press Kit (EPK) imersivo, cinematográfico e de alta performance desenvolvido para o **DJ e Produtor Musical Pedro Nascimento**. O projeto foi desenhado para transmitir a autoridade do artista na cena do Mega Funk, oferecendo uma experiência de navegação premium, fluida e com estética de aplicativo nativo.

> **Visualizar o Projeto Online:** [🔗 Insira o link da Vercel aqui]

---

## ✨ Destaques e Features (O "Estado de Flow")

Este projeto foca em uma arquitetura de UI contínua ("estado de flow"), evitando a sensação de páginas empilhadas e criando um ecossistema imersivo em cada seção:

*   **Cinematic 3D Hero:** Fundo em WebGL (Canvas) integrado com animações e efeitos de hover, trazendo uma introdução de alto impacto com carregamento otimizado (Preload & Fade in).
*   **Gestão de Vídeos via Cloudinary:** Galeria de vídeos interativa rodando de forma nativa. Otimização de custos de *bandwidth* (transferência de dados) hospedando os arquivos `.mp4` originais na nuvem.
*   **Video Lightbox & Carrossel Híbrido:** Vitrine de vídeos empilhados que se expande para um carrossel horizontal contido, mantendo o layout limpo.
*   **Floating Navigation Magnética:** Barra lateral de navegação com âncoras dinâmicas, *smooth scrolling* nativo e efeitos de hover magnéticos.
*   **Coreografia de Animações:** Uso intensivo do `staggerChildren` e filtros de `blur` (Framer Motion) para criar entradas de texto e cards que "nascem" suavemente da tela.
*   **Otimização de Imagens (Next.js Image):** Conversão automática para WebP e redimensionamento nativo para garantir carregamento instantâneo.

---

## 🛠️ Tecnologias Utilizadas

*   **Framework:** [Next.js](https://nextjs.org/) (App Router)
*   **Biblioteca UI:** [React](https://reactjs.org/)
*   **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
*   **Animações 2D/UI:** [Framer Motion](https://www.framer.com/motion/)
*   **Renderização 3D:** Three.js / React Three Fiber
*   **Ícones:** [React Icons](https://react-icons.github.io/react-icons/)
*   **Hospedagem de Mídia:** [Cloudinary](https://cloudinary.com/) (Vídeos)
*   **Deploy:** [Vercel](https://vercel.com/)