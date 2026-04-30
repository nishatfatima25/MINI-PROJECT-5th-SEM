import React from 'react';
import {
  Trophy,
  Target,
  BookOpen,
  Calendar,
  TrendingUp,
  Award,
  Clock,
  CheckCircle,
  ArrowRight,
  MessageCircle
} from 'lucide-react';

type User = {
  id: string;
  name: string;
  email: string;
  assessmentCompleted: boolean;
  careerRecommendations: string[];
  skillsCompleted: number;
  badges: string[];
};

interface DashboardProps {
  user: User;
  onStartAssessment: () => void;
  onNavigate: (
    view: 'home' | 'dashboard' | 'careers' | 'counselling' | 'skills' | 'chatbot'
  ) => void;
}

export function Dashboard({ user, onStartAssessment, onNavigate }: DashboardProps) {
  const quickActions = [
    {
      title: 'Take Assessment',
      description: 'Complete your career assessment',
      icon: Target,
      action: onStartAssessment,
      completed: user.assessmentCompleted,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Explore Careers',
      description: 'Browse career opportunities',
      icon: BookOpen,
      action: () => onNavigate('careers'),
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Book Counselling',
      description: 'Schedule with an expert',
      icon: Calendar,
      action: () => onNavigate('counselling'),
      color: 'from-teal-500 to-teal-600'
    },
    {
      title: 'Develop Skills',
      description: 'Enhance your abilities',
      icon: TrendingUp,
      action: () => onNavigate('skills'),
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const recentActivities = [
    { title: 'Completed Communication Skills Course', time: '2 hours ago' },
    { title: 'Scheduled counselling session', time: '1 day ago' },
    { title: 'Earned "Quick Learner" badge', time: '3 days ago' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                Welcome back, {user.name}!
              </h1>
              <p className="text-blue-100 text-lg">
                Ready to continue your career journey?
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{user.badges.length}</p>
              <p className="text-blue-100">Badges Earned</p>
            </div>
          </div>
        </div>

        <div
          onClick={() => onNavigate('chatbot')}
          className="cursor-pointer mb-8 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600">
                <MessageCircle className="h-7 w-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  AI Mentor Chat
                </h2>
                <p className="text-slate-600">
                  Ask career doubts, skills guidance, roadmap & more — powered by AI
                </p>
              </div>
            </div>

            <button className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-2 rounded-xl font-semibold hover:opacity-90">
              Start Chat
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-8">

            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h2 className="text-xl font-bold mb-6">Your Progress</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center bg-blue-50 p-4 rounded-xl">
                  <Target className="mx-auto text-blue-600 mb-2" />
                  <p className="text-2xl font-bold">
                    {user.assessmentCompleted ? '100%' : '0%'}
                  </p>
                  <p className="text-sm text-slate-600">Assessment</p>
                </div>
                <div className="text-center bg-purple-50 p-4 rounded-xl">
                  <BookOpen className="mx-auto text-purple-600 mb-2" />
                  <p className="text-2xl font-bold">{user.skillsCompleted}</p>
                  <p className="text-sm text-slate-600">Skills</p>
                </div>
                <div className="text-center bg-teal-50 p-4 rounded-xl">
                  <Trophy className="mx-auto text-teal-600 mb-2" />
                  <p className="text-2xl font-bold">{user.badges.length}</p>
                  <p className="text-sm text-slate-600">Badges</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickActions.map((action, i) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={i}
                      onClick={action.action}
                      className="p-6 rounded-xl border hover:shadow-lg text-left"
                    >
                      {action.completed && (
                        <CheckCircle className="absolute top-3 right-3 text-green-500" />
                      )}
                      <div className={`p-3 inline-flex rounded-lg bg-gradient-to-r ${action.color}`}>
                        <Icon className="text-white" />
                      </div>
                      <h3 className="font-semibold mt-3">{action.title}</h3>
                      <p className="text-sm text-slate-600">
                        {action.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-6">

            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h3 className="font-bold mb-4">Your Badges</h3>
              {user.badges.map((badge, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-yellow-50 p-3 rounded-lg mb-2"
                >
                  <Award className="text-yellow-600" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border">
              <h3 className="font-bold mb-4">Recent Activity</h3>
              {recentActivities.map((a, i) => (
                <div key={i} className="flex gap-3 mb-3">
                  <Clock className="text-slate-400 mt-1" />
                  <div>
                    <p className="text-sm font-medium">{a.title}</p>
                    <p className="text-xs text-slate-500">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
