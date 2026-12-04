# WantItBox Web — consulta
Site estático independente da versão local V0.3. Não contém servidor Python, extensão, credenciais de servidor ou funções de atualização dos dados.

## Publicar
Crie um repositório separado, por exemplo `WantItBox-Web`. Envie os arquivos e pastas deste diretório para a raiz da branch `main`. Em Settings → Pages, selecione Deploy from a branch, `main`, `/ (root)` e Save. Utilize a URL fornecida pelo GitHub.

## Atualizar resultados
Após validar e salvar o ranking na V0.3 local, copie SOMENTE `data/ranking.json` da pasta local para o mesmo caminho no repositório Web, substituindo o arquivo existente e efetuando commit. Aguarde o deploy do Pages. A página lê o JSON publicado a cada abertura; recarregue para consultar novos resultados.

O JSON incluído neste pacote é o original de 03/12/2026, não o arquivo atualizado posteriormente no computador do administrador. Substitua antes da primeira publicação.

## Privacidade
GitHub Pages normalmente é público, inclusive quando o repositório é privado, dependendo do plano/configuração. Não publique informações confidenciais nem dados cuja redistribuição não esteja autorizada. Para acesso exclusivo dos sócios, use hospedagem com autenticação real; a senha desta versão é apenas uma barreira visual no navegador e não protege os arquivos públicos. A tela de entrada é exibida a cada carregamento.

## Teste local opcional
Na pasta do site, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000. Não é necessário executar servidor Python no GitHub Pages.
