import { http, HttpResponse } from 'msw';

// ── Shared test fixtures ──────────────────────────────────────────────────────
export const mockToken = 'mock-jwt-token-abc123';

export const mockUser = {
  token:    mockToken,
  email:    'cecilia@test.com',
  role:     'Member',
  fullName: 'Cecilia Carter',
};

export const mockCard = {
  id:               1,
  cardNumber:       '**** **** **** 4521',
  cardType:         'Visa',
  creditLimit:      10000,
  availableBalance: 9150,
  currentBalance:   850,
  minimumPayment:   25,
  apr:              0.1999,
  statementDate:    '2026-04-09T00:00:00Z',
  paymentDueDate:   '2026-05-09T00:00:00Z',
  status:           'Active',
};

export const mockTransactions = [
  { id: 1, merchantName: 'Walmart',  category: 'Grocery',  amount: 45.20,  type: 'Purchase', status: 'Posted',  transactionDate: '2026-04-23T10:00:00Z', description: null },
  { id: 2, merchantName: 'Amazon',   category: 'Shopping', amount: 129.99, type: 'Purchase', status: 'Pending', transactionDate: '2026-04-22T14:30:00Z', description: null },
  { id: 3, merchantName: 'Nike',     category: 'Retail',   amount: 89.00,  type: 'Refund',   status: 'Posted',  transactionDate: '2026-04-21T09:15:00Z', description: 'Return' },
];

export const mockPayments = [
  { id: 1, amount: 100, method: 'ACH', status: 'Scheduled',
    scheduledDate: '2026-04-29T00:00:00Z', processedDate: null,
    confirmationNumber: 'ABC1234567' },
];

// ── MSW route handlers ────────────────────────────────────────────────────────
export const handlers = [
  http.post('/api/auth/login', () =>
    HttpResponse.json(mockUser)),

  http.post('/api/auth/register', () =>
    HttpResponse.json(mockUser, { status: 200 })),

  http.get('/api/creditcards', () =>
    HttpResponse.json([mockCard])),

  http.get('/api/creditcards/:id', () =>
    HttpResponse.json(mockCard)),

  http.patch('/api/creditcards/:id/freeze', () =>
    new HttpResponse(null, { status: 204 })),

  http.patch('/api/creditcards/:id/unfreeze', () =>
    new HttpResponse(null, { status: 204 })),

  http.get('/api/cards/:cardId/transactions', () =>
    HttpResponse.json(mockTransactions)),

  http.post('/api/payments', () =>
    HttpResponse.json({ message: 'Payment scheduled.' })),

  http.get('/api/payments/card/:cardId', () =>
    HttpResponse.json(mockPayments)),
];
