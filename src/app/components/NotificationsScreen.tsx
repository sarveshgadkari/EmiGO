import { useNavigate } from 'react-router';
import { ArrowLeft, Bell, Car, Gift, AlertCircle, CheckCircle, Zap, Building, CreditCard, Shield, Users } from 'lucide-react';

export function NotificationsScreen() {
  const navigate = useNavigate();

  const notificationCategories = [
    {
      category: 'Ride Updates',
      icon: Car,
      items: [
        {
          id: 1,
          icon: Car,
          iconBg: 'bg-primary/10',
          iconColor: 'text-primary',
          title: 'Driver Assigned',
          message: 'Rajesh Kumar will pick you up in 5 minutes',
          time: '2 min ago',
          unread: true
        },
        {
          id: 4,
          icon: Zap,
          iconBg: 'bg-primary/10',
          iconColor: 'text-primary',
          title: 'Ride Completed',
          message: 'You saved 2.5kg CO₂ with your EV ride today!',
          time: 'Yesterday',
          unread: false
        }
      ]
    },
    {
      category: 'Office Commute Alerts',
      icon: Building,
      items: [
        {
          id: 3,
          icon: CheckCircle,
          iconBg: 'bg-secondary/10',
          iconColor: 'text-secondary',
          title: 'Office Registration Approved',
          message: 'Your office commute access is now active',
          time: '3 hours ago',
          unread: false
        },
        {
          id: 7,
          icon: Building,
          iconBg: 'bg-secondary/10',
          iconColor: 'text-secondary',
          title: 'Morning Shift Reminder',
          message: 'Your office ride departs in 30 minutes',
          time: '30 min ago',
          unread: true
        }
      ]
    },
    {
      category: 'Payment Updates',
      icon: CreditCard,
      items: [
        {
          id: 5,
          icon: AlertCircle,
          iconBg: 'bg-destructive/10',
          iconColor: 'text-destructive',
          title: 'Wallet Low Balance',
          message: 'Your wallet balance is ₹50. Add money for seamless rides.',
          time: '2 days ago',
          unread: false
        },
        {
          id: 8,
          icon: CreditCard,
          iconBg: 'bg-primary/10',
          iconColor: 'text-primary',
          title: 'Payment Successful',
          message: '₹250 debited for your recent ride',
          time: '1 day ago',
          unread: false
        }
      ]
    },
    {
      category: 'Approval Notifications',
      icon: Shield,
      items: [
        {
          id: 9,
          icon: Shield,
          iconBg: 'bg-accent/10',
          iconColor: 'text-accent-foreground',
          title: 'Ride Approval Pending',
          message: 'Your evening commute request is under review',
          time: '4 hours ago',
          unread: true
        }
      ]
    },
    {
      category: 'Emergency Alerts',
      icon: AlertCircle,
      items: [
        {
          id: 10,
          icon: AlertCircle,
          iconBg: 'bg-destructive/10',
          iconColor: 'text-destructive',
          title: 'Emergency SOS Activated',
          message: 'Emergency services have been notified',
          time: '1 week ago',
          unread: false
        }
      ]
    },
    {
      category: 'Corporate Announcements',
      icon: Users,
      items: [
        {
          id: 2,
          icon: Gift,
          iconBg: 'bg-accent/10',
          iconColor: 'text-accent-foreground',
          title: 'Special Offer!',
          message: 'Get 20% off on your next 3 rides. Use code: EV20',
          time: '1 hour ago',
          unread: true
        },
        {
          id: 6,
          icon: Bell,
          iconBg: 'bg-muted',
          iconColor: 'text-muted-foreground',
          title: 'New Feature Available',
          message: 'Schedule rides up to 7 days in advance!',
          time: '3 days ago',
          unread: false
        }
      ]
    }
  ];

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-xl hover:bg-muted">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex-1">
          <h2 className="text-foreground">Notifications</h2>
        </div>
        <button className="text-sm text-primary">Mark all read</button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {notificationCategories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-6">
            <div className="px-6 py-3 bg-muted/30 border-b border-border">
              <div className="flex items-center gap-2">
                <category.icon className="w-4 h-4 text-muted-foreground" />
                <h3 className="text-sm text-foreground font-medium">{category.category}</h3>
                <span className="text-xs text-muted-foreground ml-auto">
                  {category.items.filter(item => item.unread).length} new
                </span>
              </div>
            </div>
            {category.items.map((notification) => (
              <button
                key={notification.id}
                className={`w-full px-6 py-4 flex items-start gap-3 border-b border-border hover:bg-muted/30 transition-colors ${
                  notification.unread ? 'bg-primary/5' : ''
                }`}
              >
                <div className={`w-10 h-10 rounded-xl ${notification.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <notification.icon className={`w-5 h-5 ${notification.iconColor}`} />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm text-foreground">{notification.title}</p>
                    {notification.unread && (
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{notification.message}</p>
                  <span className="text-xs text-muted-foreground">{notification.time}</span>
                </div>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
