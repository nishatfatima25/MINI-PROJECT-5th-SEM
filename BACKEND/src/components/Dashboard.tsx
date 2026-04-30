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
  ArrowRight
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
  onNavigate: (view: 'home' | 'dashboard' | 'careers' | 'counselling' | 'skills') => void;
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
    { title: 'Completed Communication Skills Course', time: '2 hours ago', type: 'course' },
    { title: 'Scheduled counselling session', time: '1 day ago', type: 'appointment' },
    { title: 'Earned "Quick Learner" badge', time: '3 days ago', type: 'achievement' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
              <p className="text-blue-100 text-lg">Ready to continue your career journey?</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{user.badges.length}</p>
              <p className="text-blue-100">Badges Earned</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Progress Overview */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Your Progress</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-blue-600">
                    {user.assessmentCompleted ? '100%' : '0%'}
                  </p>
                  <p className="text-slate-600 text-sm">Assessment Complete</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-xl">
                  <BookOpen className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-purple-600">{user.skillsCompleted}</p>
                  <p className="text-slate-600 text-sm">Skills Completed</p>
                </div>
                <div className="text-center p-4 bg-teal-50 rounded-xl">
                  <Trophy className="h-8 w-8 text-teal-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-teal-600">{user.badges.length}</p>
                  <p className="text-slate-600 text-sm">Badges Earned</p>
                </div>
              </div>
            </div>

            {/* Career Recommendations */}
            {user.assessmentCompleted && user.careerRecommendations.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Your Career Matches</h2>
                <div className="space-y-4">
                  {user.careerRecommendations.map((career, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl border border-slate-200">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold">#{index + 1}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">{career}</h3>
                          <p className="text-slate-600 text-sm">95% match based on your assessment</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => onNavigate('careers')}
                        className="text-blue-600 hover:text-blue-700 font-semibold"
                      >
                        Learn More →
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={index}
                      onClick={action.action}
                      className="group relative p-6 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 text-left"
                    >
                      {action.completed && (
                        <div className="absolute top-3 right-3">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                      )}
                      <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${action.color} mb-4`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-slate-600 text-sm">{action.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Badges */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Your Badges</h3>
              <div className="space-y-3">
                {user.badges.map((badge, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                    <Award className="h-6 w-6 text-yellow-600" />
                    <span className="font-medium text-slate-800">{badge}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 hover:bg-slate-50 rounded-lg transition-colors">
                    <Clock className="h-4 w-4 text-slate-400 mt-1" />
                    <div>
                      <p className="text-sm font-medium text-slate-800">{activity.title}</p>
                      <p className="text-xs text-slate-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-gradient-to-r from-teal-500 to-blue-500 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-bold mb-3">Next Steps</h3>
              <p className="text-teal-100 text-sm mb-4">
                {!user.assessmentCompleted 
                  ? "Complete your career assessment to get personalized recommendations."
                  : "Book a counselling session to discuss your career path in detail."
                }
              </p>
              <button 
                onClick={!user.assessmentCompleted ? onStartAssessment : () => onNavigate('counselling')}
                className="bg-white text-teal-600 px-4 py-2 rounded-lg font-semibold hover:bg-teal-50 transition-colors flex items-center space-x-2"
              >
                <span>{!user.assessmentCompleted ? "Start Assessment" : "Book Session"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}