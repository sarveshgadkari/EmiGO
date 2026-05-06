import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, User, Phone, Mail, MapPin, UserPlus, Camera } from 'lucide-react';
import { Button } from '@mui/material';

export function RegistrationScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    homeAddress: '',
    emergencyContact: ''
  });

  const handleSubmit = () => {
    navigate('/office-prompt');
  };

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-xl hover:bg-muted">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="text-foreground">Complete Profile</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
              <User className="w-10 h-10 text-muted-foreground" />
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center border-2 border-background">
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>
          <p className="text-sm text-muted-foreground mt-3">Upload Profile Photo</p>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm text-foreground">Full Name *</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <User className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-foreground">Mobile Number *</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <Phone className="w-5 h-5 text-muted-foreground" />
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.mobile}
                onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                disabled
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-foreground">Email (Optional)</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <input
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-foreground">Home Address *</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Enter your home address"
                value={formData.homeAddress}
                onChange={(e) => setFormData({...formData, homeAddress: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-foreground">Emergency Contact *</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <UserPlus className="w-5 h-5 text-muted-foreground" />
              <input
                type="tel"
                placeholder="Emergency contact number"
                value={formData.emergencyContact}
                onChange={(e) => setFormData({...formData, emergencyContact: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-border">
        <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit}
          disabled={!formData.fullName || !formData.homeAddress || !formData.emergencyContact}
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
          Continue
        </Button>
      </div>
    </div>
  );
}
