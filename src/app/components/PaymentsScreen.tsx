import { useNavigate } from 'react-router';
import { ArrowLeft, Wallet, CreditCard, Plus, ChevronRight, Zap, TrendingUp } from 'lucide-react';
import { Button } from '@mui/material';

export function PaymentsScreen() {
  const navigate = useNavigate();

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-xl hover:bg-muted">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="text-foreground">Payments & Wallet</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="p-6 rounded-2xl mb-6"
             style={{ background: 'linear-gradient(135deg, #00C853 0%, #00E676 100%)' }}>
          <p className="text-white/80 text-sm mb-2">EmiGO Wallet Balance</p>
          <h1 className="text-white text-3xl mb-4">₹1,250.00</h1>
          <Button
            variant="contained"
            startIcon={<Plus className="w-4 h-4" />}
            sx={{
              bgcolor: 'rgba(255,255,255,0.2)',
              color: 'white',
              backdropFilter: 'blur(10px)',
              py: 1,
              px: 3,
              borderRadius: 2.5,
              textTransform: 'none',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }
            }}
          >
            Add Money
          </Button>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-foreground">Payment Methods</h3>
            <button className="text-sm text-primary">Add New</button>
          </div>
          <div className="space-y-3">
            <button className="w-full p-4 bg-card border-2 border-primary rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Wallet className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm text-foreground">EmiGO Wallet</p>
                <p className="text-xs text-muted-foreground">Primary • ₹1,250.00</p>
              </div>
              <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-primary" />
              </div>
            </button>

            <button className="w-full p-4 bg-card border border-border rounded-xl flex items-center gap-3 hover:border-primary transition-colors">
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm text-foreground">•••• 4567</p>
                <p className="text-xs text-muted-foreground">Visa Debit Card</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>

            <button className="w-full p-4 bg-card border border-border rounded-xl flex items-center gap-3 hover:border-primary transition-colors">
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                <span className="text-lg">🏦</span>
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm text-foreground">UPI</p>
                <p className="text-xs text-muted-foreground">user@paytm</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-foreground mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="p-4 bg-card border border-border rounded-xl hover:border-primary transition-colors">
              <div className="w-10 h-10 rounded-xl bg-primary/10 mb-3 flex items-center justify-center">
                <Plus className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm text-foreground mb-1">Add Money</p>
              <p className="text-xs text-muted-foreground">To wallet</p>
            </button>

            <button className="p-4 bg-card border border-border rounded-xl hover:border-primary transition-colors">
              <div className="w-10 h-10 rounded-xl bg-accent/10 mb-3 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-accent-foreground" />
              </div>
              <p className="text-sm text-foreground mb-1">Offers</p>
              <p className="text-xs text-muted-foreground">View all</p>
            </button>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-foreground mb-3">Recent Transactions</h3>
          <div className="space-y-3">
            {[
              { type: 'Ride Payment', amount: '-₹250', date: 'Today, 9:30 AM', status: 'success' },
              { type: 'Wallet Topup', amount: '+₹500', date: 'Yesterday, 2:15 PM', status: 'success' },
              { type: 'Ride Payment', amount: '-₹180', date: 'May 4, 6:45 PM', status: 'success' },
              { type: 'Ride Payment', amount: '-₹320', date: 'May 3, 8:20 AM', status: 'success' }
            ].map((transaction, i) => (
              <div key={i} className="p-4 bg-card border border-border rounded-xl flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  transaction.amount.startsWith('+') ? 'bg-primary/10' : 'bg-muted'
                }`}>
                  {transaction.amount.startsWith('+') ? (
                    <TrendingUp className="w-5 h-5 text-primary" />
                  ) : (
                    <Zap className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-foreground mb-1">{transaction.type}</p>
                  <p className="text-xs text-muted-foreground">{transaction.date}</p>
                </div>
                <p className={`text-sm ${
                  transaction.amount.startsWith('+') ? 'text-primary' : 'text-foreground'
                }`}>
                  {transaction.amount}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl border border-accent/30 bg-accent/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/30 flex items-center justify-center">
              <Zap className="w-5 h-5 text-accent-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-foreground mb-1">Green Savings</p>
              <p className="text-xs text-muted-foreground">
                You've saved ₹420 this month with EV rides!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
