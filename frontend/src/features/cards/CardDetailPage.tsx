import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getCardApi } from '../../api/cards';

export default function CardDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: card, isLoading } = useQuery({
    queryKey: ['card', id],
    queryFn: () => getCardApi(Number(id)).then(r => r.data),
  });

  if (isLoading) return <p className="text-gray-400">Loading…</p>;
  if (!card)     return <p className="text-red-500">Card not found.</p>;

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center gap-4">
        <Link to="/cards" className="text-brand-500 hover:underline text-sm">← Back to Cards</Link>
        <h2 className="text-2xl font-bold">Card Details</h2>
      </div>
      <div className="card space-y-4">
        <div className="bg-gradient-to-r from-brand-700 to-blue-500 rounded-xl p-6 text-white">
          <p className="text-xs uppercase tracking-widest opacity-70">My Padala Credit Union</p>
          <p className="font-mono text-2xl mt-4 tracking-widest">{card.cardNumber}</p>
          <div className="flex justify-between mt-4 text-sm">
            <span>{card.cardType}</span>
            <span>Status: {card.status}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {[
            ['Credit Limit',     `$${card.creditLimit.toFixed(2)}`     ],
            ['Current Balance',  `$${card.currentBalance.toFixed(2)}`  ],
            ['Available Credit', `$${card.availableBalance.toFixed(2)}`],
            ['Min Payment',      `$${card.minimumPayment.toFixed(2)}`  ],
            ['APR',              `${(card.apr * 100).toFixed(2)}%`     ],
            ['Statement Date',   new Date(card.statementDate).toLocaleDateString()],
            ['Payment Due',      new Date(card.paymentDueDate).toLocaleDateString()],
          ].map(([l, v]) => (
            <div key={l} className="bg-gray-50 rounded-lg p-3">
              <p className="text-gray-400 text-xs">{l}</p>
              <p className="font-semibold mt-1">{v}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <Link to={`/cards/${id}/transactions`} className="btn-primary text-sm">View Transactions</Link>
          <Link to="/payments" className="btn-secondary text-sm">Make a Payment</Link>
        </div>
      </div>
    </div>
  );
}
