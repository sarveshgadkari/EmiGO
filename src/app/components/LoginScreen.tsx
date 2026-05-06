import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Zap, Phone, Mail } from 'lucide-react';
import { Button } from '@mui/material';

export function LoginScreen() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');

  const digitsOnly = phoneNumber.replace(/\D/g, '');
  const isValidPhoneNumber = digitsOnly.length === 10;

  const handleLogin = () => {
    if (isValidPhoneNumber) {
      navigate('/otp-verify');
    }
  };

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="flex-1 flex flex-col px-6 py-8">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #00C853 0%, #00E676 100%)' }}>
            <Zap className="w-7 h-7 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-foreground">EmiGO</h2>
            <p className="text-xs text-muted-foreground">Safe + Smart + Electric</p>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center gap-8">
          <div>
            <h1 className="text-foreground mb-2">Welcome Back</h1>
            <p className="text-muted-foreground">Login to continue your journey</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm text-foreground">Mobile Number</label>
              <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <input
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={phoneNumber}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                  maxLength={10}
                />
              </div>
            </div>

            <Button
              variant="contained"
              fullWidth
              onClick={handleLogin}
              disabled={!isValidPhoneNumber}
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
              Continue with Mobile
            </Button>

            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-border" />
              <span className="text-sm text-muted-foreground">or</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <Button
              variant="outlined"
              fullWidth
              startIcon={
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              }
              sx={{
                borderColor: '#E2E8F0',
                color: '#1E293B',
                py: 1.5,
                borderRadius: 3,
                textTransform: 'none',
                '&:hover': { borderColor: '#00C853', bgcolor: 'transparent' }
              }}
            >
              Continue with Google
            </Button>

            <Button
              variant="outlined"
              fullWidth
              startIcon={<Mail className="w-5 h-5" />}
              sx={{
                borderColor: '#E2E8F0',
                color: '#1E293B',
                py: 1.5,
                borderRadius: 3,
                textTransform: 'none',
                '&:hover': { borderColor: '#00C853', bgcolor: 'transparent' }
              }}
            >
              Continue with Email
            </Button>
          </div>
        </div>

        <p className="text-xs text-center text-muted-foreground mt-8">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
