import React, { useState } from 'react';
import { MessageSquare, Star, Send, CheckCircle } from 'lucide-react';

interface FeedbackData {
  rating: number;
  category: string;
  subject: string;
  message: string;
  contact: string;
  improvements: string[];
}

const FeedbackForm: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackData>({
    rating: 0,
    category: '',
    subject: '',
    message: '',
    contact: '',
    improvements: []
  });

  const categories = [
    'Overall Experience',
    'AI Chatbot',
    'Weather Information',
    'Crop Recommendations',
    'Government Schemes',
    'Community Chat',
    'Marketplace',
    'Expert Consultation',
    'Website Performance',
    'Mobile App Experience'
  ];

  const improvementSuggestions = [
    'More local language support',
    'Better crop disease identification',
    'More government scheme updates',
    'Video tutorials',
    'Offline functionality',
    'Better market price predictions',
    'More expert availability',
    'Faster response times',
    'Better mobile experience',
    'More farming tips'
  ];

  const handleRatingClick = (rating: number) => {
    setFeedback(prev => ({ ...prev, rating }));
  };

  const handleImprovementToggle = (improvement: string) => {
    setFeedback(prev => ({
      ...prev,
      improvements: prev.improvements.includes(improvement)
        ? prev.improvements.filter(i => i !== improvement)
        : [...prev.improvements, improvement]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Submit feedback logic here
    console.log('Feedback submitted:', feedback);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFeedback({
        rating: 0,
        category: '',
        subject: '',
        message: '',
        contact: '',
        improvements: []
      });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-600 mb-4">
          Your feedback has been submitted successfully. We really appreciate your input!
        </p>
        <div className="text-sm text-gray-500">
          Your feedback helps us improve KrishiSaathi for all farmers.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <MessageSquare className="w-6 h-6 text-purple-600" />
        <h3 className="text-xl font-semibold text-gray-900">Share Your Feedback</h3>
        <span className="text-sm text-gray-500">Help us improve</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Overall Rating */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            How would you rate your overall experience?
          </label>
          <div className="flex items-center space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleRatingClick(star)}
                className={`p-1 rounded transition-colors ${
                  feedback.rating >= star ? 'text-yellow-500' : 'text-gray-300 hover:text-yellow-400'
                }`}
              >
                <Star size={32} fill={feedback.rating >= star ? 'currentColor' : 'none'} />
              </button>
            ))}
            <span className="ml-2 text-sm text-gray-600">
              {feedback.rating > 0 && (
                feedback.rating === 1 ? 'Poor' :
                feedback.rating === 2 ? 'Fair' :
                feedback.rating === 3 ? 'Good' :
                feedback.rating === 4 ? 'Very Good' : 'Excellent'
              )}
            </span>
          </div>
        </div>

        {/* Category Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Which feature would you like to give feedback about?
          </label>
          <select
            value={feedback.category}
            onChange={(e) => setFeedback(prev => ({ ...prev, category: e.target.value }))}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            required
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {/* Subject */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Subject
          </label>
          <input
            type="text"
            value={feedback.subject}
            onChange={(e) => setFeedback(prev => ({ ...prev, subject: e.target.value }))}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="Brief description of your feedback"
            required
          />
        </div>

        {/* Detailed Feedback */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Detailed Feedback
          </label>
          <textarea
            rows={4}
            value={feedback.message}
            onChange={(e) => setFeedback(prev => ({ ...prev, message: e.target.value }))}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="Please share your detailed feedback, suggestions, or any issues you experienced..."
            required
          />
        </div>

        {/* Improvement Suggestions */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            What improvements would you like to see? (Select all that apply)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {improvementSuggestions.map((improvement) => (
              <label key={improvement} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={feedback.improvements.includes(improvement)}
                  onChange={() => handleImprovementToggle(improvement)}
                  className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-sm text-gray-700">{improvement}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Contact Information (Optional) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Contact Information (Optional)
          </label>
          <input
            type="text"
            value={feedback.contact}
            onChange={(e) => setFeedback(prev => ({ ...prev, contact: e.target.value }))}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="Your phone number or email (if you want us to follow up)"
          />
          <p className="text-xs text-gray-500 mt-1">
            We'll only use this to follow up on your feedback if needed
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full px-6 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2"
        >
          <Send size={20} />
          <span>Submit Feedback</span>
        </button>
      </form>

      {/* Appreciation Message */}
      <div className="mt-6 p-4 bg-purple-50 rounded-lg">
        <h4 className="text-sm font-semibold text-purple-900 mb-1">🙏 Your Voice Matters</h4>
        <p className="text-sm text-purple-800">
          Every piece of feedback helps us make KrishiSaathi better for farmers across India. 
          Thank you for taking the time to help us improve!
        </p>
      </div>
    </div>
  );
};

export default FeedbackForm;