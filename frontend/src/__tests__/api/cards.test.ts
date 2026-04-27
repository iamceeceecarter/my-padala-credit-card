import { describe, it, expect, beforeEach } from 'vitest';
import {
  getCardsApi, getCardApi, freezeCardApi,
  unfreezeCardApi, getTransactionsApi,
  schedulePaymentApi, getPaymentsApi,
} from '../../api/cards';
import { useAuthStore } from '../../store/authStore';
import { mockCard, mockTransactions, mockPayments } from '../mocks/handlers';

describe('cards API', () => {
  beforeEach(() => {
    useAuthStore.setState({ token: 'mock-jwt', email: 'cecilia@test.com', role: 'Member', fullName: 'Cecilia Carter' });
  });

  it('getCardsApi returns array of cards', async () => {
    const res = await getCardsApi();
    expect(res.data).toHaveLength(1);
    expect(res.data[0].cardType).toBe('Visa');
  });

  it('getCardApi returns single card by id', async () => {
    const res = await getCardApi(1);
    expect(res.data.id).toBe(1);
    expect(res.data.status).toBe('Active');
  });

  it('getCardApi masked card number starts with ****', async () => {
    const res = await getCardApi(1);
    expect(res.data.cardNumber).toMatch(/^\*{4}/);
  });

  it('freezeCardApi returns 204', async () => {
    const res = await freezeCardApi(1);
    expect(res.status).toBe(204);
  });

  it('unfreezeCardApi returns 204', async () => {
    const res = await unfreezeCardApi(1);
    expect(res.status).toBe(204);
  });

  it('getTransactionsApi returns transaction list', async () => {
    const res = await getTransactionsApi(1);
    expect(res.data).toHaveLength(3);
    expect(res.data[0].merchantName).toBe('Walmart');
  });

  it('schedulePaymentApi returns success message', async () => {
    const res = await schedulePaymentApi({ creditCardId: 1, amount: 100, method: 'ACH', scheduledDate: '2026-05-01' });
    expect(res.data.message).toBe('Payment scheduled.');
  });

  it('getPaymentsApi returns payment list', async () => {
    const res = await getPaymentsApi(1);
    expect(res.data).toHaveLength(1);
    expect(res.data[0].confirmationNumber).toBe('ABC1234567');
  });
});
