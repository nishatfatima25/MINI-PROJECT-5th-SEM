import React, { useState } from 'react';
import { Calendar, Clock, User, MapPin, Video, ArrowLeft, CheckCircle } from 'lucide-react';

interface CounsellingBookingProps {
  onNavigate: (view: 'home' | 'dashboard' | 'careers' | 'counselling' | 'skills') => void;
}

export function CounsellingBooking({ onNavigate }: CounsellingBookingProps) {
  const [selectedCounsellor, setSelectedCounsellor] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [sessionType, setSessionType] = useState<'video' | 'in-person'>('video');
  const [isBooked, setIsBooked] = useState(false);

  const counsellors = [
    {
      id: 1,
      name: 'Dr. Sarah Chen',
      specialization: 'Technology Careers',
      experience: '8 years',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=200',
      availability: ['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'],
      bio: 'Specialized in guiding students toward technology careers with extensive experience in software engineering and data science pathways.'
    },
    {
      id: 2,
      name: 'Mr. James Rodriguez',
      specialization: 'Business & Finance',
      experience: '12 years',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=200',
      availability: ['10:00 AM', '1:00 PM', '3:00 PM', '5:00 PM'],
      bio: 'Expert in business strategy, finance careers, and entrepreneurship with former experience as a management consultant.'
    },
    {
      id: 3,
      name: 'Dr. Emily Watson',
      specialization: 'Healthcare & Life Sciences',
      experience: '10 years',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=200',
      availability: ['9:30 AM', '12:00 PM', '2:30 PM', '4:30 PM'],
      bio: 'Former healthcare administrator turned career counsellor, specializing in medical, nursing, and healthcare management careers.'
    }
  ];

  const handleBooking = () => {
    if (selectedCounsellor && selectedDate && selectedTime) {
      setIsBooked(true);
      setTimeout(() => {
        setIsBooked(false);
        onNavigate('dashboard');
      }, 3000);
    }
  };

  const selectedCounsellorData = counsellors.find(c => c.id === selectedCounsellor);

  if (isBooked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Session Booked!</h2>
          <p className="text-slate-600 mb-6">
            Your counselling session with {selectedCounsellorData?.name} has been successfully scheduled for {selectedDate} at {selectedTime}.
          </p>
          <p className="text-sm text-slate-500">
            You'll receive a confirmation email with meeting details shortly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="p-2 hover:bg-white rounded-lg transition-colors"
          >
            <ArrowLeft className="h-6 w-6 text-slate-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Book Counselling Session</h1>
            <p className="text-slate-600">Schedule one-on-one guidance with our expert counsellors</p>
          </div>
        </div>

        {/* Session Type Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Session Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setSessionType('video')}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                sessionType === 'video' 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Video className="h-6 w-6 text-blue-600" />
                <div className="text-left">
                  <h3 className="font-semibold text-slate-900">Video Call</h3>
                  <p className="text-sm text-slate-600">Meet from anywhere via video conference</p>
                </div>
              </div>
            </button>
            
            <button
              onClick={() => setSessionType('in-person')}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                sessionType === 'in-person' 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <MapPin className="h-6 w-6 text-blue-600" />
                <div className="text-left">
                  <h3 className="font-semibold text-slate-900">In-Person</h3>
                  <p className="text-sm text-slate-600">Meet at our counselling center</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Counsellor Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Choose Your Counsellor</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {counsellors.map(counsellor => (
              <div
                key={counsellor.id}
                onClick={() => setSelectedCounsellor(counsellor.id)}
                className={`cursor-pointer p-6 rounded-xl border-2 transition-all duration-200 ${
                  selectedCounsellor === counsellor.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="text-center mb-4">
                  <img
                    src={counsellor.image}
                    alt={counsellor.name}
                    className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                  />
                  <h3 className="font-semibold text-slate-900">{counsellor.name}</h3>
                  <p className="text-sm text-blue-600 font-medium">{counsellor.specialization}</p>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Experience:</span>
                    <span className="font-medium">{counsellor.experience}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Rating:</span>
                    <div className="flex items-center space-x-1">
                      <span className="font-medium">{counsellor.rating}</span>
                      <span className="text-yellow-500">★</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-xs text-slate-500 mt-3">{counsellor.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Date and Time Selection */}
        {selectedCounsellor && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Select Date & Time</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  <Calendar className="h-4 w-4 inline mr-1" />
                  Select Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  <Clock className="h-4 w-4 inline mr-1" />
                  Available Times
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {selectedCounsellorData?.availability.map(time => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`p-2 text-sm rounded-lg transition-all duration-200 ${
                        selectedTime === time
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Booking Summary */}
        {selectedCounsellor && selectedDate && selectedTime && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Booking Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Counsellor:</span>
                <span className="font-medium">{selectedCounsellorData?.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Specialization:</span>
                <span className="font-medium">{selectedCounsellorData?.specialization}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Date:</span>
                <span className="font-medium">{selectedDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Time:</span>
                <span className="font-medium">{selectedTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Session Type:</span>
                <span className="font-medium capitalize">{sessionType.replace('-', ' ')}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Duration:</span>
                <span className="font-medium">60 minutes</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Fee:</span>
                <span className="font-medium text-green-600">Free for students</span>
              </div>
            </div>
            
            <button
              onClick={handleBooking}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Confirm Booking
            </button>
          </div>
        )}
      </div>
    </div>
  );
}