import { useNavigate } from 'react-router';
import { ArrowLeft, AlertCircle, Phone, MapPin, Shield, Bell } from 'lucide-react';
import { Button } from '@mui/material';

export function SOSScreen() {
  const navigate = useNavigate();

  const emergencyContacts = [
    { name: 'Police', number: '100', icon: '🚓' },
    { name: 'Ambulance', number: '108', icon: '🚑' },
    { name: 'EmiGO Support', number: '1800-XXX-XXXX', icon: '🆘' }
  ];

  const savedContacts = [
    { name: 'Mom', number: '+91 98765 12345' },
    { name: 'Emergency Contact', number: '+91 98765 67890' }
  ];

  return (
    <div className="h-full w-full bg-destructive/5 flex flex-col">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border bg-card">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-xl hover:bg-muted">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="text-foreground">Emergency SOS</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="p-6 rounded-2xl border-2 border-destructive bg-card mb-6 text-center">
          <div className="w-20 h-20 rounded-full bg-destructive/10 mx-auto mb-4 flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-destructive" />
          </div>
          <h2 className="text-foreground mb-2">Emergency Alert</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Press the button below if you need immediate help. Your location and ride details will be shared with emergency contacts.
          </p>
          <Button
            variant="contained"
            fullWidth
            sx={{
              bgcolor: '#EF4444',
              color: 'white',
              py: 2,
              borderRadius: 3,
              textTransform: 'none',
              '&:hover': { bgcolor: '#DC2626' }
            }}
          >
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              <span>Activate Emergency SOS</span>
            </div>
          </Button>
        </div>

        <div className="mb-6">
          <h3 className="text-foreground mb-3">Emergency Services</h3>
          <div className="space-y-3">
            {emergencyContacts.map((contact, i) => (
              <a
                key={i}
                href={`tel:${contact.number}`}
                className="w-full p-4 bg-card border border-border rounded-xl flex items-center gap-3 hover:border-primary transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl">
                  {contact.icon}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm text-foreground mb-1">{contact.name}</p>
                  <p className="text-xs text-muted-foreground">{contact.number}</p>
                </div>
                <Phone className="w-5 h-5 text-primary" />
              </a>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-foreground mb-3">Saved Emergency Contacts</h3>
          <div className="space-y-3">
            {savedContacts.map((contact, i) => (
              <a
                key={i}
                href={`tel:${contact.number}`}
                className="w-full p-4 bg-card border border-border rounded-xl flex items-center gap-3 hover:border-primary transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm text-foreground mb-1">{contact.name}</p>
                  <p className="text-xs text-muted-foreground">{contact.number}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-foreground mb-1">Safety Features Active</p>
              <p className="text-xs text-muted-foreground">
                Your location is being tracked and shared with emergency contacts during your ride.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <p className="text-sm text-foreground mb-1">Current Location</p>
              <p className="text-xs text-muted-foreground">
                123 Green Valley, Mumbai, Maharashtra
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 rounded-xl border border-muted-foreground/20 bg-muted/30">
          <p className="text-xs text-center text-muted-foreground">
            For non-emergency support, contact EmiGO customer care at 1800-XXX-XXXX
          </p>
        </div>
      </div>
    </div>
  );
}
