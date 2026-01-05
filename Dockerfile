# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias (evita conflictos de peer dependencies)
RUN npm install --legacy-peer-deps

# Copiar el resto del código
COPY . .

# Construir la aplicación (Vite genera /dist)
RUN npm run build

# Stage 2: Production
FROM nginx:alpine

# Copiar los archivos construidos desde el stage de build
COPY --from=builder /app/dist /usr/share/nginx/html

# Copiar configuración personalizada de nginx (React Router fix)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exponer el puerto
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

