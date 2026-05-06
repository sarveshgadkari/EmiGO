import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Calendar, MapPin, Clock, Star, Zap, ChevronRight, CheckCircle, Car, Building } from 'lucide-react';
import { Tabs, Tab } from '@mui/material';

export function RidesScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [currentMode, setCurrentMode] = useState<'personal' | 'office'>('personal');

  useEffect(() => {
    const savedMode = localStorage.getItem('emigo_preferred_mode') as 'personal' | 'office';
    if (savedMode) {
      setCurrentMode(savedMode);
    }
  }, []);

  const allRides = [
    {
      id: 1,
      type: 'Office',
      pickup: '123 Green Valley, Mumbai',
      drop: 'GenZen Office, Pune',
      date: 'Tomorrow',
      time: '8:30 AM',
      driver: 'Rajesh Kumar',
      vehicle: 'MH12 EV 5678',
      status: 'upcoming'
    },
    {
      id: 2,
      type: 'Personal',
      pickup: 'Home',
      drop: 'Airport',
      date: 'Today',
      time: '2:30 PM',
      driver: 'Amit Sharma',
      vehicle: 'MH14 EV 1234',
      fare: '₹450',
      rating: 5,
      status: 'completed'
    },
    {
      id: 3,
      type: 'Office',
      pickup: 'Home',
      drop: 'Office',
      date: 'Yesterday',
      time: '9:00 AM',
      driver: 'Rajesh Kumar',
      vehicle: 'MH12 EV 5678',
      fare: '₹250',
      rating: 5,
      status: 'completed'
    },
    {
      id: 4,
      type: 'Personal',
      pickup: 'Mall',
      drop: 'Home',
      date: 'May 4',
      time: '6:45 PM',
      driver: 'Priya Desai',
      vehicle: 'MH15 EV 9876',
      fare: '₹180',
      rating: 4,
      status: 'completed'
    }
  ];

  const upcomingRides = allRides.filter(ride => ride.status === 'upcoming' && (currentMode === 'office' ? ride.type === 'Office' : ride.type === 'Personal'));
  const completedRides = allRides.filter(ride => ride.status === 'completed' && (currentMode === 'office' ? ride.type === 'Office' : ride.type === 'Personal'));

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-xl hover:bg-muted">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="text-foreground">{currentMode === 'office' ? 'Office Commute' : 'My Rides'}</h2>
      </div>

      <Tabs
        value={activeTab}
        onChange={(_, value) => setActiveTab(value)}
        variant="fullWidth"
        sx={{
          borderBottom: '1px solid',
          borderColor: 'var(--color-border)',
          '& .MuiTab-root': {
            textTransform: 'none',
            color: '#64748B',
            '&.Mui-selected': { color: '#00C853' }
          },
          '& .MuiTabs-indicator': { bgcolor: '#00C853' }
        }}
      >
        <Tab label="Upcoming" />
        <Tab label="Completed" />
      </Tabs>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        {activeTab === 0 ? (
          upcomingRides.length > 0 ? (
            <div className="space-y-4">
              {upcomingRides.map((ride) => (
                <div key={ride.id} className="p-5 bg-card border border-border rounded-2xl shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                        <Building className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs rounded-full font-medium">
                          {ride.type} Ride
                        </span>
                        <p className="text-xs text-muted-foreground mt-1">{ride.date} at {ride.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="w-3 h-3 rounded-full bg-green-500 mb-1"></div>
                      <span className="text-xs text-green-600 font-medium">Confirmed</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-5">
                    <div className="flex items-start gap-4">
                      <div className="w-3 h-3 rounded-full bg-primary mt-2"></div>
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Pickup</p>
                        <p className="text-sm text-foreground font-medium">{ride.pickup}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{ride.time}</span>
                    </div>

                    <div className="ml-1.5 w-px h-6 bg-border"></div>

                    <div className="flex items-start gap-4">
                      <div className="w-3 h-3 rounded-full bg-secondary mt-2"></div>
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Drop</p>
                        <p className="text-sm text-foreground font-medium">{ride.drop}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-muted/30 rounded-xl flex items-center gap-4">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face" alt="Driver" className="w-10 h-10 rounded-full object-cover" />
                    <div className="flex-1">
                      <p className="text-sm text-foreground font-medium">{ride.driver}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Zap className="w-3 h-3 text-primary" />
                        {ride.vehicle}
                      </p>
                    </div>
                    <button onClick={() => navigate('/tracking')} className="px-4 py-2 bg-primary text-white text-xs rounded-lg hover:bg-accent transition-colors">
                      Track
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full">
              <div className="w-20 h-20 rounded-2xl bg-muted/50 flex items-center justify-center mb-4">
                <Calendar className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-foreground mb-2">No Upcoming Rides</h3>
              <p className="text-sm text-muted-foreground text-center mb-6">
                Book your next EV ride now
              </p>
              <button
                onClick={() => navigate('/book-ride')}
                className="px-6 py-2.5 bg-primary text-white rounded-xl hover:bg-accent transition-colors"
              >
                Book a Ride
              </button>
            </div>
          )
        ) : (
          <div className="space-y-4">
            {completedRides.map((ride) => (
              <div key={ride.id} className="p-5 bg-card border border-border rounded-2xl shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      ride.type === 'Office' ? 'bg-secondary/10' : 'bg-primary/10'
                    }`}>
                      {ride.type === 'Office' ? (
                        <Building className="w-5 h-5 text-secondary" />
                      ) : (
                        <Car className="w-5 h-5 text-primary" />
                      )}
                    </div>
                    <div>
                      <span className={`px-3 py-1 text-xs rounded-full font-medium ${
                        ride.type === 'Office'
                          ? 'bg-secondary/10 text-secondary'
                          : 'bg-primary/10 text-primary'
                      }`}>
                        {ride.type} Ride
                      </span>
                      <p className="text-xs text-muted-foreground mt-1">{ride.date} at {ride.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg text-foreground font-semibold">{ride.fare}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      <span className="text-xs text-green-600">Completed</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 mb-5">
                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 rounded-full bg-muted-foreground mt-2"></div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">From</p>
                      <p className="text-sm text-foreground font-medium">{ride.pickup}</p>
                    </div>
                  </div>

                  <div className="ml-1.5 w-px h-4 bg-border"></div>

                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 rounded-full bg-muted-foreground mt-2"></div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">To</p>
                      <p className="text-sm text-foreground font-medium">{ride.drop}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face" alt="Driver" className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <p className="text-sm text-foreground font-medium">{ride.driver}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Zap className="w-3 h-3 text-primary" />
                        {ride.vehicle}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(ride.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
