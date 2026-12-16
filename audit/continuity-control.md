# Controle de finalização — 16/12/2026

Correção operacional solicitada por Miguel antes da retomada dos estudos. Skill em audit/skills/dias-a-dois-continuidade/SKILL.md; diagnóstico sem escrita em audit/check-finalization.mjs. Não altera a direção artística, a regra absoluta de integridade textual nem a política de lotes.

Leitura inicial: main b4edd8b733a5529330efe0fec2d73c16d830b28e; trabalho 82fc244f8232ed9112341b0e003876edc5aa565c. 30 integrações registradas em main e 32 no ramo de trabalho (divergência Joana Isabel e Au Tour de Ma Chambre; conferir evidências históricas antes de conciliar). 27 novas aprovações não integradas: lote 01 10 (4 portabilidades preparadas); lote 02 10; lote 03 7, mais Jukebox em revisão. Não Sou Eu: recuperação de HTML exato bloqueada; Primeira Viagem: divergência documental; Era O Sedutor e Dois: comparação literal XML pendente; Jukebox: recuperação do candidato bloqueada. Estados são registros, não novos testes dos arquivos. Nenhuma obra promovida.

Teste do algoritmo de diagnóstico: lote vencido sem publicar — passou; hash ausente bloqueia — passou; divergência main/trabalho — passou; duplicação detectada — passou; revisão não conta aprovação — passou; bloqueio documental preservado — passou; port preparado não é integração — passou. Aplicado aos dois registros vigentes; identificou 2 divergências e 27 pendências. Não prova funcionamento integrado do site.

Próxima ação: verificar evidências históricas das duas composições, recuperar artefatos exatos e fonte XML, avançar portabilidade autorizada nos lotes 01 e 02 sem promover versões incompletas. Não retomar novos estudos enquanto a condição expressa de correção operacional não for satisfeita. Instalação nativa do skill não realizada por este registro.

## Suspensão operacional — 16/12/2026

Miguel determinou não utilizar o skill Dias a Dois — Continuidade para a execução do projeto. Preservar seu código e evidências no histórico; não invocar o procedimento como mecanismo obrigatório. A execução retorna aos registros vigentes e ao protocolo de auditoria. A suspensão não revoga aprovações, a regra de inviolabilidade textual ou a necessidade de homologar lotes. Este registro não desativa uma instalação nativa na interface do ChatGPT.

Fonte canônica recuperada: Biblioteca, Dias-a-Dois-Takeout.zip, SHA-256 `a7ce7771a64ec73fd4390f3aebaf25df655ced754a17337318692bf11b9fe4fe`; `Takeout/Blogger/Blogs/Dias a Dois/feed.atom`, SHA-256 `5b3f8012b458aeaea25cf40bccf4c3b5851e6f89ad9cc8154b040622f1315a2c`, idêntico ao membro da exportação integral `takeout-20261210T194348Z-1-001.zip`. Nenhum arquivo privado da exportação enviado ao repositório.

## Retomada operacional do lote 01-A — 16/12/2026

Por autorização expressa de Miguel, homologar as nove obras com portabilidades existentes independentemente de Escrita (01-B, retenção exclusivamente documental, aprovação estética mantida). Não voltar a executar o skill suspenso. Evidências: 45/45 testes integrados de montagem e responsividade (run 49837382755), mídia e interações complementares (49839902262, falha do procedimento de acesso ao painel identificada), modo global de leitura 9/9 (49863592340), auditoria axe em Chromium/WebKit 18/18 combinações executadas (49863822854: zero violações automatizadas, zero overflow, oito falhas de salto de foco nas mesmas quatro obras; contraste e autoplay em revisão manual). Corrigidas Primeiras Impressões, Últimas Impressões, Janela e Doentes; commits 6635c99, c4957bf, 53b49a0, 6c1811a. Revalidação 49865603783, head 2a4f622c6605c9de652fa21796c3543758613e29; aguardar resultado verificável antes de declarar aceite. Não equivale a verificação física Safari/VoiceOver ou zoom nativo. Main permanece com 32 composições integradas; não promover até satisfazer os requisitos de auditoria. A fonte externa Martini indisponível permanece vinculada, com fallback funcional. Não repetir avaliações estéticas ou testes já aprovados sem regressão relevante.

## Deriva — requisito reafirmado em 16/12/2026

