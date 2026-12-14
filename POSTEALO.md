# POSTEALO

POSTEALO es una versión personalizada de [Postiz](https://github.com/gitroomhq/postiz-app),
la herramienta de código abierto para programar publicaciones en redes sociales.

Creada por **Libre y Loco** (logo 4L).

## Licencia

Este proyecto es un fork de Postiz y, como Postiz, se distribuye bajo la licencia
**GNU AGPL-3.0** (ver `LICENSE`). Eso significa:

- El código de POSTEALO, con todos sus cambios, debe estar disponible públicamente
  para cualquiera que use la app a través de la web.
- Se conservan los avisos de copyright y la licencia originales de Postiz.
- "Postiz" es el nombre del proyecto original; POSTEALO no está afiliado a Postiz.

## Correr POSTEALO en tu Mac

Requisitos: [Docker Desktop](https://www.docker.com/products/docker-desktop/) abierto,
con al menos 8 GB de memoria asignada (Ajustes → Resources).

```bash
cd ~/Documents/PROYECTOS/POSTIZJC/postealo
docker compose -f docker-compose.yaml -f docker-compose.postealo.yaml up -d --build
```

La primera vez tarda (construye la app, 10–20 min). Después abre
**http://localhost:4007**, crea tu cuenta y conecta tus redes.

- Ver registros: `docker logs -f postealo`
- Apagar: `docker compose -f docker-compose.yaml -f docker-compose.postealo.yaml down`

Para conectar redes como X, LinkedIn o Facebook hay que crear una "app" de desarrollador
en cada red y poner sus claves en `docker-compose.yaml` (sección *Social Media API Settings*).
Guía oficial: https://docs.postiz.com/providers

## Cambiar la marca

Todo lo de la marca vive en la carpeta `postealo/`:

- `postealo/assets/logo-4l-original.png`: tu logo 4L en alta resolución.
- `postealo/assets/postealo-logo.png`: el logo que usa la app (512 px), más `favicon.ico` y versiones SVG.
- `postealo/rebrand.py`: aplica el nombre y los logos a toda la app.

Si cambias el logo, reemplaza los archivos de `postealo/assets/` (mismo nombre) y corre:

```bash
python3 postealo/rebrand.py
```

## Traer mejoras de Postiz

El repositorio original está configurado como remoto `upstream`:

```bash
git fetch upstream
git merge upstream/main
python3 postealo/rebrand.py   # vuelve a aplicar la marca a los textos nuevos
```

## Publicar en tu VPS

GitHub construye la imagen automáticamente en cada cambio de `main`
(`ghcr.io/libreyloco/postealo:latest`, ver `.github/workflows/postealo-image.yml`).
En el VPS (Ubuntu/Debian), con el dominio apuntando a la IP del VPS:

```bash
git clone https://github.com/LIBREYLOCO/postealo.git && cd postealo
bash deploy/install.sh postealo.tudominio.com
```

Para actualizar: `git pull && bash deploy/install.sh`.
