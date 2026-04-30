import React from 'react';
import api from '../api/api';
import {
  GraduationCap,
  User,
  BookOpen,
  Calendar,
  Target,
  Home,
  LogOut,
} from 'lucide-react';

type UserType = {
  id: string;
  name: string;
  email: string;
  assessmentCompleted: boolean;
  careerRecommendations: string[];
  skillsCompleted: number;
  badges: string[];
};

interface HeaderProps {
  user: UserType | null;
  onLogin: () => void;
  onNavigate: (path: string) => void;
}

export function Header({ user, onLogin, onNavigate }: HeaderProps) {
  const handleLogout = async () => {
    try {
      await api.post('/api/auth/logout', {}, { withCredentials: true });
      window.location.href = '/'; 
    } catch (err) {
      console.error('Logout failed');
    }
  };

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Dashboard', path: '/dashboard', icon: User, auth: true },
    { label: 'Career Library', path: '/careers', icon: BookOpen, auth: true },
    { label: 'Counselling', path: '/counselling', icon: Calendar, auth: true },
    { label: 'Skills', path: '/skills', icon: Target, auth: true },
  ];

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate('/')}
        >
          <GraduationCap className="text-blue-600" />
          <span className="font-bold text-xl">CareerCompass</span>
        </div>

        <nav className="hidden md:flex gap-2">
          {navItems.map((item) => {
            if (item.auth && !user) return null;

            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={() => onNavigate(item.path)}
                className="flex items-center gap-1 px-3 py-2 rounded hover:bg-blue-50"
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="font-medium">{user.name}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-red-600 hover:bg-red-50 px-3 py-2 rounded"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={onLogin}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
}
