import { useQuery } from '@tanstack/react-query';
import { getCardsApi } from '../../api/cards';
import { useAuthStore } from '../../store/authStore';
import { Link } from 'react-router-dom';
import { CreditCard, TrendingDown, AlertCircle } from 'lucide-react';

interface Card {
  id: number; cardNumber: string; cardType: string;
  creditLimit: number; availableBalance: number;
  currentBalance: number; minimumPayment: number;
  paymentDueDate: string; status: string;
}

export default function DashboardPage() {
  const fullName = useAuthStore(s => s.fullName);
  const { data: cards = [], isLoading } = useQuery<Card[]>({
    queryKey: ['cards'],
    queryFn: () => getCardsApi().then(r => r.data),
  });

  const totalBalance   = cards.reduce((s, c) => s + c.currentBalance, 0);
  const totalAvailable = cards.reduce((s, c) => s + c.availableBalance, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Welcome back, {fullName?.split(' ')[0]} 👋</h2>
        <p className="text-gray-500 text-sm mt-1">Here's your credit card summary</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Total Balance',      value: `$${totalBalance.toFixed(2)}`,   icon: CreditCard,   color: 'text-blue-600' },
          { label: 'Available Credit',   value: `$${totalAvailable.toFixed(2)}`, icon: TrendingDown, color: 'text-green-600' },
          { label: 'Active Cards',       value: cards.filter(c=>c.status==='Active').length, icon: AlertCircle, color: 'text-purple-600' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card flex items-center gap-4">
            <div className={`p-3 rounded-lg bg-gray-50 ${color}`}><Icon size={24} /></div>
            <div>
              <p className="text-sm text-gray-500">{label}</p>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Cards list */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">My Credit Cards</h3>
          <Link to="/cards" className="text-brand-500 text-sm hover:underline">View All →</Link>
        </div>
        {isLoading ? (
          <p className="text-gray-400">Loading…</p>
        ) : cards.length === 0 ? (
          <div className="card text-center text-gray-400 py-12">No cards found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cards.map(card => (
              <Link key={card.id} to={`/cards/${card.id}`}
                className="card hover:shadow-md transition-shadow group">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide">{card.cardType}</p>
                    <p className="font-mono text-gray-700 mt-1">{card.cardNumber}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium
                    ${card.status==='Active'   ? 'bg-green-100 text-green-700' :
                      card.status==='Frozen'   ? 'bg-blue-100 text-blue-700'  :
                                                 'bg-red-100 text-red-700'}`}>
                    {card.status}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-gray-400">Balance</p>
                    <p className="font-semibold">${card.currentBalance.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Available</p>
                    <p className="font-semibold text-green-600">${card.availableBalance.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Min Payment</p>
                    <p className="font-semibold text-orange-600">${card.minimumPayment.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Due Date</p>
                    <p className="font-semibold">{new Date(card.paymentDueDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
