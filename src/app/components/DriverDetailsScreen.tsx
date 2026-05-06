import { useNavigate } from 'react-router';
import { ArrowLeft, Star, Phone, MessageCircle, Shield, Award, Zap, Battery, CheckCircle, Share, Key, AlertTriangle } from 'lucide-react';
import { Button } from '@mui/material';

export function DriverDetailsScreen() {
  const navigate = useNavigate();

  return (
    <div className="h-full w-full bg-background flex flex-col">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-xl hover:bg-muted">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <h2 className="text-foreground">Driver Details</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="flex flex-col items-center mb-6">
          <div className="relative w-24 h-24 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=face" alt="Driver" className="w-full h-full rounded-2xl object-cover" />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-white" />
            </div>
          </div>
          <h2 className="text-foreground mb-1">Rajesh Kumar</h2>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-foreground">4.9</span>
            </div>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground">520 trips</span>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
              <Shield className="w-3 h-3 text-white" />
            </div>
            <span className="text-xs text-green-600 font-medium">Verified Driver</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-xs text-secondary font-medium">GenZen Partner</span>
          </div>
          <div className="flex gap-3">
            <Button
              variant="contained"
              startIcon={<Phone className="w-4 h-4" />}
              sx={{
                bgcolor: '#00C853',
                color: 'white',
                py: 1,
                px: 3,
                borderRadius: 2.5,
                textTransform: 'none',
                '&:hover': { bgcolor: '#00E676' }
              }}
            >
              Call
            </Button>
            <Button
              variant="outlined"
              startIcon={<MessageCircle className="w-4 h-4" />}
              sx={{
                borderColor: '#E2E8F0',
                color: '#1E293B',
                py: 1,
                px: 3,
                borderRadius: 2.5,
                textTransform: 'none',
                '&:hover': { borderColor: '#00C853', bgcolor: 'transparent' }
              }}
            >
              Message
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-card border border-border rounded-xl">
            <h3 className="text-foreground mb-3">Vehicle Details</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Model</span>
                <span className="text-sm text-foreground">Tata Nexon EV</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Number</span>
                <span className="text-sm text-foreground">MH12 EV 5678</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Color</span>
                <span className="text-sm text-foreground">White</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Type</span>
                <span className="text-sm text-primary flex items-center gap-1">
                  Electric <Zap className="w-3 h-3" />
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Battery</span>
                <div className="flex items-center gap-2">
                  <Battery className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600">85% charged</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Cleanliness</span>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  <span className="text-xs text-muted-foreground ml-1">4.8</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-card border border-border rounded-xl">
            <h3 className="text-foreground mb-3">Safety & Trust</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Safety Score</span>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600 font-medium">98%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Ride Verification</span>
                <div className="flex items-center gap-2">
                  <Key className="w-4 h-4 text-primary" />
                  <span className="text-sm text-primary font-mono">EV-7429</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Emergency Contact</span>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<AlertTriangle className="w-3 h-3" />}
                  sx={{
                    borderColor: '#EF4444',
                    color: '#EF4444',
                    py: 0.5,
                    px: 2,
                    borderRadius: 1.5,
                    textTransform: 'none',
                    fontSize: '0.75rem',
                    '&:hover': { borderColor: '#EF4444', bgcolor: '#FEF2F2' }
                  }}
                >
                  24/7 Support
                </Button>
              </div>
            </div>
          </div>

          <div className="p-4 bg-card border border-border rounded-xl">
            <h3 className="text-foreground mb-3">Achievements</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-primary/10 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center mb-2">
                  <Shield className="w-4 h-4 text-primary" />
                </div>
                <p className="text-xs text-muted-foreground mb-1">Safe Driver</p>
                <p className="text-sm text-foreground">Gold</p>
              </div>
              <div className="p-3 bg-accent/10 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center mb-2">
                  <Award className="w-4 h-4 text-accent-foreground" />
                </div>
                <p className="text-xs text-muted-foreground mb-1">Top Rated</p>
                <p className="text-sm text-foreground">2024</p>
              </div>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center mb-2">
                  <Zap className="w-4 h-4 text-secondary" />
                </div>
                <p className="text-xs text-muted-foreground mb-1">EV Champion</p>
                <p className="text-sm text-foreground">500+ trips</p>
              </div>
              <div className="p-3 bg-muted rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-muted-foreground/20 flex items-center justify-center mb-2">
                  <Star className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground mb-1">Experience</p>
                <p className="text-sm text-foreground">3 years</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-card border border-border rounded-xl">
            <h3 className="text-foreground mb-3">Recent Reviews</h3>
            <div className="space-y-3">
              {[
                { name: 'Priya S.', rating: 5, comment: 'Very professional and safe driver. Clean EV vehicle!' },
                { name: 'Amit P.', rating: 5, comment: 'Always on time. Great service.' },
                { name: 'Sneha K.', rating: 5, comment: 'Smooth ride and friendly driver.' }
              ].map((review, i) => (
                <div key={i} className="pb-3 border-b border-border last:border-0 last:pb-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-foreground">{review.name}</span>
                    <div className="flex">
                      {[...Array(review.rating)].map((_, j) => (
                        <Star key={j} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-accent/30 bg-accent/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Share className="w-5 h-5 text-accent-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-foreground mb-1">Share Live Ride</p>
                <p className="text-xs text-muted-foreground">
                  Share your ride location with trusted contacts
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
                Share
              </Button>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-primary/30 bg-primary/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-foreground mb-1">Verified Driver</p>
                <p className="text-xs text-muted-foreground">
                  Background verified • Insurance active • EV certified
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
