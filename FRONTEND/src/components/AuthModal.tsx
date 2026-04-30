import React, { useState } from 'react';
import { X } from 'lucide-react';
import api from '../api/api';

interface AuthModalProps {
  onClose: () => void;
  onLoginSuccess: (data: any) => void;
}

export function AuthModal({ onClose, onLoginSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'STUDENT' | 'COUNSELLOR'>('STUDENT');

  const [specialization, setSpecialization] = useState('');
  const [experience, setExperience] = useState<number>(0);
  const [bio, setBio] = useState('');

  const handleSubmit = async () => {
    try {
      if (isLogin) {
        const res = await api.post(
          '/api/auth/login',
          { email, password },
          { withCredentials: true }
        );

        onLoginSuccess(res.data);
      } else {
        await api.post(
          '/api/auth/signup',
          {
            name,
            email,
            password,
            role,
            specialization: role === 'COUNSELLOR' ? specialization : null,
            experience: role === 'COUNSELLOR' ? experience : null,
            bio: role === 'COUNSELLOR' ? bio : null,
          },
          { withCredentials: true }
        );

        alert('Signup successful. Please login.');
        setIsLogin(true);
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-2xl p-8 relative shadow-2xl">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-700"
        >
          <X />
        </button>

        <h2 className="text-2xl font-bold text-center text-slate-800">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>

        <form className="space-y-4 mt-6">

          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />

          {!isLogin && (
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as any)}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option value="STUDENT">Student</option>
              <option value="COUNSELLOR">Counsellor</option>
            </select>
          )}

          {!isLogin && role === 'COUNSELLOR' && (
            <>
              <input
                type="text"
                placeholder="Specialization"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
              />

              <input
                type="number"
                placeholder="Experience (years)"
                value={experience}
                onChange={(e) => setExperience(Number(e.target.value))}
                className="w-full border rounded-lg px-3 py-2"
              />

              <textarea
                placeholder="Short Bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
                rows={3}
              />
            </>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-semibold"
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <p className="text-sm text-center text-slate-500 mt-4">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="ml-1 text-blue-600 font-medium hover:underline"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}
