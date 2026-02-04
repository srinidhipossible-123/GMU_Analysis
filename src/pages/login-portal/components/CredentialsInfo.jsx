import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CredentialsInfo = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const credentials = {
    ug: [
      {
        role: 'VC (UG View)',
        email: 'vc@gmu.edu',
        password: 'VC@2026!',
        icon: 'Shield',
        color: 'text-accent'
      },
      {
        role: 'Pro-VC (UG View)',
        email: 'provc@gmu.edu',
        password: 'ProVC@2026!',
        icon: 'Shield',
        color: 'text-accent'
      },
      {
        role: 'Dean - School of Engineering',
        email: 'dean.engg@gmu.edu',
        password: 'Dean@ENGG2026',
        icon: 'Building2',
        color: 'text-success'
      },
      {
        role: 'Director - School of Engineering',
        email: 'director.engg@gmu.edu',
        password: 'Director@ENGG2026',
        icon: 'Building2',
        color: 'text-success'
      },
      {
        role: 'HOD - Computer Science',
        email: 'hod.cse@gmu.edu',
        password: 'HOD@CSE2026',
        icon: 'Building2',
        color: 'text-success'
      },
      {
        role: 'HOD - Data Science',
        email: 'hod.ds@gmu.edu',
        password: 'HOD@DS2026',
        icon: 'Building2',
        color: 'text-success'
      },
      {
        role: 'Class Teacher - DS 5th Sem A',
        email: 'faculty.ds@gmu.edu',
        password: 'Faculty@DS2026',
        icon: 'GraduationCap',
        color: 'text-warning'
      }
    ],
    pg: [
      {
        role: 'VC (PG View)',
        email: 'vc@gmu.edu',
        password: 'VC@2026!',
        icon: 'Shield',
        color: 'text-accent'
      },
      {
        role: 'Pro-VC (PG View)',
        email: 'provc@gmu.edu',
        password: 'ProVC@2026!',
        icon: 'Shield',
        color: 'text-accent'
      },
      {
        role: 'Dean - School of Engineering (PG)',
        email: 'dean.engg@gmu.edu',
        password: 'Dean@ENGG2026',
        icon: 'Building2',
        color: 'text-success'
      },
      {
        role: 'Director - School of Engineering (PG)',
        email: 'director.engg@gmu.edu',
        password: 'Director@ENGG2026',
        icon: 'Building2',
        color: 'text-success'
      }
    ]
  };

  const [mode, setMode] = useState('ug');
  const [isBlinking, setIsBlinking] = useState(false);

  const handleModeChange = (newMode) => {
    if (mode === newMode) return;
    setMode(newMode);

    setIsBlinking(true);
    setTimeout(() => {
      setIsBlinking(false);
    }, 200);
  };

  return (
    <>
      {isBlinking && (
        <div className="fixed inset-0 z-[9999] pointer-events-none bg-white/20 animate-pulse" />
      )}
      <div className="mt-6 md:mt-8">
        <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 bg-accent/5 border border-accent/20 rounded-t-lg">
          <div className="flex items-center gap-2 md:gap-3">
            <Icon name="Info" size={18} className="text-accent" />
            <span className="text-sm md:text-base text-foreground font-medium">Demo Credentials</span>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 rounded-full hover:bg-accent/20 transition-colors"
          >
            <Icon
              name={isExpanded ? 'ChevronUp' : 'ChevronDown'}
              size={20}
              className="text-accent"
            />
          </button>
        </div>
        {isExpanded && (
          <div className="border border-accent/20 border-t-0 rounded-b-lg px-4 md:px-6 pb-4 md:pb-6 pt-3 space-y-3 md:space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="mb-4">
              <div className="flex w-full rounded-full bg-accent/10 p-1">
                <button
                  type="button"
                  onClick={() => handleModeChange('ug')}
                  className={`flex-1 py-2 text-sm md:text-base font-medium rounded-full transition-all duration-200 ${mode === 'ug' ? 'bg-accent text-black shadow-sm' : 'text-accent hover:text-accent/80'
                    }`}
                >
                  UG
                </button>
                <button
                  type="button"
                  onClick={() => handleModeChange('pg')}
                  className={`flex-1 py-2 text-sm md:text-base font-medium rounded-full transition-all duration-200 ${mode === 'pg' ? 'bg-accent text-black shadow-sm' : 'text-accent hover:text-accent/80'
                    }`}
                >
                  PG
                </button>
              </div>
            </div>
            {credentials[mode]?.map((cred, index) => (
              <div
                key={index}
                className="glass-card p-4 md:p-5 rounded-lg border border-accent/10 hover:border-accent/30 transition-all duration-300"
              >
                <div className="flex items-start gap-3 md:gap-4">
                  <div className={`p-2 md:p-3 rounded-lg bg-accent/10 ${cred?.color}`}>
                    <Icon name={cred?.icon} size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm md:text-base font-semibold text-foreground mb-2 md:mb-3">
                      {cred?.role}
                    </h4>
                    <div className="space-y-1.5 md:space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                        <span className="text-xs md:text-sm text-muted-foreground min-w-[60px] md:min-w-[80px]">Email:</span>
                        <code className="text-xs md:text-sm text-accent bg-accent/10 px-2 py-1 rounded break-all">
                          {cred?.email}
                        </code>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                        <span className="text-xs md:text-sm text-muted-foreground min-w-[60px] md:min-w-[80px]">Password:</span>
                        <code className="text-xs md:text-sm text-accent bg-accent/10 px-2 py-1 rounded break-all">
                          {cred?.password}
                        </code>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default CredentialsInfo;