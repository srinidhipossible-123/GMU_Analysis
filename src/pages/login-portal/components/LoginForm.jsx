import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';

const REMEMBER_ME_KEY = 'gmu_remember_me';

const LoginForm = () => {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [level, setLevel] = useState('ug'); // 'ug' | 'pg'
  const [isBlinking, setIsBlinking] = useState(false);

  const handleLevelChange = (newLevel) => {
    if (level === newLevel) return;
    setLevel(newLevel);

    // Trigger blink effect
    setIsBlinking(true);
    setTimeout(() => {
      setIsBlinking(false);
    }, 200);
  };

  const DEMO_CREDENTIALS = {
    vc: { email: 'vc@gmu.edu', password: 'VC@2026!' },
    provc: { email: 'provc@gmu.edu', password: 'ProVC@2026!' },
    dean: { email: 'dean.engg@gmu.edu', password: 'Dean@ENGG2026' },
    director: { email: 'director.engg@gmu.edu', password: 'Director@ENGG2026' },
    hod: { email: 'hod.cse@gmu.edu', password: 'HOD@CSE2026' },
    faculty: { email: 'faculty.ds@gmu.edu', password: 'Faculty@DS2026' },
  };

  // Pre-fill email/password only if user previously logged in with "Remember me"
  useEffect(() => {
    try {
      const saved = localStorage.getItem(REMEMBER_ME_KEY);
      if (!saved) return;
      const { email, role } = JSON.parse(saved);
      if (!role || !DEMO_CREDENTIALS[role]) return;
      const creds = DEMO_CREDENTIALS[role];
      setFormData(prev => ({
        ...prev,
        email: creds.email,
        password: creds.password,
        rememberMe: true,
      }));
    } catch (_) {
      localStorage.removeItem(REMEMBER_ME_KEY);
    }
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    const { data, error } = await signIn(formData.email, formData.password);

    if (error) {
      setErrors({
        email: 'Invalid credentials. Please check your email and password.',
        password: 'Invalid credentials. Please check your email and password.'
      });
      setIsLoading(false);
      return;
    }

    const role = data?.user?.role;
    if (formData.rememberMe && role) {
      localStorage.setItem(REMEMBER_ME_KEY, JSON.stringify({
        email: data.user.email,
        role,
      }));
    } else {
      localStorage.removeItem(REMEMBER_ME_KEY);
    }

    setIsLoading(false);

    if (role) {
      // Defer navigation so auth state (setUser) is committed before ProtectedRoute renders
      const path = `/dashboard/${role}`;
      window.requestAnimationFrame(() => navigate(path, { replace: true }));
    } else {
      navigate('/login-portal', { replace: true });
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <>
      {isBlinking && (
        <div className="fixed inset-0 z-[9999] pointer-events-none bg-white/20 animate-pulse" />
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          {/* UG / PG mode toggle */}
          <div className="mb-4">
            <div className="flex w-full rounded-full bg-accent/10 p-1">
              <button
                type="button"
                onClick={() => handleLevelChange('ug')}
                className={`flex-1 py-2 text-sm md:text-base font-medium rounded-full transition-all duration-200 ${level === 'ug' ? 'bg-accent text-black shadow-sm' : 'text-accent hover:text-accent/80'
                  }`}
              >
                UG
              </button>
              <button
                type="button"
                onClick={() => handleLevelChange('pg')}
                className={`flex-1 py-2 text-sm md:text-base font-medium rounded-full transition-all duration-200 ${level === 'pg' ? 'bg-accent text-black shadow-sm' : 'text-accent hover:text-accent/80'
                  }`}
              >
                PG
              </button>
            </div>
          </div>

          <Input
            type="email"
            name="email"
            label="Email Address"
            placeholder="Enter your institutional email"
            value={formData?.email}
            onChange={handleChange}
            error={errors?.email}
            required
            disabled={isLoading}
          />
        </div>
        <div className="relative">
          <Input
            type={showPassword ? 'text' : 'password'}
            name="password"
            label="Password"
            placeholder="Enter your password"
            value={formData?.password}
            onChange={handleChange}
            error={errors?.password}
            required
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-muted-foreground hover:text-accent transition-colors"
            tabIndex={-1}
          >
            <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={20} />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <Checkbox
            name="rememberMe"
            label="Remember me"
            checked={formData?.rememberMe}
            onChange={handleChange}
            disabled={isLoading}
          />
          <button
            type="button"
            className="text-sm text-accent hover:text-accent/80 transition-colors"
            onClick={() => console.log('Forgot password clicked')}
          >
            Forgot password?
          </button>
        </div>
        <Button
          type="submit"
          variant="default"
          fullWidth
          loading={isLoading}
          iconName="LogIn"
          iconPosition="right"
        >
          {isLoading ? 'Authenticating...' : 'Sign In'}
        </Button>
      </form>
    </>
  );
};

export default LoginForm;