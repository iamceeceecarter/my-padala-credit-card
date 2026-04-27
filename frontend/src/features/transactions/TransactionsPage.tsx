import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getTransactionsApi } from '../../api/cards';
import { format } from 'date-fns';

interface Tx {
  id: number; merchantName: string; category: string;
  amount: number; type: string; status: string;
  transactionDate: string; description?: string;
}

export default function TransactionsPage() {
  const { id } = useParams<{ id: string }>();
  const { data: txs = [], isLoading } = useQuery<Tx[]>({
    queryKey: ['transactions', id],
    queryFn: () => getTransactionsApi(Number(id)).then(r => r.data),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to={`/cards/${id}`} className="text-brand-500 hover:underline text-sm">← Back to Card</Link>
        <h2 className="text-2xl font-bold">Transaction History</h2>
      </div>
      {isLoading ? <p className="text-gray-400">Loading…</p> : (
        <div className="card overflow-hidden p-0">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['Date','Merchant','Category','Type','Amount','Status'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {txs.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-gray-400">No transactions found.</td></tr>
              ) : txs.map(tx => (
                <tr key={tx.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500">{format(new Date(tx.transactionDate), 'MMM d, yyyy')}</td>
                  <td className="px-4 py-3 font-medium">{tx.merchantName}</td>
                  <td className="px-4 py-3 text-gray-500">{tx.category}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded text-xs bg-gray-100 text-gray-600">{tx.type}</span>
                  </td>
                  <td className={`px-4 py-3 font-semibold ${tx.type==='Refund' ? 'text-green-600' : 'text-red-600'}`}>
                    {tx.type==='Refund' ? '+' : '-'}${tx.amount.toFixed(2)}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium
                      ${tx.status==='Posted'   ? 'bg-green-100 text-green-700' :
                        tx.status==='Pending'  ? 'bg-yellow-100 text-yellow-700' :
                                                 'bg-red-100 text-red-700'}`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
