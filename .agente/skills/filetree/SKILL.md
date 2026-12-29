#DESCRIÇÃO
Gere um arquivo tree do codigo base e salve isto no tree.md, confirme antes com o usuario se este é o script que deseja rodar.

#INSTRUÇÃO
Quando solicitado, gere o visual do arquivo tree da entrada do caodigo base e salve isto em `tree.md` na raiz do projeto.

1. Rode o script
    ```
    bash 
    node .agent/skills/filetree/generate-tree.js
    ```
2. Confirme para o usuario que `tree.md` foi criado e mostre o brief dos topicos criados (e.g., numeros de diretorios e arquivos encontrados).
3. Se o script falhar, fallback manual ouvindo o tree usando ferrementas disponiveis.