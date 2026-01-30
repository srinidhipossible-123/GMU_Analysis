import React, { useEffect } from 'react';
import CosmicBackground from './components/CosmicBackground';
import BrandHeader from './components/BrandHeader';
import LoginForm from './components/LoginForm';
import CredentialsInfo from './components/CredentialsInfo';
import SecurityFeatures from './components/SecurityFeatures';
import Icon from '../../components/AppIcon';

const LoginPortal = () => {
  useEffect(() => {
    document.title = 'Login Portal - GMU Student Analytics Dashboard';
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-background">
      <CosmicBackground />
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 md:p-6 lg:p-8">
        <div className="w-full max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="glass-card p-6 md:p-8 lg:p-10 rounded-2xl border border-accent/20 backdrop-blur-xl">
                <BrandHeader />
                <LoginForm />
                <CredentialsInfo />
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6 md:space-y-8">
              <div className="glass-card p-6 md:p-8 rounded-2xl border border-accent/20 backdrop-blur-xl">
                <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                  <div className="p-3 md:p-4 rounded-full bg-accent/10">
                    <Icon name="Sparkles" size={24} className="text-accent" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-foreground">
                    Welcome to the Future
                  </h2>
                </div>
                
                <div className="space-y-4 md:space-y-6">
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="p-2 md:p-3 rounded-lg bg-success/10 flex-shrink-0">
                      <Icon name="TrendingUp" size={20} className="text-success" />
                    </div>
                    <div>
                      <h3 className="text-sm md:text-base font-semibold text-foreground mb-1 md:mb-2">
                        Real-Time Analytics
                      </h3>
                      <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
                        Monitor student performance with live dashboards and interactive visualizations
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="p-2 md:p-3 rounded-lg bg-warning/10 flex-shrink-0">
                      <Icon name="Brain" size={20} className="text-warning" />
                    </div>
                    <div>
                      <h3 className="text-sm md:text-base font-semibold text-foreground mb-1 md:mb-2">
                        AI-Powered Insights
                      </h3>
                      <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
                        Automated risk assessment and predictive analytics for early intervention
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="p-2 md:p-3 rounded-lg bg-accent/10 flex-shrink-0">
                      <Icon name="Users" size={20} className="text-accent" />
                    </div>
                    <div>
                      <h3 className="text-sm md:text-base font-semibold text-foreground mb-1 md:mb-2">
                        Role-Based Access
                      </h3>
                      <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
                        Customized dashboards for administrators, HODs, and faculty members
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <SecurityFeatures />
            </div>
          </div>

          <div className="mt-8 md:mt-12 text-center">
            <p className="text-xs md:text-sm text-muted-foreground cosmic-text">
              &copy; {new Date()?.getFullYear()} GMU Student Analytics Dashboard. All rights reserved.
            </p>
            <div className="flex items-center justify-center gap-4 md:gap-6 mt-3 md:mt-4">
              <button className="text-xs md:text-sm text-accent hover:text-accent/80 transition-colors">
                Privacy Policy
              </button>
              <span className="text-muted-foreground">•</span>
              <button className="text-xs md:text-sm text-accent hover:text-accent/80 transition-colors">
                Terms of Service
              </button>
              <span className="text-muted-foreground">•</span>
              <button className="text-xs md:text-sm text-accent hover:text-accent/80 transition-colors">
                Help Center
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPortal;