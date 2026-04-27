import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCardsApi, freezeCardApi, unfreezeCardApi } from '../../api/cards';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Snowflake, PlayCircle, Eye } from 'lucide-react';

interface Card {
  id: number; cardNumber: string; cardType: string;
  creditLimit: number; availableBalance: number; currentBalance: number;
  minimumPayment: number; apr: number;
  statementDate: string; paymentDueDate: string; status: string;
}

export default function CardsPage() {
  const qc = useQueryClient();
  const { data: cards = [], isLoading } = useQuery<Card[]>({
    queryKey: ['cards'],
    queryFn: () => getCardsApi().then(r => r.data),
  });

  const freeze   = useMutation({ mutationFn: (id: number) => freezeCardApi(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['cards'] }); toast.success('Card frozen.'); } });
  const unfreeze = useMutation({ mutationFn: (id: number) => unfreezeCardApi(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['cards'] }); toast.success('Card activated.'); } });

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">My Credit Cards</h2>
      {isLoading ? <p className="text-gray-400">Loading…</p> : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {cards.map(card => (
            <div key={card.id} className="card space-y-4">
              <div className="flex justify-between">
                <div>
                  <p className="text-xs text-gray-400 uppercase">{card.cardType}</p>
                  <p className="font-mono text-lg">{card.cardNumber}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full h-fit font-medium
                  ${card.status==='Active' ? 'bg-green-100 text-green-700' :
                    card.status==='Frozen' ? 'bg-blue-100 text-blue-700'   : 'bg-red-100 text-red-700'}`}>
                  {card.status}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-sm">
                {[
                  ['Credit Limit',    `$${card.creditLimit.toFixed(2)}`  ],
                  ['Current Balance', `$${card.currentBalance.toFixed(2)}`],
                  ['Available',       `$${card.availableBalance.toFixed(2)}`],
                  ['Min Payment',     `$${card.minimumPayment.toFixed(2)}`],
                  ['APR',             `${(card.apr * 100).toFixed(2)}%`  ],
                  ['Due Date',        new Date(card.paymentDueDate).toLocaleDateString()],
                ].map(([l, v]) => (
                  <div key={l}>
                    <p className="text-gray-400">{l}</p>
                    <p className="font-semibold">{v}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-2 border-t border-gray-100">
                <Link to={`/cards/${card.id}/transactions`}
                  className="btn-secondary flex items-center gap-1 text-sm">
                  <Eye size={15} /> Transactions
                </Link>
                {card.status === 'Active'
                  ? <button onClick={() => freeze.mutate(card.id)}
                      className="btn-secondary flex items-center gap-1 text-sm text-blue-600">
                      <Snowflake size={15} /> Freeze
                    </button>
                  : card.status === 'Frozen'
                  ? <button onClick={() => unfreeze.mutate(card.id)}
                      className="btn-secondary flex items-center gap-1 text-sm text-green-600">
                      <PlayCircle size={15} /> Unfreeze
                    </button>
                  : null}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
