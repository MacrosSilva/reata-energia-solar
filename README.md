<p align="center">
  <a href="https://reata-energia-solar.vercel.app"><img src="docs/banner.jpg" alt="Landing page da REATA no computador e no celular" width="860"></a>
</p>

<p align="center">
  <a href="https://reata-energia-solar.vercel.app"><b>Ver o site</b></a> ·
  <a href="#destaque">Destaque</a> ·
  <a href="#telas">Telas</a> ·
  <a href="#rodar-no-computador">Rodar</a> ·
  <a href="#estrutura">Estrutura</a>
</p>

# REATA Energia Solar

Landing page para uma empresa que fornece energia solar a outras empresas, sem que elas precisem instalar uma usina.
A página explica o modelo, mostra uma simulação de economia e leva ao pedido de contato.

> Números, simulação e depoimento são **fictícios**, só para demonstração.

## Destaque

O painel solar se abre camada por camada conforme a página rola. É feito só com CSS 3D e JavaScript, sem biblioteca.

<p align="center">
  <img src="docs/painel-solar.gif" alt="Painel solar se separando em moldura, vidro, encapsulante, células e backsheet" width="800">
</p>

## O que tem na página

- **Abertura em vídeo** com o nascer do sol sobre as placas.
- **Como funciona** em quatro passos, do sol até a conta.
- **Simulação de economia** comparando a conta convencional com o contrato.
- **Números animados**, que contam quando aparecem na tela.
- **Layout adaptado** para computador, tablet e celular.

## Telas

<table>
  <tr>
    <td width="50%"><img src="docs/como-funciona.jpg" alt="Quatro passos de como funciona"><br><b>Como funciona</b></td>
    <td width="50%"><img src="docs/economia.jpg" alt="Simulação fictícia com economia de 15%"><br><b>Economia</b></td>
  </tr>
</table>

<p align="center">
  <img src="docs/celular-inicio.jpg" alt="Início no celular" width="230">
  &nbsp;&nbsp;
  <img src="docs/celular-como-funciona.jpg" alt="Como funciona no celular" width="230">
  &nbsp;&nbsp;
  <img src="docs/celular-painel.jpg" alt="Painel aberto em camadas no celular" width="230">
</p>

## Rodar no computador

Não há nada para instalar: abra o `index.html` no navegador. Se preferir um servidor local:

```bash
python -m http.server 8000   # http://localhost:8000
```

## Estrutura

| Arquivo | O quê |
| --- | --- |
| `index.html` | Conteúdo da página |
| `css/style.css` | Visual, animações e adaptação para celular |
| `js/script.js` | Menu, contadores, partículas e entrada das seções |
| `js/panel-explode.js` | Painel solar que se abre com a rolagem |
| `img/` | Vídeo e imagem da abertura |
| `docs/` | Imagens deste README |

Feito com HTML, CSS e JavaScript puros. Hospedado na [Vercel](https://vercel.com), que publica a cada push na `master`.

## Antes de usar com clientes reais

- [ ] Trocar números, simulação e depoimento por dados reais
- [ ] Colocar os links de WhatsApp e Instagram no rodapé
- [ ] Trocar o e-mail de contato (`contato@reata.example` é fictício)