Miguel: a landing page NÃO DEVE SER FIXA; cada entrada na raiz deve abrir um post aleatório. A raiz sem hash permanece sem hash após a seleção inicial, para permitir novo sorteio ao recarregar/entrar novamente; uma seleção aleatória independente pode ocasionalmente repetir uma obra. Links com hash continuam determinísticos; Home autônoma em home.html, acessível pela marca. Não transformar nenhuma obra em entrada fixa. Motor idêntico na main e no candidato 7f979fd. Teste unitário com catálogo real: 170/170 possibilidades e 170/170 rotas diretas, marca Home confirmada; teste em navegador publicado ainda pendente. Regressão em audit/deriva-routing-test.mjs.

### Esclarecimento — catálogo integral e expansível

Miguel esclarece: todas as publicações do catálogo, inclusive as que forem acrescentadas posteriormente, devem participar automaticamente do sorteio da Deriva. O total de 170 descreve apenas o acervo atual; não é limite, lista fixa ou filtro por homologação gráfica. Seleção uniforme sobre o catálogo vigente, excluídos rascunhos e materiais não publicados. Teste de regressão usa o comprimento dinâmico do catálogo e verifica unicidade dos IDs. Ensaio unitário atual: {"total":170,"random":170,"direct":170}; expansão sintética em memória: {"total":172,"random":172,"direct":172}. Nenhuma obra fictícia foi gravada ou publicada.

## Migração integral de fotografias — determinação de Miguel, 16/12/2026

Todas as fotografias das publicações do Dias a Dois, incluindo imagens interativas, devem ser importadas para hospedagem no site novo. Nenhuma pode depender operacionalmente do Blogger, que será desativado futuramente. URL histórica permanece como metadado de procedência, não como única fonte de visualização. Preservar bytes, hashes, vínculo com a publicação e resolução disponível; identificar duplicatas e variantes. Não inventar substitutos para originais inacessíveis, não expor rascunhos/arquivos privados, distinguir fotografias do acervo de arte/mapas de terceiros e documentar direitos quando necessário. A regra anterior de manter fotografias apenas como vínculos externos fica superada pela nova determinação; não presumir autorização de terceiros. Não desativar o Blogger nesta etapa: exigir conciliação integral, teste independente sem chamadas ao Blogger e autorização expressa para desativação. Inventário inicial audit/photography-migration-pending.json: 16 URLs anteriormente external-only e cinco HTTP 404 históricas; verificar sobreposição/variantes e número efetivo. Flowers For Me não consta como importada. Os registros existentes de disponibilidade e proveniência são preservados.

### Decisão sobre HTTP 404 — 16/12/2026

Miguel autorizou ignorar os cinco HTTP 404 para prosseguir. Preservar URL, tentativas e indicação de indisponibilidade como lacuna documental; não bloquear lotes ou inventar substitutos. Run 49872338567: 16/21 referências decodificadas integralmente, 5/21 retornaram 404 nas variantes testadas. Decodificação remota não equivale a importação. Priorizar a incorporação das 16 recuperáveis e uso local. Não desativar Blogger nesta etapa.

### Titularidade e autorização de migração — 16/12/2026

Miguel declara manter o copyright de todo o acervo e determina não reabrir a análise de direitos a cada imagem. A declaração autoriza a incorporação integral dos materiais anteriormente publicados, incluindo fotografias, capas, mapas e recortes. Supera a retenção anterior por dúvida de direitos; não constitui perícia jurídica independente. Preservar proveniência, bytes, hashes e exclusão de materiais privados/rascunhos. 16/16 imagens recuperadas por hash e preservadas no ZIP privado do Drive (run 49875071534); cinco HTTP 404 documentados e não impeditivos. Importação ao candidato de publicação é etapa separada.

### Dispensa do ensaio Orca — 16/12/2026

Miguel determina expressamente ignorar o Orca e prosseguir. O leitor de tela Orca deixa de ser condição impeditiva de promoção; não declarar como aprovado o teste inconclusivo nem equivalência com VoiceOver. Mantêm-se evidências anteriores de acessibilidade automatizada, teclado, foco, contraste, zoom, reflow e demais critérios aplicáveis. Preservar composição visual originalmente aprovada; não incorporar correções experimentais de títulos não homologadas. A dispensa é específica do Orca, não uma dispensa geral de acessibilidade.
