# AstraVentura Notifications API

Microservicio independiente diseñado para procesar el envío de correos electrónicos y notificaciones de la aplicación AstraVentura.
Construido utilizando Node.js, TypeScript, Express y Nodemailer.

## Funcionalidades Actuales
*   API RESTful para el envío dinámico de correos.
*   Conexión a servidores SMTP (SendGrid, Outlook, Gmail, etc).
*   Cuenta de pruebas Ethereal generada automáticamente (si no hay credenciales).

## 1. Instalación

1. Clona este repositorio localmente:
   ```bash
   git clone https://github.com/ErickPk/Notifications_API.git
   ```

2. Entra a la carpeta del proyecto e instala las dependencias:
   ```bash
   cd Notifications_API
   npm install
   ```

## 2. Configuración (Variables de Entorno)

El proyecto utiliza variables de entorno para no exponer contraseñas en el código público. 
Debes crear un archivo llamado `.env` en la raíz de este proyecto.

Puedes usar este archivo de base (copia y pega en tu `.env` nuevo):

```env
PORT=3000

# Configuraciones de Correo (Ejemplo usandolo con SendGrid o Mailgun)
# SMTP_HOST=smtp.sendgrid.net
# SMTP_PORT=587
# SMTP_USER=apikey
# SMTP_PASS=tus_credenciales
# EMAIL_FROM="AstraVentura" <no-reply@tu-dominio.com>
```

> **Nota para el desarrollador:** Si el archivo `.env` no tiene las credenciales `SMTP_` definidas o si están vacías, el servicio usará automáticamente "Ethereal" (un servidor falso para pruebas locales) y te devolverá la URL pública para previsualizar el correo enviado en la terminal.

## 3. Uso y Desarrollo Local

Para correr el proyecto en tu computadora en modo desarrollo (se reinicia solo al guardar cambios):
```bash
npm run dev
```

Para construir el proyecto (compilar TypeScript a JavaScript puro) y ejecutarlo para producción:
```bash
npm run build
npm start
```

## 4. Pruebas de Funcionamiento

Cuando el servidor esté corriendo (usualmente en `http://localhost:3000`), puedes enviarle solicitudes POST al endpoint `/api/notifications/email`.

Ejemplo de JSON para la solicitud:
```json
{
  "to": "correo_destino@usuario.com",
  "subject": "Título del Correo",
  "body": "Cuerpo o mensaje del correo en texto plano o HTML."
}
```
