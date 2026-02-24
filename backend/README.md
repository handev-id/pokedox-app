# Pokedox Backend

Express.js API dengan TypeScript dan MongoDB

## Setup

1. Install dependencies:

```bash
npm install
```

2. Buat file `.env` dari `.env.example`:

```bash
cp .env.example .env
```

3. Konfigurasi `.env` dengan database MongoDB Anda

4. Jalankan development server:

```bash
npm run dev
```

## Struktur Folder

```
backend/
├── src/
│   ├── config/         # Konfigurasi database dan aplikasi
│   ├── controllers/    # Controller untuk handle request
│   ├── models/         # Model MongoDB (Mongoose)
│   ├── routes/         # Definisi routes API
│   ├── middleware/     # Custom middleware
│   ├── services/       # Business logic layer
│   ├── utils/          # Utility functions dan constants
│   ├── app.ts          # Express app setup
│   └── server.ts       # Entry point aplikasi
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

## API Endpoints

### Health Check

- `GET /api/health` - Cek status API

### Users

- `GET /api/users` - Get semua users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user baru
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Scripts

- `npm run dev` - Jalankan development server dengan hot reload
- `npm run build` - Build untuk production
- `npm start` - Jalankan production server
- `npm run lint` - Lint code
- `npm run format` - Format code dengan Prettier
