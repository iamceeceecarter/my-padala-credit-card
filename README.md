# 💳 My Padala Credit Card — Online Banking Portal

A credit union online banking application for credit card management, built with:
- **Frontend**: React 18 + TypeScript + Vite + TailwindCSS + TanStack Query + Zustand
- **Backend**:  .NET 8 Web API + Entity Framework Core + Azure SQL Server
- **Auth**:     JWT Bearer Tokens + BCrypt password hashing
- **CI/CD**:    GitHub Actions → Azure Web Apps + Azure Static Web Apps

---

## 🚀 Quick Start (Local)

### Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org/)
- [SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads) (Express or Developer edition)
- [VS Code](https://code.visualstudio.com/) with recommended extensions

### 1. Backend

```bash
cd backend/MyPadala.API
# Edit appsettings.json → update ConnectionStrings:DefaultConnection
dotnet restore
dotnet ef database update        # creates MyPadalaDB
dotnet run                        # API at https://localhost:7100
# Swagger UI: https://localhost:7100/swagger
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

---

## 🏗️ Project Structure

```
my-padala-credit-card/
├── backend/
│   └── MyPadala.API/
│       ├── Controllers/     ← AuthController, CreditCardsController, etc.
│       ├── Data/            ← AppDbContext (EF Core)
│       ├── Models/          ← User, CreditCard, Transaction, Payment
│       ├── DTOs/            ← Request/Response records
│       ├── Services/        ← Business logic interfaces + implementations
│       └── Middleware/      ← Global exception handling
├── frontend/
│   └── src/
│       ├── api/             ← Axios client + endpoint functions
│       ├── features/        ← auth | dashboard | cards | transactions | payments | compliance
│       ├── components/      ← Layout, shared UI
│       ├── store/           ← Zustand auth store
│       └── types/           ← TypeScript interfaces
├── .github/workflows/       ← CI/CD pipeline
└── .vscode/                 ← Extensions, tasks, launch configs
```

---

## 🔐 Federal Compliance Coverage

| Regulation | Coverage |
|---|---|
| Reg Z (TILA)  | APR disclosure, billing cycle, min payment |
| ECOA / Reg B  | Non-discrimination in credit decisions |
| FCRA          | Credit report consent, dispute rights |
| NCUA Insurance| $250k federal share insurance notice |
| GLBA          | Privacy notice, data sharing opt-out |
| Reg E (EFTA)  | Electronic payment protections |
| BSA / AML     | Identity verification, SAR obligations |
| ADA           | WCAG 2.1 AA accessibility target |

---

## ☁️ Deploy to Azure

### Secrets needed in GitHub repository:
| Secret | Description |
|---|---|
| `AZURE_API_APP_NAME`         | Azure App Service name for API |
| `AZURE_API_PUBLISH_PROFILE`  | Publish profile XML from Azure portal |
| `AZURE_STATIC_WEB_APPS_API_TOKEN` | Token from Azure Static Web Apps |

Push to `main` branch → CI/CD deploys automatically.

---

## 📋 API Endpoints

| Method | Route | Description | Auth |
|---|---|---|---|
| POST | /api/auth/register | Register new member | ❌ |
| POST | /api/auth/login    | Login / get JWT     | ❌ |
| GET  | /api/creditcards   | List my cards       | ✅ |
| GET  | /api/creditcards/{id} | Card details     | ✅ |
| PATCH| /api/creditcards/{id}/freeze   | Freeze card   | ✅ |
| PATCH| /api/creditcards/{id}/unfreeze | Unfreeze card | ✅ |
| GET  | /api/cards/{id}/transactions   | Transactions  | ✅ |
| POST | /api/payments      | Schedule payment    | ✅ |
| GET  | /api/payments/card/{id} | Payment history | ✅ |

---

## 📄 License
MIT — My Padala Credit Union © 2026
