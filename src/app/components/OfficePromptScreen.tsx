import { useNavigate } from 'react-router';
import { Briefcase, User } from 'lucide-react';
import { Button } from '@mui/material';

export function OfficePromptScreen() {
  const navigate = useNavigate();

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-20 h-20 rounded-full mb-6 flex items-center justify-center"
             style={{ background: 'linear-gradient(135deg, #00C853 0%, #00E676 100%)' }}>
          <Briefcase className="w-10 h-10 text-white" />
        </div>

        <h1 className="text-foreground text-center mb-3">Do you use EmiGO for Office Commute?</h1>
        <p className="text-muted-foreground text-center mb-12 max-w-sm">
          If your company provides EmiGO transport, you can register your office details to access corporate rides
        </p>

        <div className="w-full space-y-4">
          <Button
            variant="contained"
            fullWidth
            onClick={() => navigate('/office-registration')}
            startIcon={<Briefcase className="w-5 h-5" />}
            sx={{
              bgcolor: '#00C853',
              color: 'white',
              py: 1.5,
              borderRadius: 3,
              textTransform: 'none',
              '&:hover': { bgcolor: '#00E676' }
            }}
          >
            Yes, Register for Office Mode
          </Button>

          <Button
            variant="outlined"
            fullWidth
            onClick={() => navigate('/home')}
            startIcon={<User className="w-5 h-5" />}
            sx={{
              borderColor: '#E2E8F0',
              color: '#1E293B',
              py: 1.5,
              borderRadius: 3,
              textTransform: 'none',
              '&:hover': { borderColor: '#00C853', bgcolor: 'transparent' }
            }}
          >
            Skip for Now - Personal Mode Only
          </Button>
        </div>
      </div>

      <p className="text-xs text-center text-muted-foreground px-6 pb-6">
        You can always add office details later from your profile settings
      </p>
    </div>
  );
}
