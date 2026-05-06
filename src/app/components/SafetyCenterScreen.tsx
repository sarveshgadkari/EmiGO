import { useNavigate } from 'react-router';
import { ArrowLeft, AlertTriangle, Phone, Share, Users, Shield, MessageCircle, MapPin, Clock, Zap } from 'lucide-react';
import { Button } from '@mui/material';

export function SafetyCenterScreen() {
  const navigate = useNavigate();

  const safetyFeatures = [
    {
      icon: AlertTriangle,
      title: 'Emergency SOS',
      description: 'Instantly alert emergency services and contacts',
      action: 'Activate SOS',
      color: 'destructive',
      bgColor: 'bg-destructive/10'
    },
    {
      icon: Share,
      title: 'Share Live Ride',
      description: 'Share your real-time location with trusted contacts',
      action: 'Share Location',
      color: 'primary',
      bgColor: 'bg-primary/10'
    },
    {
      icon: Phone,
      title: 'Emergency Contacts',
      description: 'Quick access to your emergency contact list',
      action: 'View Contacts',
      color: 'secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      icon: Shield,
      title: 'Ride Verification',
      description: 'Verify driver and vehicle before starting ride',
      action: 'Verify Ride',
      color: 'accent',
      bgColor: 'bg-accent/10'
    }
  ];

  const emergencyContacts = [
    { name: 'Emergency Services', number: '112', type: 'emergency' },
    { name: 'Mom', number: '+91 98765 43210', type: 'personal' },
    { name: 'Dad', number: '+91 98765 43211', type: 'personal' },
    { name: 'GenZen HR', number: '+91 98765 43212', type: 'corporate' }
  ];

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-xl hover:bg-muted">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="text-foreground">Safety Center</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Safety Status */}
        <div className="mb-6 p-4 rounded-2xl border border-primary/20 bg-primary/5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-lg text-primary font-semibold">Safety Status: Active</h3>
              <p className="text-sm text-muted-foreground">Your ride is protected with 24/7 monitoring</p>
            </div>
          </div>
        </div>

        {/* Safety Features Grid */}
        <div className="mb-8">
          <h3 className="text-foreground mb-4">Safety Features</h3>
          <div className="grid grid-cols-2 gap-4">
            {safetyFeatures.map((feature, index) => (
              <div key={index} className="p-4 bg-card border border-border rounded-xl">
                <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-3`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}`} />
                </div>
                <h4 className="text-sm text-foreground font-medium mb-1">{feature.title}</h4>
                <p className="text-xs text-muted-foreground mb-3">{feature.description}</p>
                <Button
                  variant="outlined"
                  size="small"
                  fullWidth
                  sx={{
                    borderColor: `var(--color-${feature.color})`,
                    color: `var(--color-${feature.color})`,
                    py: 0.5,
                    borderRadius: 1.5,
                    textTransform: 'none',
                    fontSize: '0.75rem',
                    '&:hover': {
                      borderColor: `var(--color-${feature.color})`,
                      bgcolor: `${feature.color === 'destructive' ? '#FEF2F2' : feature.color === 'primary' ? '#F0FDF4' : feature.color === 'secondary' ? '#F8FAFC' : '#FEF3C7'}`
                    }
                  }}
                >
                  {feature.action}
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="mb-8">
          <h3 className="text-foreground mb-4">Emergency Contacts</h3>
          <div className="space-y-3">
            {emergencyContacts.map((contact, index) => (
              <div key={index} className="p-4 bg-card border border-border rounded-xl flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  contact.type === 'emergency' ? 'bg-destructive/10' :
                  contact.type === 'corporate' ? 'bg-secondary/10' : 'bg-primary/10'
                }`}>
                  {contact.type === 'emergency' ? (
                    <AlertTriangle className={`w-5 h-5 text-destructive`} />
                  ) : contact.type === 'corporate' ? (
                    <Users className={`w-5 h-5 text-secondary`} />
                  ) : (
                    <Phone className={`w-5 h-5 text-primary`} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-foreground font-medium">{contact.name}</p>
                  <p className="text-xs text-muted-foreground">{contact.number}</p>
                </div>
                <Button
                  variant="outlined"
                  size="small"
                  sx={{
                    borderColor: '#E2E8F0',
                    color: '#1E293B',
                    py: 0.5,
                    px: 2,
                    borderRadius: 1.5,
                    textTransform: 'none',
                    fontSize: '0.75rem',
                    '&:hover': { borderColor: '#00C853', bgcolor: 'transparent' }
                  }}
                >
                  Call
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Tips */}
        <div className="mb-8">
          <h3 className="text-foreground mb-4">Safety Tips</h3>
          <div className="space-y-3">
            <div className="p-4 bg-card border border-border rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-foreground font-medium mb-1">Verify Your Ride</p>
                  <p className="text-xs text-muted-foreground">Always check driver photo, vehicle number, and verification code before starting your journey.</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-card border border-border rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Share className="w-4 h-4 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm text-foreground font-medium mb-1">Share Your Location</p>
                  <p className="text-xs text-muted-foreground">Keep trusted contacts updated with your live location during rides for added security.</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-card border border-border rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-foreground font-medium mb-1">24/7 Support</p>
                  <p className="text-xs text-muted-foreground">Our safety team is available round the clock. Don't hesitate to reach out for any concerns.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Report Incident */}
        <div className="p-4 rounded-xl border border-accent/30 bg-accent/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-accent-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-foreground mb-1">Report an Incident</p>
              <p className="text-xs text-muted-foreground">
                Help us improve safety by reporting any incidents or concerns
              </p>
            </div>
            <Button
              variant="outlined"
              size="small"
              sx={{
                borderColor: '#00E676',
                color: '#00E676',
                py: 0.5,
                px: 2,
                borderRadius: 1.5,
                textTransform: 'none',
                fontSize: '0.75rem',
                '&:hover': { borderColor: '#00E676', bgcolor: '#F0FDF4' }
              }}
            >
              Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}