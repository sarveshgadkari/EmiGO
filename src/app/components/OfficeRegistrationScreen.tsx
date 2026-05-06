import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Building2, Mail, IdCard, Briefcase, MapPin, Clock, UserCog } from 'lucide-react';
import { Button } from '@mui/material';

export function OfficeRegistrationScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: '',
    officialEmail: '',
    employeeId: '',
    department: '',
    officeLocation: '',
    shiftTiming: '',
    pickupAddress: '',
    reportingManager: ''
  });

  const handleSubmit = () => {
    navigate('/home');
  };

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-xl hover:bg-muted">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="text-foreground">Office Registration</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 px-4 py-3 bg-accent/20 rounded-xl border border-accent/30 mb-6">
            <div className="w-10 h-10 rounded-lg bg-accent/30 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-accent-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-foreground">Corporate Transport</p>
              <p className="text-xs text-muted-foreground">Verification required by your company</p>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm text-foreground">Company Name *</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <Building2 className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="e.g., GenZen EmiGOMobility Pvt. Ltd."
                value={formData.companyName}
                onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-foreground">Official Email ID *</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <input
                type="email"
                placeholder="you@company.com"
                value={formData.officialEmail}
                onChange={(e) => setFormData({...formData, officialEmail: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-foreground">Employee ID *</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <IdCard className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="EMP12345"
                value={formData.employeeId}
                onChange={(e) => setFormData({...formData, employeeId: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-foreground">Department *</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <Briefcase className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="e.g., Engineering, Sales, HR"
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-foreground">Office Location *</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Office address"
                value={formData.officeLocation}
                onChange={(e) => setFormData({...formData, officeLocation: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-foreground">Shift Timing *</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <Clock className="w-5 h-5 text-muted-foreground" />
              <select
                value={formData.shiftTiming}
                onChange={(e) => setFormData({...formData, shiftTiming: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground"
              >
                <option value="">Select shift timing</option>
                <option value="morning">Morning (9 AM - 6 PM)</option>
                <option value="evening">Evening (2 PM - 11 PM)</option>
                <option value="night">Night (10 PM - 7 AM)</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-foreground">Pickup Address *</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Where should we pick you up?"
                value={formData.pickupAddress}
                onChange={(e) => setFormData({...formData, pickupAddress: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-foreground">Reporting Manager (Optional)</label>
            <div className="flex items-center gap-3 px-4 py-3 bg-input-background rounded-xl border border-border">
              <UserCog className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Manager's name or email"
                value={formData.reportingManager}
                onChange={(e) => setFormData({...formData, reportingManager: e.target.value})}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-xl border border-border">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Building2 className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm text-foreground mb-1">Verification Process</p>
              <p className="text-xs text-muted-foreground">
                Your company admin will verify these details. You'll receive a notification once approved (usually within 24 hours).
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-border">
        <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit}
          disabled={!formData.companyName || !formData.officialEmail || !formData.employeeId || !formData.department || !formData.officeLocation || !formData.shiftTiming || !formData.pickupAddress}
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
          Submit for Verification
        </Button>
      </div>
    </div>
  );
}
