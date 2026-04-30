import React, { useState } from 'react';
import { Search, Filter, TrendingUp, DollarSign, Clock, Users, ArrowLeft } from 'lucide-react';

interface CareerLibraryProps {
  onNavigate: (view: 'home' | 'dashboard' | 'careers' | 'counselling' | 'skills') => void;
}

export function CareerLibrary({ onNavigate }: CareerLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Careers' },
    { id: 'technology', label: 'Technology' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'business', label: 'Business' },
    { id: 'creative', label: 'Creative' },
    { id: 'education', label: 'Education' },
    { id: 'engineering', label: 'Engineering' },
  ];

  const careers = [
    {
      id: 1,
      title: 'Software Engineer',
      category: 'technology',
      description: 'Design, develop, and maintain software applications and systems.',
      salary: '$85,000 - $150,000',
      growth: '+22%',
      education: 'Bachelor\'s in Computer Science',
      skills: ['Programming', 'Problem Solving', 'Teamwork'],
      trending: true
    },
    {
      id: 2,
      title: 'Data Scientist',
      category: 'technology',
      description: 'Analyze complex data to help organizations make informed decisions.',
      salary: '$95,000 - $165,000',
      growth: '+31%',
      education: 'Bachelor\'s in Statistics/Math',
      skills: ['Python', 'Statistics', 'Machine Learning'],
      trending: true
    },
    {
      id: 3,
      title: 'UX Designer',
      category: 'creative',
      description: 'Create intuitive and engaging user experiences for digital products.',
      salary: '$70,000 - $120,000',
      growth: '+13%',
      education: 'Bachelor\'s in Design',
      skills: ['Design Thinking', 'Prototyping', 'User Research'],
      trending: true
    },
    {
      id: 4,
      title: 'Healthcare Administrator',
      category: 'healthcare',
      description: 'Manage healthcare facilities and coordinate medical services.',
      salary: '$75,000 - $130,000',
      growth: '+32%',
      education: 'Master\'s in Healthcare Admin',
      skills: ['Leadership', 'Healthcare Systems', 'Analytics'],
      trending: false
    },
    {
      id: 5,
      title: 'Digital Marketing Manager',
      category: 'business',
      description: 'Develop and execute digital marketing strategies across platforms.',
      salary: '$65,000 - $110,000',
      growth: '+19%',
      education: 'Bachelor\'s in Marketing',
      skills: ['SEO/SEM', 'Analytics', 'Content Strategy'],
      trending: true
    },
    {
      id: 6,
      title: 'Environmental Engineer',
      category: 'engineering',
      description: 'Develop solutions to environmental problems and sustainability challenges.',
      salary: '$70,000 - $125,000',
      growth: '+4%',
      education: 'Bachelor\'s in Environmental Engineering',
      skills: ['Environmental Science', 'Project Management', 'Sustainability'],
      trending: true
    }
  ];

  const filteredCareers = careers.filter(career => {
    const matchesSearch = career.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         career.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || career.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="p-2 hover:bg-white rounded-lg transition-colors"
            >
              <ArrowLeft className="h-6 w-6 text-slate-600" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Career Library</h1>
              <p className="text-slate-600">Explore detailed information about different career paths</p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search careers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-slate-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-slate-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredCareers.map(career => (
            <div key={career.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {career.title}
                    </h3>
                    {career.trending && (
                      <div className="flex items-center space-x-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                        <TrendingUp className="h-3 w-3" />
                        <span>Trending</span>
                      </div>
                    )}
                  </div>
                  <p className="text-slate-600 mb-4">{career.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  <div>
                    <p className="text-xs text-slate-500">Salary Range</p>
                    <p className="font-semibold text-slate-900">{career.salary}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                  <div>
                    <p className="text-xs text-slate-500">Job Growth</p>
                    <p className="font-semibold text-slate-900">{career.growth}</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm text-slate-500 mb-2">Required Education:</p>
                <p className="font-medium text-slate-900">{career.education}</p>
              </div>

              <div className="mb-6">
                <p className="text-sm text-slate-500 mb-2">Key Skills:</p>
                <div className="flex flex-wrap gap-2">
                  {career.skills.map((skill, index) => (
                    <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button className="text-blue-600 hover:text-blue-700 font-semibold">
                  Learn More →
                </button>
                <div className="flex items-center space-x-4 text-sm text-slate-500">
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>1.2M jobs</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>5 min read</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCareers.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No careers found</h3>
            <p className="text-slate-600">Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}