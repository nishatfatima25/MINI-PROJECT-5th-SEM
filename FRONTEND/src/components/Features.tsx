import React from 'react';
import { 
  Brain, 
  BookOpen, 
  Users, 
  Target, 
  Heart, 
  GraduationCap, 
  Zap, 
  Trophy,
  Calendar,
  MessageCircle
} from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Brain,
      title: 'Psychometric Assessments',
      description: 'Advanced AI-powered tests to identify strengths, interests, and aptitude patterns.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: BookOpen,
      title: 'Career Information Hub',
      description: 'Comprehensive library with detailed career paths, requirements, and future prospects.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Users,
      title: 'Expert Counsellors',
      description: 'One-on-one sessions with certified career counsellors and industry mentors.',
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: Target,
      title: 'Skill Development',
      description: 'Curated courses and resources to build essential skills for your chosen career.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Heart,
      title: 'Parental Involvement',
      description: 'Keep parents informed with progress reports and guidance for supporting decisions.',
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: GraduationCap,
      title: 'College & Exam Info',
      description: 'Complete directory of colleges, entrance exams, and scholarship opportunities.',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: Zap,
      title: 'Interactive Tools',
      description: 'Resume builders, mock interviews, and career roadmap generators.',
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      icon: MessageCircle,
      title: 'Community Support',
      description: 'Connect with peers, alumni mentors, and participate in discussion forums.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Trophy,
      title: 'Gamified Learning',
      description: 'Earn badges, complete challenges, and track progress with engaging rewards.',
      color: 'from-red-500 to-red-600'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Everything You Need for
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}Career Success
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Our comprehensive platform combines cutting-edge technology with expert guidance 
            to help students make informed career decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="group bg-gradient-to-br from-slate-50 to-white p-8 rounded-2xl border border-slate-200 hover:shadow-xl hover:border-slate-300 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} mb-6 group-hover:shadow-lg transition-shadow duration-300`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-700 transition-colors duration-200">
                  {feature.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-3 rounded-full border border-blue-200">
            <Trophy className="h-5 w-5 text-blue-600" />
            <span className="text-blue-700 font-semibold">Trusted by 500+ Schools Nationwide</span>
          </div>
        </div>
      </div>
    </section>
  );
}