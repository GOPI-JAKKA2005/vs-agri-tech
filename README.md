# VS AGRI TECH Pvt. Ltd.

Modern React 18 + Vite PWA for VS AGRI TECH Pvt. Ltd. with a separate Express API workspace. The client includes public website pages, Firebase Authentication protected admin portal, Firestore content management, ImgBB image uploads, Cloudinary video uploads, and Vercel deployment configuration.

## Project Structure

```text
client/   React + Vite frontend
server/   Express API server
api/      Vercel serverless adapters
```

## Setup

```bash
npm install
```

Copy the env examples into real env files:

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

Fill `client/.env` with Firebase, ImgBB, Cloudinary, and client API values. Fill `server/.env` with API-only values such as `PORT` and `CORS_ORIGIN`.

The public site includes WhatsApp, Instagram, and chatbot quick actions. Update `company.whatsappNumber` and `company.instagramUrl` in `client/src/data/siteData.js` with the final business accounts.

Admin image uploads are compressed in the browser before ImgBB upload. Video uploads use Cloudinary optimized delivery URLs after upload.

## Scripts

- `npm run dev` starts the client and server together.
- `npm run dev:client` starts only the Vite client.
- `npm run dev:server` starts only the Express API server.
- `npm run build` creates the production client build in `client/dist`.
- `npm run preview` previews the production client build.
- `npm run lint` checks both workspaces.

## API

- `GET /api/health` returns API health status.
- `POST /api/chat` returns chatbot replies for product, crop, contact, and admin questions.

## Firebase

Deploy `firestore.rules` to enforce public reads for products, gallery, videos, and announcements while restricting admin writes to authenticated users whose `users/{uid}.role` is `admin`.
