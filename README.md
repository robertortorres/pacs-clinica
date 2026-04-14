# PACS Clínica — OHIF v3 + Orthanc + Weasis

## Stack

| Serviço    | Função                                | Porta  |
|------------|---------------------------------------|--------|
| OHIF v3    | Visualizador web DICOM                | 3000   |
| Orthanc    | Servidor DICOM / PACS                 | 8042, 4242 |
| Weasis     | Viewer clínico com impressão avançada | 8080   |
| PostgreSQL | Banco de dados do Orthanc             | interno|
| Nginx      | Proxy reverso (porta 80)              | 80     |

---

## Pré-requisitos

- Docker ≥ 24
- Docker Compose v2
- 4 GB RAM mínimo recomendado

---

## Instalação

```bash
# 1. Clone ou copie os arquivos para o servidor
mkdir pacs-clinica && cd pacs-clinica

# 2. Configure as senhas
cp .env.example .env
nano .env   # Altere TODAS as senhas!

# 3. Edite o IP do servidor no app-config do OHIF
nano config/ohif/app-config.js
# Substitua SEU-IP pelo IP real do servidor

# 4. Suba os containers
docker compose up -d

# 5. Verifique se está tudo rodando
docker compose ps
```

---

## Acesso

| Interface       | URL                          | Usuário | Senha              |
|-----------------|------------------------------|---------|--------------------|
| OHIF Viewer     | http://SEU-IP:3000           | —       | —                  |
| Orthanc Web     | http://SEU-IP:8042           | admin   | (definida no .env) |
| Weasis          | http://SEU-IP:8080/weasis    | —       | —                  |
| Tudo via Nginx  | http://SEU-IP/               | —       | —                  |

---

## Configuração das máquinas de exame (DICOM)

Configure o envio automático nas modalidades (US, RX, TC, etc.):

- **AE Title:** CLINICA
- **IP:** IP do servidor
- **Porta:** 4242

---

## Impressão com Weasis

1. Acesse o Orthanc: `http://SEU-IP:8042`
2. Abra um estudo
3. Clique em **"Open in Weasis"**
4. No Weasis: `File → Print` para imprimir ou exportar em PDF

---

## Backup

Os dados ficam em volumes Docker:
- `pacs_orthanc_data` — imagens DICOM
- `pacs_postgres_data` — índice/banco

```bash
# Backup dos volumes
docker run --rm -v pacs_orthanc_data:/data -v $(pwd)/backup:/backup \
  alpine tar czf /backup/orthanc_$(date +%Y%m%d).tar.gz /data

docker run --rm -v pacs_postgres_data:/data -v $(pwd)/backup:/backup \
  alpine tar czf /backup/postgres_$(date +%Y%m%d).tar.gz /data
```

---

## Atualizar imagens

```bash
docker compose pull
docker compose up -d
```

---

## Logs

```bash
docker compose logs -f orthanc
docker compose logs -f ohif
docker compose logs -f weasis
```
