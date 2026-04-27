import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getCardsApi, schedulePaymentApi } from '../../api/cards';
import toast from 'react-hot-toast';

const schema = z.object({
  creditCardId:  z.coerce.number().min(1, 'Select a card'),
  amount:        z.coerce.number().min(1, 'Amount must be > 0'),
  method:        z.enum(['ACH', 'Check', 'Online']),
  scheduledDate: z.string().min(1, 'Required'),
});
type Form = z.infer<typeof schema>;

interface Card { id: number; cardNumber: string; minimumPayment: number; }

export default function PaymentsPage() {
  const qc = useQueryClient();
  const { data: cards = [] } = useQuery<Card[]>({
    queryKey: ['cards'],
    queryFn: () => getCardsApi().then(r => r.data),
  });

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { method: 'ACH' },
  });

  const pay = useMutation({
    mutationFn: (data: Form) => schedulePaymentApi(data),
    onSuccess: () => { toast.success('Payment scheduled!'); reset(); qc.invalidateQueries({ queryKey: ['cards'] }); },
    onError:   () => toast.error('Payment failed. Please try again.'),
  });

  return (
    <div className="max-w-lg space-y-6">
      <h2 className="text-2xl font-bold">Schedule a Payment</h2>
      <div className="card">
        <form onSubmit={handleSubmit(d => pay.mutate(d))} className="space-y-4">
          <div>
            <label className="label">Select Card</label>
            <select {...register('creditCardId')} className="input-field">
              <option value="">-- Choose a card --</option>
              {cards.map(c => (
                <option key={c.id} value={c.id}>
                  {c.cardNumber} (Min: ${c.minimumPayment.toFixed(2)})
                </option>
              ))}
            </select>
            {errors.creditCardId && <p className="text-red-500 text-xs mt-1">{errors.creditCardId.message}</p>}
          </div>
          <div>
            <label className="label">Payment Amount ($)</label>
            <input {...register('amount')} type="number" step="0.01" className="input-field" />
            {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount.message}</p>}
          </div>
          <div>
            <label className="label">Payment Method</label>
            <select {...register('method')} className="input-field">
              <option value="ACH">ACH Transfer</option>
              <option value="Online">Online Payment</option>
              <option value="Check">Check</option>
            </select>
          </div>
          <div>
            <label className="label">Scheduled Date</label>
            <input {...register('scheduledDate')} type="date" className="input-field" />
            {errors.scheduledDate && <p className="text-red-500 text-xs mt-1">{errors.scheduledDate.message}</p>}
          </div>
          <p className="text-xs text-gray-400">
            Payments processed per Regulation E (Electronic Fund Transfers) and Truth in Lending Act (Reg Z).
          </p>
          <button type="submit" disabled={isSubmitting || pay.isPending} className="btn-primary w-full">
            {pay.isPending ? 'Scheduling…' : 'Schedule Payment'}
          </button>
        </form>
      </div>
    </div>
  );
}
