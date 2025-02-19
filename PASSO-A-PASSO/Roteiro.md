# Instalação de Dependências

//node ./sql/seed.js && eu tirei quando fui rodar o coverage pois estava dando problema no meu coverage isso é do packetjson, quando o seed tiver sem problemas eu coloco novamente

- __(Thalysson)__ Hove um problema na instalação do pacote Sharp no meu computador, na hora de executar o comando `npm run dev`, a versão miníma que o node deve estar é 20.3.0,ou seja, atualize ou mude de versão do node e vá
na parte de __Sharp Problem__ 

# Comandos do Git

- `git add . && git commit -m "Insira uma mensagem" && git push origin 0-insira-sua-branch` Adiciona, comita e envia alterações para a branch especificada;
- `git pull --no-commit --no-ff origin branch` Faz pull sem criar um commit automático ou fast-forward;
- `git config -e --config` COnfigurar o email e o usuário no vscode 

# Dockerfile

- `docker build -t plataforma-matematica-img .`;
- `docker build -t plataforma-matematica-img .`;
- `docker images`;
- `docker run -d -p 8080:8080 --name plantaforma-matematica-cont plataforma-matematica-img`

# Comandos Diversos

- `sudo kill -9 $(sudo lsof -t -i:3051)` &rarr; Derruba uma porta

## Para atualizar ou mudar de versão do node siga os seguintes passos:
- `curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash`;

```bash
export NVM_DIR="$([ -z "${XDG_CONFIG_HOME-}" ] && printf %s "${HOME}/.nvm" || printf %s "${XDG_CONFIG_HOME}/nvm")"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" # This loads nvm
```
- `nvm install 20.3.0`

## Sharp Problem

- `npm install --include=optional sharp && npm install --os=linux --cpu=x64 sharp`



 1059  docker compose up
 1060  sudo apt-get update~
 1061  sudo apt-get update
 1062  sudo apt-get install -y apt-transport-https ca-certificates curl gnupg
 1063  curl -fsSL https://pkgs.k8s.io/core:/stable:/v1.32/deb/Release.key | sudo gpg --dearmor -o /etc/apt/keyrings/kubernetes-apt-keyring.gpg
 1064  sudo chmod 644 /etc/apt/keyrings/kubernetes-apt-keyring.gpg # allow unprivileged APT programs to read this keyring~curl -fsSL https://pkgs.k8s.io/core:/stable:/v1.32/deb/Release.key | sudo gpg --dearmor -o /etc/apt/keyrings/kubernetes-apt-keyring.gpg
 1065  sudo chmod 644 /etc/apt/keyrings/kubernetes-apt-keyring.gpg # allow unprivileged APT programs to read this keyring
 1066  echo 'deb [signed-by=/etc/apt/keyrings/kubernetes-apt-keyring.gpg] https://pkgs.k8s.io/core:/stable:/v1.32/deb/ /' | sudo tee /etc/apt/sources.list.d/kubernetes.list
 1067  sudo chmod 644 /etc/apt/sources.list.d/kubernetes.list   
 1068  sudo apt-get update
 1069  sudo apt-get install -y kubectl
 1070  kubectl get nodes
 1071  ls
 1072  cd Desktop/
 1073  ls
 1074  cd ..
 1075  cd Documentos/
 1076  ls
 1077  git clone ssh://git@gitlab.fslab.dev:4241/arquitetura-de-software-2024/panela-arquivos.git
 1078  cd plataforma-matematica
 1079  docker compose up
 1080  docker compose up --build --force-recreate
 1081  history
