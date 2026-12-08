# Validação técnica da Apex Performance

Base: `dcff2cd` (main). Validação local antes/depois no Node.js 24.22.3, npm 11.21.3 e Chromium 158.0.8127.0, contra o build de produção local.

| Verificação | Base | Branch de saneamento |
|---|---:|---:|
| Instalação a partir do lockfile, ESLint, TypeScript, build | Passaram | Passaram |
| Playwright: teclado/foco; toque e overflow a 320 px; formulário; avisos visíveis; menu em altura curta | 2/5: teclado e toque passaram | 5/5 |
| `npm audit --json` | 13 entradas: 2 críticas, 4 altas, 7 moderadas | 0 entradas no registro consultado |

O teste do formulário não enviou mensagem nem acessou o WhatsApp: chamadas externas foram bloqueadas pelo navegador de teste. Navegador real de dispositivo, app WhatsApp e leitores de tela não foram avaliados; a cobertura é funcional automatizada em Chromium. O site continua sem destinatário de WhatsApp e sem cadastro, persistência ou envio de dados pessoais. O mapa continua ilustrativo, com carregamento tardio e sem referrer.

Em ensaio local a 768 px, DPR 1, as duas imagens do comparador passaram de **132.644 B** para **35.800 B** somados (Resource Timing, corpos codificados), usando o candidato de 750 px em vez de 1920 px em um controle de 702 px. Esse resultado vale para essa viewport e configuração do otimizador; não é uma métrica de produção ou de Core Web Vitals.

## Causas e correções

- O formulário anterior aceitava texto pessoal e o colocava na URL de um popup externo. Agora aceita somente opções fictícias, disponibiliza uma prévia local e exige uma ação separada para abrir a URL sem destinatário.
- O aviso dos indicadores estava oculto visualmente, e a marcação explícita dos depoimentos ficava abaixo dos depoimentos. Os dois avisos passaram a anteceder os exemplos.
- O painel mobile podia ocupar mais que a tela sem rolagem própria, enquanto o corpo da página estava bloqueado. Agora o painel rola internamente, e Escape devolve o foco.
- O comparador já funcionava por teclado e toque; preservamos o controle nativo e adicionamos instrução de teclado e tamanhos de imagem alinhados à largura do contêiner. O favicon vazio foi preenchido a partir das formas e cores do símbolo existente.
- Atualizamos Next.js e a configuração de ESLint do Next de 16.3.3 para 16.5.1; corrigimos o lockfile sem força, incluindo `cross-spawn` 7.1.2, `minimatch` 11.0.12 e outras dependências transitivas sinalizadas.
- O workflow `Quality` executa lint, TypeScript, build, Playwright em Chromium e auditoria npm com bloqueio para alta/crítica. O resultado local não substitui o resultado do GitHub Actions nem altera o site publicado.

Referências: [Next.js Image](https://nextjs.org/docs/app/api-reference/components/image), [Playwright CI](https://playwright.dev/docs/ci), [aviso de Next.js](https://github.com/advisories/GHSA-2464-fhr4-w9xw), [aviso de cross-spawn](https://github.com/advisories/GHSA-w3gc-668g-rf8f) e [aviso de minimatch](https://github.com/advisories/GHSA-c859-jr93-m5j4).
