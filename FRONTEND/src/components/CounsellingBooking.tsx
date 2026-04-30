import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  ArrowLeft,
  CheckCircle,
} from 'lucide-react';
import api from '../api/api';

interface CounsellingBookingProps {
  onNavigate: (
    view: 'home' | 'dashboard' | 'careers' | 'counselling' | 'skills'
  ) => void;
}

type Counsellor = {
  id: number;
  name: string;
  specialization: string;
  experience: number;
  bio: string;

  availability: string[];
};

export function CounsellingBooking({ onNavigate }: CounsellingBookingProps) {
  const [counsellors, setCounsellors] = useState<Counsellor[]>([]);
  const [selectedCounsellor, setSelectedCounsellor] = useState<number | null>(
    null
  );
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [sessionType, setSessionType] =
    useState<'video' | 'in-person'>('video');
  const [isBooked, setIsBooked] = useState(false);

  useEffect(() => {
    const fetchCounsellors = async () => {
      try {
        const res = await api.get('/api/counsellors', {
          withCredentials: true,
        });

        const mapped: Counsellor[] = res.data.map((c: any) => ({
          id: c.id,
          name: c.name,
          specialization: c.specialization,
          experience: c.experience,
          bio: c.bio,
          availability: ['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'], 
        }));

        setCounsellors(mapped);
      } catch (err) {
        console.error('Failed to load counsellors', err);
      }
    };

    fetchCounsellors();
  }, []);

  const handleBooking = () => {
    if (selectedCounsellor && selectedDate && selectedTime) {
      setIsBooked(true);
      setTimeout(() => {
        setIsBooked(false);
        onNavigate('dashboard');
      }, 3000);
    }
  };

  const selectedCounsellorData = counsellors.find(
    (c) => c.id === selectedCounsellor
  );

  if (isBooked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-lg">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Session Booked!</h2>
          <p className="text-slate-600">
            Your counselling session with{' '}
            <span className="font-semibold">
              {selectedCounsellorData?.name}
            </span>{' '}
            is scheduled on <b>{selectedDate}</b> at <b>{selectedTime}</b>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="max-w-4xl mx-auto px-4">

        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="p-2 rounded-lg hover:bg-white"
          >
            <ArrowLeft className="h-6 w-6 text-slate-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Book Counselling Session
            </h1>
            <p className="text-slate-600">
              One-on-one guidance from verified counsellors
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border mb-8">
          <h2 className="text-xl font-bold mb-4">Session Type</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setSessionType('video')}
              className={`p-4 rounded-xl border-2 ${
                sessionType === 'video'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-slate-200'
              }`}
            >
              <Video className="h-5 w-5 mb-2 text-blue-600" />
              Video Call
            </button>

            <button
              onClick={() => setSessionType('in-person')}
              className={`p-4 rounded-xl border-2 ${
                sessionType === 'in-person'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-slate-200'
              }`}
            >
              <MapPin className="h-5 w-5 mb-2 text-blue-600" />
              In Person
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border mb-8">
          <h2 className="text-xl font-bold mb-6">Choose Counsellor</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {counsellors.map((c) => (
              <div
                key={c.id}
                onClick={() => setSelectedCounsellor(c.id)}
                className={`cursor-pointer p-5 rounded-xl border-2 transition ${
                  selectedCounsellor === c.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {c.name}
                </h3>

                <div className="text-sm space-y-1 text-slate-700">
                  <p>
                    <span className="font-medium">Specialization:</span>{' '}
                    {c.specialization}
                  </p>
                  <p>
                    <span className="font-medium">Experience:</span>{' '}
                    {c.experience} years
                  </p>
                  <p className="text-slate-600 mt-2">
                    <span className="font-medium">About:</span> {c.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedCounsellor && (
          <div className="bg-white p-6 rounded-2xl border mb-8">
            <h2 className="text-xl font-bold mb-4">Select Date & Time</h2>

            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="border rounded-lg p-3 w-full mb-4"
            />

            <div className="grid grid-cols-2 gap-3">
              {selectedCounsellorData?.availability.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`p-2 rounded-lg ${
                    selectedTime === time
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedCounsellor && selectedDate && selectedTime && (
          <button
            onClick={handleBooking}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            Confirm Booking
          </button>
        )}
      </div>
    </div>
  );
}
