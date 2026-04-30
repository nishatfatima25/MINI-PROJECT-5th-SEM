import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Play, 
  Clock, 
  Award, 
  TrendingUp, 
  Star,
  BookOpen,
  Code,
  Palette,
  MessageSquare,
  BarChart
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

interface SkillDevelopmentProps {
  onNavigate: (view: 'home' | 'dashboard' | 'careers' | 'counselling' | 'skills') => void;
  user: User | null;
}

export function SkillDevelopment({ onNavigate, user }: SkillDevelopmentProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Skills', icon: BookOpen },
    { id: 'technical', label: 'Technical', icon: Code },
    { id: 'creative', label: 'Creative', icon: Palette },
    { id: 'communication', label: 'Communication', icon: MessageSquare },
    { id: 'analytics', label: 'Analytics', icon: BarChart },
  ];

  const skillCourses = [
    {
      id: 1,
      title: 'Introduction to Python Programming',
      category: 'technical',
      level: 'Beginner',
      duration: '6 hours',
      rating: 4.8,
      students: 12500,
      instructor: 'Dr. Alex Chen',
      description: 'Learn Python fundamentals with hands-on projects and real-world applications.',
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=400',
      skills: ['Python', 'Programming Logic', 'Data Types'],
      progress: user?.skillsCompleted >= 1 ? 100 : 0,
      isEnrolled: user?.skillsCompleted >= 1
    },
    {
      id: 2,
      title: 'Effective Communication Skills',
      category: 'communication',
      level: 'Intermediate',
      duration: '4 hours',
      rating: 4.9,
      students: 8900,
      instructor: 'Sarah Johnson',
      description: 'Master verbal and written communication for professional success.',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400',
      skills: ['Public Speaking', 'Written Communication', 'Active Listening'],
      progress: user?.skillsCompleted >= 2 ? 100 : 0,
      isEnrolled: user?.skillsCompleted >= 2
    },
    {
      id: 3,
      title: 'UI/UX Design Fundamentals',
      category: 'creative',
      level: 'Beginner',
      duration: '8 hours',
      rating: 4.7,
      students: 6700,
      instructor: 'Maya Patel',
      description: 'Learn design principles and create stunning user interfaces.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
      skills: ['Design Thinking', 'Figma', 'User Research'],
      progress: user?.skillsCompleted >= 3 ? 100 : 0,
      isEnrolled: user?.skillsCompleted >= 3
    },
    {
      id: 4,
      title: 'Data Analysis with Excel',
      category: 'analytics',
      level: 'Intermediate',
      duration: '5 hours',
      rating: 4.6,
      students: 9200,
      instructor: 'Robert Kim',
      description: 'Master Excel for data analysis, visualization, and business insights.',
      image: 'https://images.pexels.com/photos/669610/pexels-photo-669610.jpeg?auto=compress&cs=tinysrgb&w=400',
      skills: ['Excel', 'Data Visualization', 'Statistical Analysis'],
      progress: 0,
      isEnrolled: false
    },
    {
      id: 5,
      title: 'Digital Marketing Essentials',
      category: 'analytics',
      level: 'Beginner',
      duration: '7 hours',
      rating: 4.8,
      students: 11000,
      instructor: 'Jennifer Martinez',
      description: 'Learn social media marketing, SEO, and digital advertising strategies.',
      image: 'https://images.pexels.com/photos/267389/pexels-photo-267389.jpeg?auto=compress&cs=tinysrgb&w=400',
      skills: ['SEO', 'Social Media', 'Content Marketing'],
      progress: 0,
      isEnrolled: false
    },
    {
      id: 6,
      title: 'Project Management Basics',
      category: 'communication',
      level: 'Intermediate',
      duration: '6 hours',
      rating: 4.7,
      students: 7800,
      instructor: 'Michael Brown',
      description: 'Master project management methodologies and leadership skills.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
      skills: ['Project Planning', 'Team Leadership', 'Risk Management'],
      progress: 0,
      isEnrolled: false
    }
  ];

  const filteredCourses = skillCourses.filter(course => 
    selectedCategory === 'all' || course.category === selectedCategory
  );

  const enrolledCourses = skillCourses.filter(course => course.isEnrolled);
  const completedCourses = skillCourses.filter(course => course.progress === 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="p-2 hover:bg-white rounded-lg transition-colors"
          >
            <ArrowLeft className="h-6 w-6 text-slate-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Skill Development</h1>
            <p className="text-slate-600">Enhance your abilities with curated learning resources</p>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-xl">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold text-slate-900">{enrolledCourses.length}</span>
            </div>
            <h3 className="font-semibold text-slate-900">Enrolled Courses</h3>
            <p className="text-slate-600 text-sm">Currently learning</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-slate-900">{completedCourses.length}</span>
            </div>
            <h3 className="font-semibold text-slate-900">Completed</h3>
            <p className="text-slate-600 text-sm">Courses finished</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <span className="text-2xl font-bold text-slate-900">{user?.badges.length || 0}</span>
            </div>
            <h3 className="font-semibold text-slate-900">Badges Earned</h3>
            <p className="text-slate-600 text-sm">Achievements unlocked</p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Browse by Category</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map(category => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => (
            <div key={course.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300 group">
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    course.level === 'Beginner' 
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {course.level}
                  </span>
                </div>
                {course.isEnrolled && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                      Enrolled
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
                  {course.title}
                </h3>
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>

                <div className="flex items-center justify-between mb-4 text-sm text-slate-500">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>{course.rating}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-slate-500 mb-2">Skills you'll learn:</p>
                  <div className="flex flex-wrap gap-2">
                    {course.skills.slice(0, 2).map((skill, index) => (
                      <span key={index} className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                    {course.skills.length > 2 && (
                      <span className="text-slate-500 text-xs">+{course.skills.length - 2} more</span>
                    )}
                  </div>
                </div>

                {course.isEnrolled && course.progress > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">Progress</span>
                      <span className="text-sm text-slate-500">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-500">
                    <p>By {course.instructor}</p>
                    <p>{course.students.toLocaleString()} students</p>
                  </div>
                  
                  <button className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                    course.isEnrolled
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}>
                    <Play className="h-4 w-4" />
                    <span>{course.isEnrolled ? 'Continue' : 'Start Course'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recommended Learning Path */}
        {user?.assessmentCompleted && user.careerRecommendations.length > 0 && (
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">Recommended Learning Path</h2>
            <p className="text-blue-100 mb-6">
              Based on your career interests in {user.careerRecommendations[0]}, we recommend starting with these skills:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <Code className="h-8 w-8 text-white mb-3" />
                <h3 className="font-semibold mb-2">Technical Skills</h3>
                <p className="text-sm text-blue-100">Programming, data analysis, and technical tools</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <MessageSquare className="h-8 w-8 text-white mb-3" />
                <h3 className="font-semibold mb-2">Communication</h3>
                <p className="text-sm text-blue-100">Presentation skills and professional communication</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <BarChart className="h-8 w-8 text-white mb-3" />
                <h3 className="font-semibold mb-2">Analytics</h3>
                <p className="text-sm text-blue-100">Problem-solving and data-driven decision making</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}