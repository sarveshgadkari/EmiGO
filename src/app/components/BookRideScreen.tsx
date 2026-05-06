import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Search, Clock, Zap, Users } from 'lucide-react';
import { Button } from '@mui/material';

export function BookRideScreen() {
  const navigate = useNavigate();
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('sedan');

  const vehicles = [
    { id: 'sedan', name: 'EV Sedan', capacity: '4', price: '₹250', time: '3 min', icon: '🚗' },
    { id: 'suv', name: 'EV SUV', capacity: '6', price: '₹380', time: '5 min', icon: '🚙' },
    { id: 'share', name: 'EV Share', capacity: '3', price: '₹120', time: '8 min', icon: '👥' }
  ];

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-xl hover:bg-muted">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="text-foreground">Book a Ride</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="px-6 py-6 space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <input
                type="text"
                placeholder="Pickup location"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
              <Search className="w-5 h-5 text-muted-foreground" />
            </div>

            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <div className="w-2 h-2 rounded-full bg-destructive" />
              <input
                type="text"
                placeholder="Where to?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
              <Search className="w-5 h-5 text-muted-foreground" />
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl">
            <Clock className="w-5 h-5 text-muted-foreground" />
            <span className="flex-1 text-sm text-foreground">Now</span>
            <button className="text-sm text-primary">Schedule for later</button>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-border">
          <h3 className="text-foreground mb-4">Choose Vehicle</h3>
          <div className="space-y-3">
            {vehicles.map((vehicle) => (
              <button
                key={vehicle.id}
                onClick={() => setSelectedVehicle(vehicle.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  selectedVehicle === vehicle.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border bg-card hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{vehicle.icon}</div>
                  <div className="flex-1 text-left">
                    <p className="text-sm text-foreground mb-1">{vehicle.name}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {vehicle.capacity}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {vehicle.time} away
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-foreground">{vehicle.price}</p>
                    <div className="flex items-center gap-1 text-xs text-primary">
                      <Zap className="w-3 h-3" />
                      EV
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="px-6 py-3">
          <div className="p-4 rounded-xl bg-accent/10 border border-accent/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-foreground">Estimated Fare</span>
              <span className="text-foreground">₹250</span>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Distance: 8.5 km</span>
              <span>Time: ~25 min</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-border">
        <Button
          variant="contained"
          fullWidth
          onClick={() => navigate('/tracking')}
          disabled={!pickup || !destination}
          sx={{
            bgcolor: '#00C853',
            color: 'white',
            py: 1.5,
            borderRadius: 3,
            textTransform: 'none',
            '&:hover': { bgcolor: '#00E676' },
            '&.Mui-disabled': { bgcolor: '#E2E8F0', color: '#94A3B8' }
          }}
        >
          Book EV Ride
        </Button>
      </div>
    </div>
  );
}
