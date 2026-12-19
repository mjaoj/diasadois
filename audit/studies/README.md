# Dias a Dois — registro verificável dos estudos

**Vigência:** 19/12/2026. Complementa o [protocolo geral](../README.md), o [registro das decisões](../approval-register.json), o [controle de continuidade](../continuity-control.md) e o **Prompt mestre operacional v1.3** (documento privado do Drive). Não altera aprovações anteriores nem publica estudos.

## Falha corrigida e regra

O caso *Sebastião* mostrou que **um hash em um documento não demonstra que o arquivo está disponível**, e que **um hash de imagem não demonstra que a imagem foi associada à obra correta**. A falta do arquivo levou a uma reconstrução que não era a variante original; a fotografia mapeada pelo inventário, embora identificável, foi posteriormente rejeitada pelo autor. A fonte histórica, a imagem apresentada, a composição e a autorização são verificações distintas.

Cada novo estudo e **cada revisão** deve ter:
1. **Identidade imutável:** ID da obra, versão, arquivo HTML completo, SHA-256, tamanho, data, ancestral/revisão. Nunca substituir o arquivo antigo por outro de mesmo nome.
2. **Conteúdo e mídia:** cotejo literal do texto com Atom/Takeout, contagem e estrutura; por mídia, procedência, hash, dimensão, localização na obra e inspeção **visual**. Confirmar com Miguel qualquer associação ambígua. Preservar fotografias contestadas e registrar a correção sem reescrever o histórico do inventário.
3. **Arquivo privado efetivamente recuperável:** depositar o HTML **e cada mídia** na Library privada; **ler de volta** os bytes e comparar SHA-256 e tamanho. **Antes de apresentar como estudo preservado ou candidato à aprovação**, guardar segunda cópia independente no Drive ou armazenamento offline e conferir sua leitura e hash. Caso a segunda cópia falhe, rotular somente como rascunho/recuperação, sem presumir arquivamento concluído. Indicar separadamente o estado de cada cópia.
4. **Registro público sem exposição privada:** preencher [manifest.json](manifest.json) com metadados, versões e verificações; atualizar **no mesmo ciclo** `approval-register.json` e `continuity-control.md`. Não colocar HTMLs privados, conteúdo não autorizado, IDs de acesso ou URLs privadas no repositório público.
5. **Porta de apresentação:** conferir duas cópias independentes do HTML e de cada mídia; verificar o arquivo arquivado, disponibilizar **a mesma versão** (hash), apresentar a fotografia *da própria obra*, informar testes efetivamente executados e limites. Imagens ilustrativas/busca não podem representar a fotografia autêntica.
6. **Porta de aprovação:** aprovação individual inequívoca de Miguel **para aquela variante e hash**, registrada com data e escopo. Correção de foto ou pedido «continue» não aprova composição nem autoriza publicação.
7. **Porta de integração:** conferir aprovação/hash, duas cópias independentes verificadas, integralidade e associação das mídias, auditoria funcional e autorização de publicar. A implantação e a URL pública são verificadas separadamente. O script valida registros, **não** substitui prova de teste humano nem publica.

Quando a origem ou uma versão arquivada não puder ser recuperada, marcar **recuperação bloqueada**. É possível elaborar uma variante diferente, mas ela não substitui o estudo desaparecido nem herda aprovação. Conservar divergências, versões rejeitadas e o histórico.

## Controle automático (somente leitura)

Executar na raiz do repositório (Node.js, sem dependências):

```sh
node audit/check-study-archive.mjs
node audit/check-study-archive.mjs --list-pending
node audit/check-study-archive.mjs --id p-4907349557938095065 --variant estudo-01-contracampo-foto-corrigida --gate review --verify-html "/CAMINHO/PRIVADO/Sebastiao-Estudo-01-Contracampo-foto-corrigida.html" --verify-media "/CAMINHO/PRIVADO/16.webp"
node audit/check-study-archive.mjs --id p-4907349557938095065 --variant estudo-01-contracampo-foto-corrigida --gate integrate
```

O último comando **deve falhar** enquanto não existirem aprovação explícita, segunda cópia independente e homologação funcional. Um `--gate review` exige duas cópias independentes dos arquivos, mas não é homologação nem aprovação estética. A passagem no validador exige evidência humana e verificações no navegador para cada etapa. O relatório simples **não prova a recuperação** de arquivos de estudos antigos.

**Situação em 19/12/2026:** *Sebastião* tem original e versão corrigida, cada HTML com duas cópias recuperadas e a nova fotografia fornecida pelo titular em ambas; *Madeira* e *Felippa* têm HTMLs aprovados recuperados, com duas cópias confirmadas, mas a associação de suas mídias incorporadas ainda requer conciliação; *Descendo — Miradouros* conserva o hash e a aprovação, mas não foi localizado nas fontes privadas acessíveis nesta rodada e não é apresentado como recuperado. Nenhuma composição foi integrada ou publicada por essa auditoria.

## Situação herdada e tratamento do legado

O registro de aprovações abrange as 170 publicações; **não** se deve criar automaticamente variantes fictícias para todas elas. Os estudos comprovados permanecem identificados com suas evidências. Para cada estudo histórico, reconciliar separadamente o arquivo físico e o respectivo hash, preservando versões aprovadas, rejeitadas e provisórias. A [linha de base de 19/12](baseline-2026-12-19.md) identifica lacunas sem tratá-las como perdas comprovadas.

O registro de artefatos começa com as versões efetivamente recuperadas de *Sebastião* e deve crescer **por evidência**, não por inferência. Os demais arquivos permanecem sujeitos à verificação individual antes de receberem estado de cópia comprovada.
