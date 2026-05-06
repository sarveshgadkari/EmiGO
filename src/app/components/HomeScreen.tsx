import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { MapPin, Clock, Calendar, Wallet, AlertCircle, Bell, User, Home, CreditCard, Car, ChevronRight, Zap, HelpCircle, Shield } from 'lucide-react';
import { Button, ToggleButton, ToggleButtonGroup } from '@mui/material';

export function HomeScreen() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'personal' | 'office'>('personal');
  const [showModeMessage, setShowModeMessage] = useState(false);
  const [modeMessage, setModeMessage] = useState('');

  // Load mode from localStorage on mount
  useEffect(() => {
    const savedMode = localStorage.getItem('emigo_preferred_mode') as 'personal' | 'office';
    if (savedMode) {
      setMode(savedMode);
    }
  }, []);

  // Save mode to localStorage and show feedback when changed
  const handleModeChange = (_: any, value: 'personal' | 'office') => {
    if (value && value !== mode) {
      setMode(value);
      localStorage.setItem('emigo_preferred_mode', value);
      setModeMessage(value === 'office' 
        ? 'Switched to Office Mode\nYour company commute services are now active'
        : 'Switched to Personal Mode\nSelf-booked rides and payments are now active'
      );
      setShowModeMessage(true);
      setTimeout(() => setShowModeMessage(false), 3000);
    }
  };

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg, #00C853 0%, #00E676 100%)' }}>
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-foreground">EmiGO</h3>
              <p className="text-xs text-muted-foreground">Safe + Smart + Electric</p>
            </div>
          </div>
          <button onClick={() => navigate('/notifications')} className="relative p-2 rounded-xl hover:bg-muted">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
          </button>
        </div>

        <ToggleButtonGroup
          value={mode}
          exclusive
          onChange={handleModeChange}
          fullWidth
          sx={{
            bgcolor: '#F8FAFC',
            borderRadius: 3,
            p: 0.5,
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            border: '1px solid #E2E8F0',
            '& .MuiToggleButton-root': {
              border: 'none',
              borderRadius: 2.5,
              textTransform: 'none',
              py: 1.5,
              px: 3,
              color: '#64748B',
              fontWeight: 500,
              transition: 'all 0.3s ease',
              '&.Mui-selected': {
                bgcolor: mode === 'personal' ? '#00C853' : '#0A2540',
                color: 'white',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                transform: 'scale(1.02)',
                '&:hover': { bgcolor: mode === 'personal' ? '#00C853' : '#0A2540' }
              },
              '&:hover': {
                bgcolor: mode === 'personal' ? '#00C853' : '#0A2540',
                color: 'white',
                transform: 'scale(1.01)'
              }
            }
          }}
        >
          <ToggleButton value="personal">Personal</ToggleButton>
          <ToggleButton value="office">Office</ToggleButton>
        </ToggleButtonGroup>
      </div>

      {/* Mode Switch Feedback */}
      {showModeMessage && (
        <div className="mx-6 mb-4 p-4 bg-primary/10 border border-primary/20 rounded-xl opacity-100 transition-opacity duration-300">
          <p className="text-primary text-sm font-medium whitespace-pre-line">{modeMessage}</p>
        </div>
      )}

      {mode === 'personal' ? <PersonalModeContent navigate={navigate} /> : <OfficeModeContent navigate={navigate} />}

      {/* Dynamic Footer */}
      {mode === 'personal' ? (
        <div className="flex items-center justify-around px-6 py-3 border-t border-border bg-card">
          <button onClick={() => navigate('/home')} className="flex flex-col items-center gap-1 p-2">
            <Home className="w-5 h-5 text-primary" />
            <span className="text-xs text-primary">Home</span>
          </button>
          <button onClick={() => navigate('/rides')} className="flex flex-col items-center gap-1 p-2">
            <Car className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">My Rides</span>
          </button>
          <button onClick={() => navigate('/payments')} className="flex flex-col items-center gap-1 p-2">
            <CreditCard className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Payments</span>
          </button>
          <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 p-2">
            <User className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Profile</span>
          </button>
          <button onClick={() => navigate('/safety-center')} className="flex flex-col items-center gap-1 p-2">
            <HelpCircle className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Support</span>
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-around px-6 py-3 border-t border-border bg-card">
          <button onClick={() => navigate('/home')} className="flex flex-col items-center gap-1 p-2">
            <Home className="w-5 h-5 text-secondary" />
            <span className="text-xs text-secondary">Home</span>
          </button>
          <button onClick={() => navigate('/rides')} className="flex flex-col items-center gap-1 p-2">
            <Car className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Commute</span>
          </button>
          <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 p-2">
            <HelpCircle className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Support</span>
          </button>
          <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 p-2">
            <User className="w-5 h-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Profile</span>
          </button>
        </div>
      )}
    </div>
  );
}

