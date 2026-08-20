# NAVI / Copland OS - Personal Portfolio

Este é o meu portfólio pessoal web, desenvolvido como projeto acadêmico para demonstrar habilidades em desenvolvimento web básico, organização de código e utilização crítica de Inteligência Artificial Generativa.

O design do site foge dos padrões corporativos modernos e aposta em uma **estética retrô e analógica**, fortemente inspirada em interfaces de sistemas operacionais antigos, terminais de linha de comando, no Copland OS (do anime *Serial Experiments Lain*) e no jogo *Signalis*.

**Página publicada:** [https://arthurgeraldo.github.io/portfolio/](https://arthurgeraldo.github.io/portfolio/)

## Tecnologias Utilizadas

*   **HTML5:** Estruturação semântica dividida em seções (Início, Sobre, Projetos e Contato).
*   **CSS3:** Estilização responsiva utilizando CSS Grid, variáveis nativas (`:root`), efeitos de filtro de imagem, pseudo-elementos para scanlines (efeito monitor CRT) e transições.
*   **JavaScript:** Manipulação do DOM para criar a tela de "Boot" animada, efeito de *typewriter* no terminal, renderização de textura animada via `<canvas>` e rolagem suave (smooth scroll).
*   **GitHub Pages:** Hospedagem gratuita e CI/CD simples a partir da branch `master`.

## Funcionalidades de Destaque

1.  **Boot Sequence:** Ao carregar a página, um script JS simula uma tela de carregamento de um sistema operacional clássico, utilizando temporizadores (`setInterval`) para atualizar a barra de progresso antes de revelar o conteúdo principal.
2.  **Noise Canvas Background:** Um efeito de chuva de caracteres rolando no fundo. A opacidade foi ajustada para apenas 3%, funcionando como uma textura visual (ruído analógico) que não prejudica o contraste e a leitura.
3.  **UI Retro:** Design de janelas com bordas sólidas, paleta de cores de baixo contraste (cinza escuro e azul envelhecido) para simular monitores antigos.

## Sobre o Autor

**Arthur Geraldo Santos Silva**  

Estudante de Ciência da Computação na UNA, focado em Desenvolvimento Backend e Python. Entusiasta de Arch Linux e automação de processos.
