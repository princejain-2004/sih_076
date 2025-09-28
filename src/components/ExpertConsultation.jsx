import React, { useState } from 'react';
import { User, Clock, Star, Video, Phone, MessageCircle, Award } from 'lucide-react';

const ExpertConsultation = () => {
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [consultationType, setConsultationType] = useState('chat');

  const experts = [
    {
      id: '1',
      name: 'Dr. Rajesh Kumar',
      specialization: 'Rice & Paddy Cultivation',
      experience: 15,
      rating: 4.9,
      totalConsultations: 1250,
      languages: ['Hindi', 'English', 'Malayalam'],
      available: true,
      nextAvailable: 'Available Now',
      pricePerHour: 0, // Free consultation
      education: 'Ph.D in Agricultural Science, IARI',
      description: 'Specialist in rice diseases, pest management, and sustainable farming practices.',
      avatar: '👨‍🌾'
    },
    {
      id: '2',
      name: 'Dr. Priya Sharma',
      specialization: 'Organic Farming & Soil Health',
      experience: 12,
      rating: 4.8,
      totalConsultations: 890,
      languages: ['Hindi', 'English'],
      available: false,
      nextAvailable: 'Available in 2 hours',
      pricePerHour: 0,
      education: 'M.Sc. Agriculture, Punjab Agricultural University',
      description: 'Expert in organic certification, composting, and natural pest control methods.',
      avatar: '👩‍🌾'
    },
    {
      id: '3',
      name: 'Prof. Suresh Menon',
      specialization: 'Spice Cultivation',
      experience: 20,
      rating: 4.9,
      totalConsultations: 1680,
      languages: ['Malayalam', 'English', 'Tamil'],
      available: true,
      nextAvailable: 'Available Now',
      pricePerHour: 0,
      education: 'Ph.D in Horticulture, Kerala Agricultural University',
      description: 'Leading expert in cardamom, pepper, and other spice crop cultivation.',
      avatar: '👨‍🔬'
    },
    {
      id: '4',
      name: 'Dr. Lakshmi Devi',
      specialization: 'Plant Pathology',
      experience: 18,
      rating: 4.7,
      totalConsultations: 1420,
      languages: ['Telugu', 'Hindi', 'English'],
      available: true,
      nextAvailable: 'Available Now',
      pricePerHour: 0,
      education: 'Ph.D in Plant Pathology, ANGRAU',
      description: 'Specialist in crop diseases, fungal infections, and integrated disease management.',
      avatar: '👩‍🔬'
    }
  ];

  const handleBookConsultation = (expertId) => {
    setSelectedExpert(expertId);
    // Handle booking logic here
  };

  const expert = experts.find(e => e.id === selectedExpert);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <User className="w-6 h-6 text-blue-600" />
        <h3 className="text-xl font-semibold text-gray-900">Expert Consultation</h3>
        <span className="text-sm text-gray-500">Free advice from agricultural experts</span>
      </div>

      {!selectedExpert ? (
        <>
          {/* Expert List */}
          <div className="grid gap-4">
            {experts.map((expert) => (
              <div key={expert.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{expert.avatar}</div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                          <span>{expert.name}</span>
                          {expert.pricePerHour === 0 && (
                            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                              FREE
                            </span>
                          )}
                        </h4>
                        <p className="text-sm text-blue-600 font-medium">{expert.specialization}</p>
                        <p className="text-sm text-gray-600">{expert.education}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                        expert.available 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {expert.nextAvailable}
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 mb-3">{expert.description}</p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{expert.experience} years</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm text-gray-600">{expert.rating} ({expert.totalConsultations})</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Award className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-gray-600">Certified</span>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Languages:</span>
                        <p className="text-sm font-medium text-gray-700">
                          {expert.languages.join(', ')}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleBookConsultation(expert.id)}
                      disabled={!expert.available}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        expert.available
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {expert.available ? 'Book Consultation' : 'Not Available'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call-to-Action for Future Features */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="text-lg font-semibold text-blue-900 mb-2">🚀 Coming Soon</h4>
            <p className="text-blue-800 mb-3">
              We're expanding our expert network! Soon you'll be able to connect with:
            </p>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Veterinary experts for livestock care</li>
              <li>• Financial advisors for agricultural loans</li>
              <li>• Marketing specialists for crop selling strategies</li>
              <li>• Technology experts for farm automation</li>
            </ul>
          </div>
        </>
      ) : (
        /* Consultation Booking Interface */
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="text-4xl">{expert?.avatar}</div>
            <div>
              <h4 className="text-xl font-semibold text-gray-900">{expert?.name}</h4>
              <p className="text-blue-600 font-medium">{expert?.specialization}</p>
              <div className="flex items-center space-x-1 mt-1">
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="text-sm text-gray-600">{expert?.rating} rating</span>
              </div>
            </div>
            <button
              onClick={() => setSelectedExpert(null)}
              className="ml-auto px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              ← Back
            </button>
          </div>

          {/* Consultation Type Selection */}
          <div>
            <h5 className="text-sm font-semibold text-gray-900 mb-3">Choose Consultation Type</h5>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setConsultationType('chat')}
                className={`flex flex-col items-center p-4 rounded-lg border-2 transition-colors ${
                  consultationType === 'chat'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <MessageCircle className="w-8 h-8 text-blue-600 mb-2" />
                <span className="font-medium">Chat</span>
                <span className="text-xs text-gray-500">Text messaging</span>
              </button>
              <button
                onClick={() => setConsultationType('voice')}
                className={`flex flex-col items-center p-4 rounded-lg border-2 transition-colors ${
                  consultationType === 'voice'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Phone className="w-8 h-8 text-blue-600 mb-2" />
                <span className="font-medium">Voice Call</span>
                <span className="text-xs text-gray-500">Audio only</span>
              </button>
              <button
                onClick={() => setConsultationType('video')}
                className={`flex flex-col items-center p-4 rounded-lg border-2 transition-colors ${
                  consultationType === 'video'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Video className="w-8 h-8 text-blue-600 mb-2" />
                <span className="font-medium">Video Call</span>
                <span className="text-xs text-gray-500">Face to face</span>
              </button>
            </div>
          </div>

          {/* Consultation Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe your farming issue or question
              </label>
              <textarea
                rows={4}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Please describe your crops, current issues, location, and any specific questions you have..."
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Language
                </label>
                <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  {expert?.languages.map((lang) => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Urgency Level
                </label>
                <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="low">Low - General advice</option>
                  <option value="medium">Medium - Need help soon</option>
                  <option value="high">High - Urgent problem</option>
                </select>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button className="flex-1 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
              Book Free Consultation
            </button>
            <button 
              onClick={() => setSelectedExpert(null)}
              className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>

          {/* Expert Info */}
          <div className="p-4 bg-green-50 rounded-lg">
            <h5 className="font-semibold text-green-900 mb-2">💚 Free Expert Consultation</h5>
            <p className="text-green-800 text-sm">
              This consultation is completely free as part of our commitment to supporting farmers. 
              Our experts volunteer their time to help improve agricultural practices in India.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpertConsultation;
