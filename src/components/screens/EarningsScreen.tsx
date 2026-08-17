import React, { useState } from 'react';
import { 
  Menu, 
  Wallet, 
  Download, 
  Briefcase, 
  Calendar, 
  Plus, 
  Edit2, 
  SlidersHorizontal, 
  Wrench, 
  Zap, 
  Building, 
  ArrowDownLeft, 
  ArrowUpRight,
  CheckCircle2,
  X,
  CreditCard
} from 'lucide-react';
import { ScreenId, Transaction } from '../../types';
import { INITIAL_TRANSACTIONS } from '../../data/mockData';

interface EarningsScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

export const EarningsScreen: React.FC<EarningsScreenProps> = ({
  onNavigate
}) => {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showAddMethodModal, setShowAddMethodModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('50000');
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    setWithdrawSuccess(true);
    setTimeout(() => {
      const newTx: Transaction = {
        id: `tx-${Date.now()}`,
        title: 'Virement vers Orange Money',
        dateStr: 'Aujourd’hui • Retrait',
        amount: -parseInt(withdrawAmount || '0'),
        type: 'withdrawal',
        status: 'Effectué',
        icon: 'withdraw'
      };
      setTransactions(prev => [newTx, ...prev]);
      setWithdrawSuccess(false);
      setShowWithdrawModal(false);
    }, 1200);
  };

  return (
    <div className="min-h-full bg-[#F4F7F4] pb-10">
      {/* Header matching Image 22 */}
      <header className="px-4 py-3.5 flex items-center justify-between bg-transparent sticky top-0 z-20">
        <button
          id="earnings-menu-btn"
          type="button"
          onClick={() => onNavigate('dashboard')}
          aria-label="Menu"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-black/5 active:scale-95 transition-all"
        >
          <Menu className="w-5 h-5 stroke-[2.2]" />
        </button>

        <h1 className="text-xl font-black text-[#066746] tracking-tight font-heading">
          Find Me
        </h1>

        <button
          id="earnings-avatar-btn"
          type="button"
          onClick={() => onNavigate('my_profile')}
          className="w-9 h-9 rounded-full overflow-hidden border-2 border-emerald-600 shadow-xs"
        >
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"
            alt="Mamadou"
            className="w-full h-full object-cover"
          />
        </button>
      </header>

      {/* Main Title Section */}
      <div className="px-4 pt-1 pb-3">
        <h2 className="text-[26px] font-black text-slate-900 font-heading">
          Mes Gains
        </h2>
        <p className="text-[13.5px] text-slate-500 mt-0.5">
          Suivez vos revenus et gérez vos paiements.
        </p>
      </div>

      <div className="px-4 space-y-4">
        {/* Main Solde Card matching Image 22 */}
        <div className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100/90 relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[13px] font-medium text-slate-500">
                Solde total disponible
              </span>
              <h3 className="text-[32px] font-black text-[#066746] font-heading mt-1 tracking-tight">
                145 000 FCFA
              </h3>
            </div>

            <div className="w-12 h-12 rounded-2xl bg-[#00A86B] flex items-center justify-center text-white shadow-xs">
              <Wallet className="w-6 h-6 stroke-[2.2]" />
            </div>
          </div>

          <button
            id="btn-withdraw-funds"
            type="button"
            onClick={() => setShowWithdrawModal(true)}
            className="w-full mt-4 bg-[#066746] hover:bg-[#05573b] active:scale-[0.99] text-white font-bold py-3.5 px-4 rounded-2xl shadow-xs flex items-center justify-center gap-2 text-[15px] transition-all"
          >
            <Download className="w-4 h-4 stroke-[2.5]" />
            <span>Retirer les fonds</span>
          </button>
        </div>

        {/* 2-Stack Cards: Gains en attente & Prochain virement */}
        <div className="space-y-3">
          {/* Gains en attente */}
          <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#E8EAE8] flex items-center justify-center text-slate-700 flex-shrink-0">
              <Briefcase className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <span className="text-[12px] font-medium text-slate-500 block">
                Gains en attente
              </span>
              <span className="text-[18px] font-black text-slate-900 font-heading">
                32 500 FCFA
              </span>
            </div>
          </div>

          {/* Prochain virement auto */}
          <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#FDEEE3] flex items-center justify-center text-[#E57A34] flex-shrink-0">
              <Calendar className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-[12px] font-medium text-slate-500 block">
                Prochain virement auto
              </span>
              <span className="text-[18px] font-black text-slate-900 font-heading">
                15 Nov. 2023
              </span>
            </div>
          </div>
        </div>

        {/* Modes de versement matching Image 22 */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-[17px] font-extrabold text-slate-900 font-heading">
              Modes de versement
            </h3>
            <button
              id="btn-add-payout-method"
              type="button"
              onClick={() => setShowAddMethodModal(true)}
              className="text-[13px] font-bold text-[#066746] flex items-center gap-1 hover:underline"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Ajouter</span>
            </button>
          </div>

          {/* Orange Money Card */}
          <div className="bg-white rounded-3xl p-4 shadow-xs border border-slate-100/90 flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#FFEAD8] flex items-center justify-center text-[#FF7900] font-black text-[15px] border border-[#FFD2AF]">
                OM
              </div>
              <div>
                <h4 className="text-[15px] font-bold text-slate-900 leading-tight">
                  Orange Money
                </h4>
                <p className="text-[12px] text-slate-500 font-medium mt-0.5">
                  *** *** 45 89 • Principal
                </p>
              </div>
            </div>

            <button 
              type="button"
              aria-label="Modifier le mode de versement"
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-50"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Historique des transactions matching Image 22 */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-[17px] font-extrabold text-slate-900 font-heading">
              Historique des transactions
            </h3>
            <button 
              type="button"
              aria-label="Filtrer"
              className="text-slate-600 hover:text-slate-900"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white rounded-3xl divide-y divide-slate-100 shadow-xs border border-slate-100/90 overflow-hidden">
            {transactions.map((tx) => {
              const isPositive = tx.amount > 0;

              return (
                <div key={tx.id} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {tx.icon === 'plumbing' && (
                      <div className="w-10 h-10 rounded-2xl bg-[#E8F5EE] flex items-center justify-center text-[#066746] flex-shrink-0">
                        <Wrench className="w-5 h-5 stroke-[2]" />
                      </div>
                    )}
                    {tx.icon === 'electric' && (
                      <div className="w-10 h-10 rounded-2xl bg-[#EBF0F8] flex items-center justify-center text-blue-600 flex-shrink-0">
                        <Zap className="w-5 h-5 stroke-[2]" />
                      </div>
                    )}
                    {tx.icon === 'withdraw' && (
                      <div className="w-10 h-10 rounded-2xl bg-[#FEEDE9] flex items-center justify-center text-[#C95B16] flex-shrink-0">
                        <Building className="w-5 h-5 stroke-[2]" />
                      </div>
                    )}

                    <div>
                      <h4 className="text-[14px] font-bold text-slate-900 leading-tight">
                        {tx.title}
                      </h4>
                      <p className="text-[11.5px] text-slate-500 mt-0.5">
                        {tx.dateStr}
                      </p>
                    </div>
                  </div>

                  <div className="text-right flex flex-col items-end">
                    <span className="text-[14px] font-black text-slate-900 font-heading">
                      {isPositive ? `+ ${tx.amount.toLocaleString()} FCFA` : `- ${Math.abs(tx.amount).toLocaleString()} FCFA`}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 ${
                        tx.status === 'Payé' || tx.status === 'Effectué'
                          ? 'bg-[#E8F5EE] text-[#066746]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {tx.status}
                    </span>
                  </div>
                </div>
              );
            })}

            <button
              id="btn-see-more-tx"
              type="button"
              className="w-full py-3 text-center text-[13px] font-bold text-[#066746] hover:bg-slate-50 transition-colors"
            >
              Voir plus
            </button>
          </div>
        </div>
      </div>

      {/* Withdraw Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-xl border border-slate-100 space-y-4 animate-in slide-in-from-bottom-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-slate-900 font-heading">
                Retirer des fonds
              </h3>
              <button 
                onClick={() => setShowWithdrawModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Virement direct et instantané vers votre compte Orange Money (*** *** 45 89).
            </p>

            <form onSubmit={handleWithdraw} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Montant à retirer (FCFA)
                </label>
                <input
                  type="number"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  max={145000}
                  className="w-full bg-[#FAFAFA] border border-slate-200 rounded-2xl px-4 py-3 text-lg font-black text-[#066746] focus:outline-none focus:ring-2 focus:ring-[#066746]"
                />
              </div>

              <div className="flex gap-2">
                {['25000', '50000', '100000', '145000'].map(amt => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setWithdrawAmount(amt)}
                    className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold text-slate-700"
                  >
                    {amt === '145000' ? 'Max' : `${parseInt(amt)/1000}k`}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                disabled={withdrawSuccess}
                className="w-full bg-[#066746] hover:bg-[#05573b] text-white font-bold py-3.5 rounded-2xl transition-all flex items-center justify-center gap-2"
              >
                {withdrawSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 animate-bounce" />
                    <span>Retrait validé !</span>
                  </>
                ) : (
                  <span>Confirmer le virement</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Payout Method Modal */}
      {showAddMethodModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-slate-900 font-heading">
                Nouveau mode de versement
              </h3>
              <button 
                onClick={() => setShowAddMethodModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              {[
                { name: 'Orange Money Côte d\'Ivoire', color: 'bg-orange-50 text-orange-600', badge: 'OM' },
                { name: 'MTN Mobile Money', color: 'bg-yellow-50 text-yellow-700', badge: 'MoMo' },
                { name: 'Wave CI', color: 'bg-cyan-50 text-cyan-600', badge: 'Wave' },
                { name: 'Virement bancaire (IBAN / RIB)', color: 'bg-emerald-50 text-emerald-700', badge: 'RIB' },
              ].map((m, i) => (
                <div 
                  key={i}
                  onClick={() => setShowAddMethodModal(false)}
                  className="p-3.5 rounded-2xl border border-slate-200 hover:border-emerald-500 cursor-pointer flex items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${m.color}`}>
                      {m.badge}
                    </span>
                    <span className="text-sm font-bold text-slate-800">{m.name}</span>
                  </div>
                  <Plus className="w-4 h-4 text-slate-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
