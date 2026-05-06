import { useNavigate } from 'react-router';
import { ArrowLeft, User, Mail, Phone, MapPin, Briefcase, Settings, HelpCircle, Shield, LogOut, ChevronRight, Star, Zap, CreditCard, FileText, Heart, Users, Building } from 'lucide-react';

export function ProfileScreen() {
  const navigate = useNavigate();

  const menuItems = [
    {
      section: 'Personal Profile',
      items: [
        { icon: User, label: 'Edit Personal Profile', path: '/edit-profile' },
        { icon: MapPin, label: 'Saved Addresses', path: '/addresses' },
        { icon: Heart, label: 'Ride Preferences', path: '/preferences' },
        { icon: Users, label: 'Emergency Contacts', path: '/emergency-contacts' }
      ]
    },
    {
      section: 'Office Profile',
      items: [
        { icon: Building, label: 'Office Details', path: '/office-details', badge: 'Verified' },
        { icon: Briefcase, label: 'Company Verification', path: '/company-verification', badge: 'Active' },
        { icon: Shield, label: 'Corporate Policies', path: '/policies' }
      ]
    },
    {
      section: 'Payments & Documents',
      items: [
        { icon: CreditCard, label: 'Payment Methods', path: '/payments' },
        { icon: FileText, label: 'Documents', path: '/documents' }
      ]
    },
    {
      section: 'Support & Settings',
      items: [
        { icon: HelpCircle, label: 'Help & Support', path: '/support' },
        { icon: Settings, label: 'Settings', path: '/settings' },
        { icon: Shield, label: 'Privacy & Security', path: '/privacy' }
      ]
    }
  ];

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-xl hover:bg-muted">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="text-foreground">Profile</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="px-6 py-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center">
                <User className="w-10 h-10 text-muted-foreground" />
              </div>
              <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-primary border-2 border-background flex items-center justify-center">
                <Star className="w-3 h-3 text-white fill-white" />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-foreground mb-1">Priya Sharma</h2>
              <p className="text-sm text-muted-foreground mb-2">Gold Member</p>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm text-foreground">4.8</span>
                <span className="text-sm text-muted-foreground">• 47 rides</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="p-3 bg-card border border-border rounded-xl text-center">
              <div className="w-8 h-8 rounded-lg bg-primary/10 mx-auto mb-2 flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary" />
              </div>
              <p className="text-lg text-foreground mb-1">47</p>
              <p className="text-xs text-muted-foreground">Total Rides</p>
            </div>
            <div className="p-3 bg-card border border-border rounded-xl text-center">
              <div className="w-8 h-8 rounded-lg bg-accent/10 mx-auto mb-2 flex items-center justify-center">
                <Zap className="w-4 h-4 text-accent-foreground" />
              </div>
              <p className="text-lg text-foreground mb-1">120kg</p>
              <p className="text-xs text-muted-foreground">CO₂ Saved</p>
            </div>
            <div className="p-3 bg-card border border-border rounded-xl text-center">
              <div className="w-8 h-8 rounded-lg bg-secondary/10 mx-auto mb-2 flex items-center justify-center">
                <Star className="w-4 h-4 text-secondary" />
              </div>
              <p className="text-lg text-foreground mb-1">Gold</p>
              <p className="text-xs text-muted-foreground">Member</p>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-foreground">priya.sharma@example.com</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl">
              <Phone className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-foreground">+91 98765 43210</span>
            </div>
          </div>

          {menuItems.map((section, i) => (
            <div key={i} className="mb-6">
              <h3 className="text-foreground mb-3 px-1">{section.section}</h3>
              <div className="space-y-2">
                {section.items.map((item, j) => (
                  <button
                    key={j}
                    onClick={() => navigate(item.path)}
                    className="w-full p-4 bg-card border border-border rounded-xl flex items-center gap-3 hover:border-primary transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <span className="flex-1 text-left text-sm text-foreground">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>
          ))}

          <button className="w-full p-4 bg-card border border-destructive/30 rounded-xl flex items-center justify-center gap-2 text-destructive hover:bg-destructive/5 transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
