import { useNavigate } from 'react-router';
import { Phone, MessageCircle, Star, Zap, MapPin, User, Clock, Navigation, Battery, CheckCircle } from 'lucide-react';
import { Button } from '@mui/material';

export function TrackingScreen() {
  const navigate = useNavigate();

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="relative h-[50%] bg-gradient-to-br from-primary/10 to-secondary/10 flex flex-col">
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
            <span className="text-foreground">←</span>
          </button>
          <div className="px-4 py-2 rounded-full bg-white shadow-lg flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground">3 min to pickup</span>
          </div>
        </div>

        {/* Enhanced Map Visualization */}
        <div className="flex-1 relative flex items-center justify-center">
          <div className="text-8xl opacity-20">🗺️</div>
          {/* Route Path Simulation */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-1 bg-primary rounded-full opacity-60"></div>
          </div>
          {/* Live Vehicle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg animate-pulse">
            <Navigation className="w-4 h-4 text-white" />
          </div>
          {/* Pickup Point */}
          <div className="absolute top-1/3 left-1/4 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
            <CheckCircle className="w-3 h-3 text-white" />
          </div>
          {/* Drop Point */}
          <div className="absolute bottom-1/3 right-1/4 w-6 h-6 rounded-full bg-destructive flex items-center justify-center shadow-lg">
            <MapPin className="w-3 h-3 text-white" />
          </div>
        </div>

        {/* Enhanced Status Card */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="p-4 bg-white rounded-2xl shadow-xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
              <div className="flex-1">
                <p className="text-sm text-foreground font-medium">Driver approaching pickup</p>
                <p className="text-xs text-muted-foreground">MH12 EV 5678 • 800m away</p>
              </div>
              <button onClick={() => navigate('/driver-details')} className="text-xs text-primary font-medium">View Details</button>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Battery className="w-3 h-3 text-green-500" />
                <span>85% charged</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>ETA: 8:33 AM</span>
              </div>
              <div className="flex items-center gap-1">
                <Zap className="w-3 h-3 text-primary" />
                <span>Zero emissions</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-card rounded-t-3xl -mt-6 shadow-2xl overflow-y-auto">
        <div className="px-6 py-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
              <User className="w-8 h-8 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-foreground mb-1">Rajesh Kumar</h3>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm text-foreground">4.9</span>
                </div>
                <span className="text-sm text-muted-foreground">• EV Sedan</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary">
                <Phone className="w-5 h-5 text-foreground" />
              </button>
              <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary">
                <MessageCircle className="w-5 h-5 text-foreground" />
              </button>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground mb-1">Pickup</p>
                <p className="text-sm text-foreground">123 Green Valley, Mumbai</p>
              </div>
              <span className="text-xs text-muted-foreground">8:30 AM</span>
            </div>

            <div className="ml-4 w-px h-8 bg-border" />

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-destructive" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground mb-1">Drop</p>
                <p className="text-sm text-foreground">Tech Park, Pune</p>
              </div>
              <span className="text-xs text-muted-foreground">9:45 AM</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 p-4 bg-muted/30 rounded-xl">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Distance</p>
              <p className="text-sm text-foreground">8.5 km</p>
            </div>
            <div className="text-center border-x border-border">
              <p className="text-xs text-muted-foreground mb-1">Time</p>
              <p className="text-sm text-foreground">25 min</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Fare</p>
              <p className="text-sm text-primary flex items-center justify-center gap-1">
                ₹250 <Zap className="w-3 h-3" />
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl border border-accent/30 bg-accent/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/30 flex items-center justify-center">
                <Zap className="w-5 h-5" style={{ color: '#00C853' }} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-foreground mb-1">Zero Emission Ride</p>
                <p className="text-xs text-muted-foreground">You're saving ~2.5 kg CO₂</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-border bg-card">
        <Button
          variant="outlined"
          fullWidth
          sx={{
            borderColor: '#EF4444',
            color: '#EF4444',
            py: 1.5,
            borderRadius: 3,
            textTransform: 'none',
            '&:hover': { borderColor: '#DC2626', bgcolor: 'transparent' }
          }}
        >
          Cancel Ride
        </Button>
      </div>
    </div>
  );
}
