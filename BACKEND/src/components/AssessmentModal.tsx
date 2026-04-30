import React, { useState } from 'react';
import { X, CheckCircle, Brain, Clock } from 'lucide-react';

interface AssessmentModalProps {
  onComplete: (results: string[]) => void;
  onClose: () => void;
}

export function AssessmentModal({ onComplete, onClose }: AssessmentModalProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const questions = [
    {
      question: "What type of activities energize you the most?",
      options: [
        "Working with people and helping them solve problems",
        "Analyzing data and finding patterns",
        "Creating and designing new things",
        "Leading teams and making strategic decisions"
      ]
    },
    {
      question: "Which work environment appeals to you?",
      options: [
        "Dynamic startup with innovative projects",
        "Research lab or technical facility",
        "Creative studio or collaborative space",
        "Corporate office with structured processes"
      ]
    },
    {
      question: "What motivates you most in your work?",
      options: [
        "Making a positive impact on society",
        "Solving complex technical challenges",
        "Expressing creativity and originality",
        "Achieving financial success and recognition"
      ]
    },
    {
      question: "How do you prefer to learn new skills?",
      options: [
        "Through hands-on practice and experience",
        "Reading research and theoretical materials",
        "Experimenting and trying different approaches",
        "Learning from mentors and networking"
      ]
    },
    {
      question: "What's your ideal work-life balance?",
      options: [
        "Flexible schedule with meaningful work",
        "Structured hours with deep focus time",
        "Project-based work with creative freedom",
        "High intensity with high rewards"
      ]
    }
  ];

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Assessment complete - generate career recommendations
      const careers = generateCareerRecommendations(newAnswers);
      setIsComplete(true);
      setTimeout(() => {
        onComplete(careers);
      }, 2000);
    }
  };

  const generateCareerRecommendations = (userAnswers: string[]): string[] => {
    // Simple recommendation logic based on answer patterns
    const recommendations = [];
    
    if (userAnswers.some(answer => answer.includes('people') || answer.includes('society'))) {
      recommendations.push('Social Worker', 'Teacher', 'Healthcare Professional');
    }
    
    if (userAnswers.some(answer => answer.includes('data') || answer.includes('technical'))) {
      recommendations.push('Data Scientist', 'Software Engineer', 'Research Scientist');
    }
    
    if (userAnswers.some(answer => answer.includes('creative') || answer.includes('design'))) {
      recommendations.push('UX Designer', 'Digital Artist', 'Marketing Creative');
    }
    
    if (userAnswers.some(answer => answer.includes('leading') || answer.includes('strategic'))) {
      recommendations.push('Business Consultant', 'Project Manager', 'Entrepreneur');
    }

    // Return top 3 recommendations or defaults
    return recommendations.slice(0, 3).length > 0 
      ? recommendations.slice(0, 3)
      : ['Software Engineer', 'Business Analyst', 'Digital Marketer'];
  };

  if (isComplete) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Assessment Complete!</h2>
          <p className="text-slate-600 mb-6">
            We're analyzing your responses to generate personalized career recommendations...
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full animate-pulse" style={{ width: '100%' }}></div>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Brain className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Career Assessment</h2>
              <div className="flex items-center space-x-2 text-sm text-slate-500">
                <Clock className="h-4 w-4" />
                <span>Question {currentQuestion + 1} of {questions.length}</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6 text-slate-400" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="px-6 pb-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-6">
            {questions[currentQuestion].question}
          </h3>
          
          <div className="space-y-3">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 border-2 border-slate-300 rounded-full group-hover:border-blue-500 transition-colors"></div>
                  <span className="text-slate-700 group-hover:text-slate-900 transition-colors">
                    {option}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}