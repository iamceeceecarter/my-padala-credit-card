import api from './client';

export const getCardsApi         = ()              => api.get('/creditcards');
export const getCardApi          = (id: number)    => api.get(`/creditcards/${id}`);
export const freezeCardApi       = (id: number)    => api.patch(`/creditcards/${id}/freeze`);
export const unfreezeCardApi     = (id: number)    => api.patch(`/creditcards/${id}/unfreeze`);
export const getTransactionsApi  = (cardId: number) => api.get(`/cards/${cardId}/transactions`);
export const getPaymentsApi      = (cardId: number) => api.get(`/payments/card/${cardId}`);
export const schedulePaymentApi  = (data: object)   => api.post('/payments', data);