function PersonalModeContent({ navigate }: { navigate: any }) {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-6">
      {/* Greeting Section */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Good Morning, Sarvesh</h1>
        <p className="text-sm text-muted-foreground">Ready for your next adventure?</p>
      </div>

      {/* Commute Insight Card */}
      <div className="mb-6 p-4 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Clock className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Your office ride arrives in</p>
            <h3 className="text-lg text-primary font-semibold">25 mins</h3>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>🌤️ 28°C</span>
          <span>•</span>
          <span>Traffic: Light</span>
        </div>
      </div>

      {/* EV Sustainability Insight */}
      <div className="mb-6 p-4 rounded-xl border border-accent/30 bg-accent/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-lg bg-accent/30 flex items-center justify-center">
            <Zap className="w-4 h-4 text-accent-foreground" />
          </div>
          <p className="text-sm text-foreground">EV Impact This Month</p>
        </div>
        <p className="text-lg font-semibold text-accent-foreground">18kg CO₂ Saved</p>
        <p className="text-xs text-muted-foreground">Keep riding green! 🌱</p>
      </div>

      <div className="mb-6">
        <h2 className="text-foreground mb-1">Where to?</h2>
        <p className="text-sm text-muted-foreground">Book your next ride</p>
      </div>

      <button
        onClick={() => navigate('/book-ride')}
        className="w-full mb-4 p-4 bg-card border border-border rounded-2xl shadow-sm hover:shadow-md hover:border-primary transition-all duration-300 transform hover:scale-[1.02]"
      >
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <MapPin className="w-5 h-5 text-primary" />
        </div>
        <span className="flex-1 text-left text-muted-foreground">Enter destination</span>
        <ChevronRight className="w-5 h-5 text-muted-foreground" />
      </button>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          onClick={() => navigate('/book-ride')}
          className="p-4 bg-card border border-border rounded-xl hover:border-primary hover:shadow-md transition-all duration-300 transform hover:scale-[1.02]"
        >
          <div className="w-10 h-10 rounded-xl mb-3 flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #00C853 0%, #00E676 100%)' }}>
            <Zap className="w-5 h-5 text-white" />
          </div>
          <p className="text-sm text-foreground mb-1">Book Ride</p>
          <p className="text-xs text-muted-foreground">Ride now</p>
        </button>

        <button
          onClick={() => navigate('/book-ride')}
          className="p-4 bg-card border border-border rounded-xl hover:border-primary hover:shadow-md transition-all duration-300 transform hover:scale-[1.02]"
        >
          <div className="w-10 h-10 rounded-xl bg-secondary/10 mb-3 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-secondary" />
          </div>
          <p className="text-sm text-foreground mb-1">Schedule</p>
          <p className="text-xs text-muted-foreground">Book later</p>
        </button>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-foreground">Saved Locations</h3>
          <button className="text-sm text-primary">View All</button>
        </div>
        <div className="space-y-2">
          {[
            { icon: Home, name: 'Home', address: '123 Green Valley, Mumbai' },
            { icon: MapPin, name: 'Work', address: 'Tech Park, Pune' }
          ].map((location, i) => (
            <button
              key={i}
              onClick={() => navigate('/book-ride')}
              className="w-full p-3 bg-card border border-border rounded-xl flex items-center gap-3 hover:border-primary transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center">
                <location.icon className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm text-foreground">{location.name}</p>
                <p className="text-xs text-muted-foreground">{location.address}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-xl border border-border bg-card flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Wallet className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-foreground">Wallet Balance</p>
          <p className="text-xs text-muted-foreground">₹1,250.00</p>
        </div>
        <button className="text-sm text-primary">Add Money</button>
      </div>

      <button
        onClick={() => navigate('/sos')}
        className="w-full mt-4 p-4 rounded-xl border-2 border-destructive bg-destructive/5 flex items-center justify-center gap-2"
      >
        <AlertCircle className="w-5 h-5 text-destructive" />
        <span className="text-destructive">Emergency SOS</span>
      </button>

      <button
        onClick={() => navigate('/safety-center')}
        className="w-full mt-2 p-4 rounded-xl border border-primary bg-primary/5 flex items-center justify-center gap-2 hover:bg-primary/10 transition-colors"
      >
        <Shield className="w-5 h-5 text-primary" />
        <span className="text-primary">Safety Center</span>
      </button>
    </div>
  );
}

function OfficeModeContent({ navigate }: { navigate: any }) {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-6">
      <div className="mb-6 p-4 rounded-2xl border border-secondary/20 bg-gradient-to-br from-secondary/5 to-secondary/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg text-secondary font-semibold">Welcome to Office Commute Mode</h3>
            <p className="text-sm text-muted-foreground">Your company rides are managed here</p>
          </div>
        </div>
      </div>

      <div className="mb-6 p-4 rounded-2xl border border-border bg-gradient-to-br from-secondary/5 to-secondary/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
            <Clock className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">Today's Office Ride</p>
            <h3 className="text-foreground">Morning Shift - 9:00 AM</h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-xs text-green-600">Approved</span>
            </div>
          </div>
          <div className="text-right">
            <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center mb-1">
              <span className="text-xs font-bold text-secondary">GZ</span>
            </div>
            <p className="text-xs text-muted-foreground">GenZen</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="contained"
            fullWidth
            onClick={() => navigate('/tracking')}
            sx={{
              bgcolor: '#0A2540',
              color: 'white',
              py: 1.2,
              borderRadius: 2.5,
              textTransform: 'none',
              '&:hover': { bgcolor: '#1E293B' }
            }}
          >
            Confirm Ride
          </Button>
          <Button
            variant="outlined"
            sx={{
              borderColor: '#E2E8F0',
              color: '#1E293B',
              py: 1.2,
              px: 3,
              borderRadius: 2.5,
              textTransform: 'none',
              '&:hover': { borderColor: '#0A2540', bgcolor: 'transparent' }
            }}
          >
            Skip
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-foreground mb-3">Upcoming Ride</h3>
        <div className="p-4 bg-card border border-border rounded-xl">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
              <User className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-foreground mb-1">Rajesh Kumar</p>
              <p className="text-xs text-muted-foreground mb-1">EV Sedan • MH12 EV 5678</p>
              <div className="flex items-center gap-1">
                <span className="text-xs text-primary">★ 4.9</span>
                <span className="text-xs text-muted-foreground">(520 trips)</span>
              </div>
            </div>
            <button onClick={() => navigate('/driver-details')} className="text-xs text-primary">
              View
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Pickup</p>
                <p className="text-sm text-foreground">123 Green Valley, Mumbai</p>
              </div>
              <span className="text-xs text-muted-foreground">8:30 AM</span>
            </div>
            <div className="w-px h-6 bg-border ml-1" />
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-secondary" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Drop</p>
                <p className="text-sm text-foreground">GenZen Office, Pune</p>
              </div>
              <span className="text-xs text-muted-foreground">9:45 AM</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/tracking')}
            className="w-full mt-4 py-2.5 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors"
          >
            Track Live
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="p-4 bg-card border border-border rounded-xl">
          <div className="w-10 h-10 rounded-xl bg-primary/10 mb-3 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-primary" />
          </div>
          <p className="text-2xl text-foreground mb-1">24</p>
          <p className="text-xs text-muted-foreground">Rides this month</p>
        </div>

        <div className="p-4 bg-card border border-border rounded-xl">
          <div className="w-10 h-10 rounded-xl bg-secondary/10 mb-3 flex items-center justify-center">
            <Zap className="w-5 h-5 text-secondary" />
          </div>
          <p className="text-2xl text-foreground mb-1">450</p>
          <p className="text-xs text-muted-foreground">CO₂ saved (kg)</p>
        </div>
      </div>

      <div className="p-4 rounded-xl border border-accent/30 bg-accent/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-lg bg-accent/30 flex items-center justify-center">
            <AlertCircle className="w-4 h-4 text-accent-foreground" />
          </div>
          <p className="text-sm text-foreground">Ride Approval Status</p>
        </div>
        <p className="text-xs text-muted-foreground">
          Your office commute is approved and active. Contact HR for any changes.
        </p>
      </div>

      <button
        onClick={() => navigate('/sos')}
        className="w-full mt-4 p-4 rounded-xl border-2 border-destructive bg-destructive/5 flex items-center justify-center gap-2"
      >
        <AlertCircle className="w-5 h-5 text-destructive" />
        <span className="text-destructive">Emergency SOS</span>
      </button>
    </div>
  );
}
