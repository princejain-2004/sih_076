import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Header from './components/Header';
import ChatBot from './components/ChatBot';
import WeatherWidget from './components/WeatherWidget';
import CropRecommendations from './components/CropRecommendations';
import GovernmentSchemes from './components/GovernmentSchemes';
import CommunityChat from './components/CommunityChat';
import MarketPlace from './components/MarketPlace';
import ExpertConsultation from './components/ExpertConsultation';
import FeedbackForm from './components/FeedbackForm';
import VideoGuide from './components/VideoGuide';

function App() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isChatBotOpen, setIsChatBotOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const translations = {
    en: {
      welcome: "Welcome to KrishiSaathi",
      subtitle: "Your AI-powered farming companion for better harvests",
      dashboardTitle: "Dashboard",
      cropsTitle: "Crop Recommendations",
      marketTitle: "Marketplace",
      communityTitle: "Community",
      expertsTitle: "Expert Consultation",
      feedbackTitle: "Feedback",
      videoTitle: "Video Guides"
    },
    ml: {
      welcome: "KrishiSaathi-യിലേക്ക് സ്വാഗതം",
      subtitle: "മികച്ച വിളവിനായി നിങ്ങളുടെ AI-പ്രവർത്തിത കൃഷി സഹയാത്രികൻ",
      dashboardTitle: "ഡാഷ്ബോർഡ്",
      cropsTitle: "വിള ശുപാർശകൾ",
      marketTitle: "മാർക്കറ്റ്പ്ലേസ്",
      communityTitle: "സമൂഹം",
      expertsTitle: "വിദഗ്ധ കൂടിക്കാഴ്ച",
      feedbackTitle: "അഭിപ്രായം",
      videoTitle: "വീഡിയോ ഗൈഡുകൾ"
    },
    hi: {
      welcome: "KrishiSaathi में आपका स्वागत है",
      subtitle: "बेहतर फसल के लिए आपका AI-संचालित कृषि साथी",
      dashboardTitle: "डैशबोर्ड",
      cropsTitle: "फसल सिफारिशें",
      marketTitle: "बाज़ार",
      communityTitle: "समुदाय",
      expertsTitle: "विशेषज्ञ परामर्श",
      feedbackTitle: "प्रतिक्रिया",
      videoTitle: "वीडियो गाइड"
    }
  };

  const t = translations[currentLanguage] || translations.en;

  const renderContent = () => {
    switch (activeTab) {
      case 'crops':
        return <CropRecommendations />;
      case 'market':
        return <MarketPlace />;
      case 'community':
        return <CommunityChat />;
      case 'experts':
        return <ExpertConsultation />;
      case 'feedback':
        return <FeedbackForm />;
      case 'videos':
        return <VideoGuide />;
      default:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <CropRecommendations />
              </div>
              <div>
                <WeatherWidget />
              </div>
            </div>
            <GovernmentSchemes />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t.welcome}
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            {t.subtitle}
          </p>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {[
              { id: 'dashboard', label: t.dashboardTitle, icon: '📊' },
              { id: 'crops', label: t.cropsTitle, icon: '🌾' },
              { id: 'market', label: t.marketTitle, icon: '🛒' },
              { id: 'community', label: t.communityTitle, icon: '👥' },
              { id: 'experts', label: t.expertsTitle, icon: '👨‍🌾' },
              { id: 'videos', label: t.videoTitle, icon: '🎥' },
              { id: 'feedback', label: t.feedbackTitle, icon: '💬' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-green-50 hover:text-green-600'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        {renderContent()}

        {/* Floating Action Buttons */}
        <div className="fixed bottom-6 right-6 space-y-4 z-40">
          {/* AI Chatbot Button */}
          <button
            onClick={() => setIsChatBotOpen(true)}
            className="w-14 h-14 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition-colors flex items-center justify-center"
            title="AI Assistant"
          >
            <MessageCircle size={24} />
          </button>

          {/* Notification Badge */}
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs flex items-center justify-center font-medium">
            3
          </div>
        </div>
      </main>

      {/* ChatBot Modal */}
      <ChatBot
        language={currentLanguage}
        isOpen={isChatBotOpen}
        onClose={() => setIsChatBotOpen(false)}
      />

      {/* Emergency Notification Example */}
      {/* <div className="fixed top-20 right-4 max-w-sm bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg shadow-lg z-30">
        <div className="flex">
          <div className="flex-shrink-0">
            <span className="text-yellow-400">⚠️</span>
          </div>
          <div className="ml-3">
            <p className="text-sm text-yellow-800">
              <strong>Weather Alert:</strong> Heavy rainfall expected tomorrow. Harvest rice crops if ready.
            </p>
            <button className="text-xs text-yellow-600 hover:text-yellow-800 font-medium mt-1">
              View Details →
            </button>
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default App;
