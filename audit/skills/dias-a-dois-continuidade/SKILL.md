---
name: dias-a-dois-continuidade
description: Operar o projeto Dias a Dois em estudo, aprovação, revisão, retomada, auditoria, integração e publicação, com checkpoints duráveis e critérios de encerramento verificáveis. Usar quando Miguel solicitar qualquer dessas operações no projeto.
---

# Continuidade e finalização — v0.1

Este skill executa o microprotocolo do projeto; não o substitui. A direção artística e as decisões de Miguel prevalecem. Consultar as fontes vigentes em cada sessão. Não utilizar memória como prova.

## Inicialização obrigatória
1. Ler README.md, audit/README.md e audit/approval-register.json em main e no ramo de trabalho indicado pela política vigente; consultar documentação pertinente do Drive e, para curadoria, inventário, XML de origem e direção artística. Registrar refs/SHAs. Não presumir que lote-02 ou lote-03 sejam branches.
2. Executar audit/check-finalization.mjs sobre cópias dos dois registros (ou aplicar a mesma lógica em leitura se Node indisponível). Resolver divergências documentais antes de promover; distinguir contagem de integração, implantação e homologação.
3. Selecionar o ponto de retomada pelo registro mais recente confirmado. Respeitar pausas explícitas. Não refazer aprovados.

## Três frentes independentes
- Curadoria: ler fonte integral, comparar literal e estruturalmente com XML; preservar autoria, títulos, metadados e mídias. Criar variante isolada e validar. Antes de apresentar, salvar HTML exato em armazenamento autorizado durável, recuperar bytes, recalcular SHA-256 e conferir que a prévia abre; registrar versão, hash, procedência, testes e limites. Não apresentar como fiel sem reconciliação literal; texto inviolável também nas demonstrações. Não utilizar imagem sintética como fotografia autêntica.
- Aprovação: identificar exatamente o artefato e versão aprovados, reabrir cópia durável e confirmar hash. Registrar aprovação e escopo imediatamente; ler de volta a gravação. Aprovação estética não homologa nem autoriza alterar texto, mídia, versão ou outra obra. Não pedir nova autorização de publicação já concedida.
- Integração e auditoria: preparar módulos isolados das versões aprovadas; respeitar lote de dez ou encerramento explícito. Não promover lote incompleto contrariando a política vigente. Ao atingir limite, executar a integração autorizada e tratar bloqueios separadamente; não iniciar novo lote ignorando a fila vencida. Validar fonte literal, hashes, escopo, regressões, comportamento integrado, acessibilidade e reversão. Conferir commit, workflow Pages concluído e site efetivamente renderizado; registrar cada evidência em separado. Não prometer publicação em caso de erro. Não inventar homologação. Ausência de capacidade para Safari/dispositivos físicos permanece pendência.

## Checkpoint em cada transição
Atualizar registro estruturado no ramo vigente após criação/arquivo, aprovação, portabilidade, teste, merge, Pages e auditoria. Ler de volta e conferir SHA/estado. Guardar: ID, versão, artefato autorizado e hash, fonte e ref, evidências, estado por etapa, último erro e tentativa, próxima ação exata. Não expor links privados, credenciais, rascunhos ou correspondência em novos arquivos públicos; manter arquivos privados no Drive. Se GitHub indisponível, preservar checkpoint privado no Drive; se ambos falharem, entregar checkpoint local verificável e explicitar ausência de persistência remota. Na retomada, reconciliar antes de gravar; nunca descartar aprovações ou recriar silenciosamente um HTML perdido.

## Tratamento de falhas
Tentar via conector e alternativa autorizada (ex.: leitura pública para material público), verificar retorno e evitar repetição cega. Se impeditivo persistir, registrar erro específico, itens afetados e evidência; continuar atividade independente compatível. Nunca contornar integridade ou governança para manter ritmo. Se o usuário exige correção antes de retomar, não iniciar novo estudo antes de cumprir condição; distinguir correção do fluxo e resolução do passivo. Uma falha na plataforma não autoriza presumir execução em segundo plano.

## Porta de encerramento
Antes da resposta final, perguntar operacionalmente: a entrega solicitada está realmente acessível? O último checkpoint foi relido? O próximo passo autorizado foi executado nesta interação, ou há impedimento específico? Após aprovação individual, entregar a próxima prévia validada na mesma interação quando autorizado e viável; anúncio, plano ou título isolado não é entrega. Não encerrar voluntariamente com trabalho executável pendente. Se limite técnico impedir conclusão, registrar a última transição confirmada, alternativa tentada, ponto de retomada e pendências sem dizer que continuará depois. Não declarar publicação por commit nem homologação por teste sintético. Ao encerrar sessão explicitamente, tentar concluir o lote autorizado, sem abrir novo estudo.

## Comandos
ATUALIZAR: reconciliar registros e fontes. AUDITAR: verificar sem alterações indevidas. RETOMAR: executar próxima ação do checkpoint. ESTUDO: entregar variante arquivada e validada. APROVADO: registrar versão, preparar lote e avançar conforme política. PUBLICAR: executar somente escopo autorizado e conferir publicação. SITUAÇÃO: informar estado verificado, distinguindo as três frentes. Em todo comando, registrar resultado e limitações.

O script de diagnóstico é auxiliar; não constitui autorização de publicação nem certificado de integridade. Não agendar tarefas, criar infraestrutura paga ou alterar permissões.
