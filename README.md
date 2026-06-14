# API Testing Project - Master Data Users (ReqRes API)

This project contains API Testing for the Master Data Users module using **Mocha + Chai + TypeScript**.

## Project Structure

```
edts-api-test/
├── src/
│   ├── config/
│   │   └── index.ts              # API configuration (base URL, timeout, status codes)
│   ├── types/
│   │   └── index.ts              # TypeScript interfaces
│   ├── helpers/
│   │   ├── index.ts              # Helper exports
│   │   ├── assertions.ts          # Custom assertion helpers
│   │   └── response-parser.ts   # Response wrapper utilities
│   └── test/
│       ├── base.ts                # Shared chai setup & apiRequest
│       ├── e2e/
│       │   └── user-lifecycle.test.ts   # E2E CRUD tests
│       └── endpoints/
│           ├── post-users.test.ts     # POST /api/users
│           ├── get-users.test.ts      # GET /api/users?page=2
│           ├── put-users.test.ts      # PUT /api/users/2
│           ├── get-user-detail.test.ts # GET /api/users/2
│           └── delete-users.test.ts   # DELETE /api/users/2
├── reports/
│   ├── README.md                  # Reports documentation
│   ├── allure-results/            # Allure raw results
│   └── allure-report/             # Allure HTML report
├── dist/                          # Compiled JavaScript output
├── package.json
├── tsconfig.json
└── .mocharc.json
```

## API Endpoints Tested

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

### 3. Run Tests

Without API Key (some tests will skip due to ReqRes requiring authentication):
```bash
npm test
```

With API Key (for full test coverage):
```bash
REQRES_API_KEY=your_api_key_here npm test
```

## Getting API Key

ReqRes API now requires an API key for authentication:

1. Visit https://app.reqres.in/api-keys
2. Create a free API key
3. Set the `REQRES_API_KEY` environment variable

### Environment Configuration

Create a `.env` file in the project root with the following variables:

```env
# ReqRes API Key (get from https://app.reqres.in/api-keys)
REQRES_API_KEY=your_api_key_here

# API Configuration
BASE_URL=https://reqres.in/api
```

| Variable | Description | Default |
|----------|-------------|---------|
| `REQRES_API_KEY` | Your ReqRes API key | - |
| `BASE_URL` | API base URL | https://reqres.in/api |

## Test Coverage

### Step 1: POST /api/users - Create New User

**Positive Cases:**
- Create user with valid name and job
- Create user with special characters
- Create user with long data

**Negative Cases:**
- Create user without name
- Create user without job
- Create user with empty request body
- Create user with unknown fields

### Step 2: GET /api/users?page=2 - Get All User Paged

**Positive Cases:**
- Return paginated list of users
- Validate user data structure
- Validate pagination metadata

**Negative Cases:**
- Non-existent page (empty data)
- Missing page parameter
- Invalid page parameter
- Negative page parameter

### Step 3: PUT /api/users/2 - Update User

**Positive Cases:**
- Update user with valid data
- Update user with partial data
- Update user with numeric job field

**Negative Cases:**
- Update non-existent user
- Empty request body
- Invalid user id format
- Extremely long update data

### Step 4: GET /api/users/2 - View Detail Single User

**Positive Cases:**
- Return user details for valid id
- Validate complete data structure
- Validate support data

**Negative Cases:**
- Non-existent user id (404)
- Invalid user id format
- Zero user id
- Negative user id
- Very large user id

### Step 5: DELETE /api/users/2 - Delete User

**Positive Cases:**
- Delete user successfully
- Return no content with empty body
- Validate response headers

**Negative Cases:**
- Delete non-existent user
- Invalid id format
- Zero id
- Negative id
- Very large id

### E2E Integration Tests

- Full CRUD cycle: Create -> Read -> Update -> Delete
- Verify user deletion

## Commands

```bash
# Build TypeScript to JavaScript
npm run build

# Run tests
npm test

# Run tests with watch mode
npm run test:watch


# Allure report need to maintain
# Run tests with Allure reporter
npm run test:allure

# Generate Allure report
npm run allure:report

# Open Allure report in browser
npm run allure:open

# Clean reports and dist folder
npm run allure:clean
npm run clean
```

## Custom Assertions

The project includes reusable assertion helpers for cleaner test code:

| Helper | Description |
|--------|-------------|
| `assertStatusCreated(res)` | Validate 201 status |
| `assertStatusSuccess(res)` | Validate 200 status |
| `assertStatusNoContent(res)` | Validate 204 status |
| `assertStatusNotFound(res)` | Validate 404 status |
| `assertUserCreatedResponse(res, user)` | Validate create user response |
| `assertUserUpdatedResponse(res, user)` | Validate update user response |
| `assertPaginatedResponse(res)` | Validate paginated response |
| `assertPaginationMetadata(res)` | Validate pagination metadata |
| `assertSupportData(res)` | Validate support object |
| `assertEmptyBody(res)` | Validate empty body |
| `assertEmptyDataArray(res)` | Validate empty data array |

## Notes

- All tests use **Chai** assertions for response validation
- Default timeout is 30 seconds per test
- Configuration is managed via `.env` file (no hardcoded values)
- Without API key, some tests will return 401 (Unauthorized) status
