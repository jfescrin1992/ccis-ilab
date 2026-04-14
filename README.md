# Database Setup Guide

This project uses **Prisma** with **SQLite** for local data storage and **Firebase** for cloud features (Authentication, Firestore, and Storage).

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (comes with Node.js)

## Local Setup Steps

### 1. Install Dependencies

Run the following command in the root directory to install all necessary packages, including Prisma:

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory (or copy from `.env.example`):

```bash
cp .env.example .env
```

Ensure the `DATABASE_URL` is set correctly for SQLite:

```env
DATABASE_URL="file:./prisma/dev.db"
```

### 3. Initialize the Database

Synchronize your database with the Prisma schema. This will create the `prisma/dev.db` file and set up all tables:

```bash
npx prisma db push
```

### 4. Generate Prisma Client

Generate the TypeScript client to interact with your database:

```bash
npx prisma generate
```

### 5. Start the Development Server

Run the full-stack application (Express + Vite):

```bash
npm run dev
```

The server will be available at `http://localhost:3000`.

## Database Management

### Prisma Studio

To view and edit your data in a visual interface, run:

```bash
npx prisma studio
```

This will open a web-based editor at `http://localhost:5555`.

### Modifying the Schema

If you need to change the database structure:
1. Edit `prisma/schema.prisma`.
2. Run `npx prisma db push` to apply changes to your local database.
3. Run `npx prisma generate` to update the TypeScript types.

## Firebase Integration

While the local database handles structured application data, Firebase is still used for:
- **Authentication:** User login and roles.
- **Storage:** Verification images and equipment photos.
- **Firestore:** Real-time sync for specific features (if still configured).

Ensure your `firebase-applet-config.json` is populated with valid credentials for these features to work correctly.
