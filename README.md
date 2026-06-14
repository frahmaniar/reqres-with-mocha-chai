# API Testing Project - Master Data Users (ReqRes API)

Project ini berisi API Testing untuk module Master Data Users menggunakan **Mocha + Chai + TypeScript**.

## Struktur Project

```
edts-api-test/
├── src/
│   ├── config/
│   │   └── index.ts          # Konfigurasi API (base URL, timeout, status codes)
│   ├── types/
│   │   └── index.ts          # TypeScript interfaces
│   ├── helpers/
│   │   └── index.ts          # Helper functions untuk generate test data
│   └── test/
│       └── users.test.ts     # Test cases untuk semua endpoint
├── dist/                     # Output compiled JavaScript
├── package.json
├── tsconfig.json
└── .mocharc.json
```

## API Endpoints yang Diuji

| Step | Method | Endpoint | Description |
|------|--------|----------|-------------|
| 1 | POST | /api/users | Create new user |
| 2 | GET | /api/users?page=2 | Get all users (paged) |
| 3 | PUT | /api/users/2 | Update user |
| 4 | GET | /api/users/2 | Get single user detail |
| 5 | DELETE | /api/users/2 | Delete user |

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Build Project

```bash
npm run build
```

### 3. Jalankan Tests

Tanpa API Key (beberapa test akan skip karena ReqRes memerlukan authentication):
```bash
npm test
```

Dengan API Key (untuk full test coverage):
```bash
REQRES_API_KEY=your_api_key_here npm test
```

## Mendapatkan API Key

ReqRes API sekarang memerlukan API key untuk authentication:

1. Kunjungi https://app.reqres.in/api-keys
2. Buat free API key
3. Set environment variable `REQRES_API_KEY`

## Test Coverage

### Step 1: POST /api/users - Create New User

**Positive Cases:**
- Create user dengan name dan job valid
- Create user dengan special characters
- Create user dengan data panjang

**Negative Cases:**
- Create user tanpa name
- Create user tanpa job
- Create user dengan request body kosong
- Create user dengan field tambahan yang tidak dikenal

### Step 2: GET /api/users?page=2 - Get All User Paged

**Positive Cases:**
- Return paginated list of users
- Validasi struktur data user
- Validasi pagination metadata

**Negative Cases:**
- Page yang tidak ada (empty data)
- Missing page parameter
- Invalid page parameter
- Negative page parameter

### Step 3: PUT /api/users/2 - Update User

**Positive Cases:**
- Update user dengan data valid
- Update user dengan partial data
- Update user dengan numeric job field

**Negative Cases:**
- Update user yang tidak ada
- Empty request body
- Invalid user id format
- Extremely long update data

### Step 4: GET /api/users/2 - View Detail Single User

**Positive Cases:**
- Return user details untuk id valid
- Validasi complete data structure
- Validasi support data

**Negative Cases:**
- User id yang tidak ada (404)
- Invalid user id format
- Zero user id
- Negative user id
- Very large user id

### Step 5: DELETE /api/users/2 - Delete User

**Positive Cases:**
- Delete user successfully
- Return no content dengan empty body
- Validasi response headers

**Negative Cases:**
- Delete user yang tidak ada
- Invalid id format
- Zero id
- Negative id
- Very large id

### E2E Integration Tests

- Full CRUD cycle: Create -> Read -> Update -> Delete
- Verifikasi user tidak ada setelah deletion

## Commands

```bash
# Build TypeScript to JavaScript
npm run build

# Run tests
npm test

# Run tests dengan watch mode
npm run test:watch

# Clean dist folder
npm run clean
```

## Catatan

- Semua test menggunakan **Chai** assertions untuk validasi response
- Timeout default adalah 30 detik per test
- API key dapat diset melalui environment variable `REQRES_API_KEY`
- Tanpa API key, beberapa test akan mengembalikan status 401 (Unauthorized)
