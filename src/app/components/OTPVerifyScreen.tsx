import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@mui/material';

export function OTPVerifyScreen() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleVerify = () => {
    if (otp.every(digit => digit !== '')) {
      navigate('/registration');
    }
  };

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-xl hover:bg-muted">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="text-foreground">Verify OTP</h2>
      </div>

      <div className="flex-1 px-6 py-8 flex flex-col min-w-0">
        <div className="mb-8">
          <h1 className="text-foreground mb-2">Enter Verification Code</h1>
          <p className="text-muted-foreground">We've sent a 6-digit code to +91 98765 43210</p>
        </div>

        <div className="flex justify-between gap-2 mb-8">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              className="w-11 h-14 text-center bg-input-background border border-border rounded-xl text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          ))}
        </div>

        <button className="text-sm mb-8" style={{ color: '#00C853' }}>
          Resend OTP (28s)
        </button>

        <div className="mt-auto">
          <Button
            variant="contained"
            fullWidth
            onClick={handleVerify}
            disabled={!otp.every(digit => digit !== '')}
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
            Verify & Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
