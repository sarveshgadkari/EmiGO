import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { SplashScreen } from './components/SplashScreen';
import { LoginScreen } from './components/LoginScreen';
import { OTPVerifyScreen } from './components/OTPVerifyScreen';
import { RegistrationScreen } from './components/RegistrationScreen';
import { OfficePromptScreen } from './components/OfficePromptScreen';
import { OfficeRegistrationScreen } from './components/OfficeRegistrationScreen';
import { HomeScreen } from './components/HomeScreen';
import { BookRideScreen } from './components/BookRideScreen';
import { TrackingScreen } from './components/TrackingScreen';
import { DriverDetailsScreen } from './components/DriverDetailsScreen';
import { PaymentsScreen } from './components/PaymentsScreen';
import { RidesScreen } from './components/RidesScreen';
import { NotificationsScreen } from './components/NotificationsScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { SOSScreen } from './components/SOSScreen';
import { SafetyCenterScreen } from './components/SafetyCenterScreen';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen w-full flex items-center justify-center p-8" style={{ background: 'linear-gradient(135deg, #0A2540 0%, #1E293B 50%, #00C853 100%)' }}>
        <div className="relative">
          {/* Mobile Phone Frame */}
          <div className="relative w-[375px] h-[812px] bg-[#1a1a1a] rounded-[3rem] shadow-2xl p-3 border-8 border-[#1a1a1a]">
            {/* Phone Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-[#1a1a1a] rounded-b-3xl z-50 flex items-center justify-center">
              <div className="w-16 h-1.5 bg-[#333] rounded-full mt-2"></div>
            </div>

            {/* Screen Content */}
            <div className="relative w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
              <Routes>
                <Route path="/" element={<SplashScreen />} />
                <Route path="/login" element={<LoginScreen />} />
                <Route path="/otp-verify" element={<OTPVerifyScreen />} />
                <Route path="/registration" element={<RegistrationScreen />} />
                <Route path="/office-prompt" element={<OfficePromptScreen />} />
                <Route path="/office-registration" element={<OfficeRegistrationScreen />} />
                <Route path="/home" element={<HomeScreen />} />
                <Route path="/book-ride" element={<BookRideScreen />} />
                <Route path="/tracking" element={<TrackingScreen />} />
                <Route path="/driver-details" element={<DriverDetailsScreen />} />
                <Route path="/payments" element={<PaymentsScreen />} />
                <Route path="/rides" element={<RidesScreen />} />
                <Route path="/notifications" element={<NotificationsScreen />} />
                <Route path="/profile" element={<ProfileScreen />} />
                <Route path="/sos" element={<SOSScreen />} />
                <Route path="/safety-center" element={<SafetyCenterScreen />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>

            {/* Power Button */}
            <div className="absolute -right-[10px] top-32 w-1 h-16 bg-[#0a0a0a] rounded-r"></div>

            {/* Volume Buttons */}
            <div className="absolute -left-[10px] top-28 w-1 h-12 bg-[#0a0a0a] rounded-l"></div>
            <div className="absolute -left-[10px] top-44 w-1 h-12 bg-[#0a0a0a] rounded-l"></div>
          </div>

          {/* Phone Shadow */}
          <div className="absolute inset-0 rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.5)] -z-10"></div>

          {/* Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-b from-primary/20 to-transparent rounded-[4rem] blur-2xl -z-20"></div>
        </div>

        {/* App Info */}
        <div className="absolute bottom-8 text-center">
          <p className="text-white/70 text-sm">Safe + Smart + Electric</p>
        </div>
      </div>
    </BrowserRouter>
  );
}