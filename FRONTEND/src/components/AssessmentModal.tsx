import React, { useState } from 'react';
import { X, CheckCircle, Brain, Clock } from 'lucide-react';
import api from '../api/api';

interface AssessmentModalProps {
  onComplete: () => void;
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

  const handleAnswer = async (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const careers = generateCareerRecommendations(newAnswers);
      setIsComplete(true);

      await api.post(
        '/api/assessment/submit',
        { careerRecommendations: careers },
        { withCredentials: true }
      );

      setTimeout(() => {
        onComplete();
      }, 1500);
    }
  };

  const generateCareerRecommendations = (userAnswers: string[]): string[] => {
    const recommendations: string[] = [];

    if (userAnswers.some(a => a.includes('people') || a.includes('society')))
      recommendations.push('Social Worker', 'Teacher', 'Healthcare Professional');

    if (userAnswers.some(a => a.includes('data') || a.includes('technical')))
      recommendations.push('Data Scientist', 'Software Engineer', 'Research Scientist');

    if (userAnswers.some(a => a.includes('creative') || a.includes('design')))
      recommendations.push('UX Designer', 'Digital Artist', 'Marketing Creative');

    if (userAnswers.some(a => a.includes('leading') || a.includes('strategic')))
      recommendations.push('Business Consultant', 'Project Manager', 'Entrepreneur');

    return recommendations.slice(0, 3);
  };

  if (isComplete) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white p-8 rounded-xl text-center">
          <CheckCircle className="h-10 w-10 text-green-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold">Assessment Complete!</h2>
          <p className="text-slate-500 mt-2">Saving your results...</p>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white max-w-2xl w-full rounded-xl overflow-hidden">
        <div className="flex justify-between p-6 border-b">
          <div>
            <h2 className="font-bold">Career Assessment</h2>
            <p className="text-sm text-slate-500">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>
          <button onClick={onClose}><X /></button>
        </div>

        <div className="p-6">
          <div className="w-full bg-gray-200 h-2 rounded mb-4">
            <div className="bg-blue-600 h-2 rounded" style={{ width: `${progress}%` }} />
          </div>

          <h3 className="font-semibold mb-4">
            {questions[currentQuestion].question}
          </h3>

          {questions[currentQuestion].options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(opt)}
              className="block w-full text-left p-3 mb-2 border rounded hover:bg-blue-50"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}