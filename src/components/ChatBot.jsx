import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Camera, X, Volume2 } from 'lucide-react';

const ChatBot = ({ language, isOpen, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const translations = {
    en: {
      title: 'Farm Assistant',
      placeholder: 'Ask about crops, pesticides, weather...',
      send: 'Send',
      recording: 'Recording...',
      uploadImage: 'Upload Image',
      startVoice: 'Start Voice Message'
    },
    ml: {
      title: 'കൃഷി സഹായി',
      placeholder: 'വിളകൾ, കീടനാശിനികൾ, കാലാവസ്ഥ എന്നിവയെക്കുറിച്ച് ചോദിക്കുക...',
      send: 'അയയ്ക്കുക',
      recording: 'റെക്കോർഡിംഗ്...',
      uploadImage: 'ചിത്രം അപ്‌ലോഡ് ചെയ്യുക',
      startVoice: 'ശബ്ദ സന്ദേശം ആരംഭിക്കുക'
    },
    hi: {
      title: 'कृषि सहायक',
      placeholder: 'फसलों, कीटनाशकों, मौसम के बारे में पूछें...',
      send: 'भेजें',
      recording: 'रिकॉर्डिंग...',
      uploadImage: 'छवि अपलोड करें',
      startVoice: 'वॉयस मैसेज शुरू करें'
    }
  };

  const t = translations[language] || translations.en;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const greetings = {
      en: "Hello! I'm your farming assistant. I can help you with crop advice, pest control, weather information, and government schemes. How can I help you today?",
      ml: "നമസ്കാരം! ഞാൻ നിങ്ങളുടെ കൃഷി സഹായിയാണ്. വിള ഉപദേശം, കീട നിയന്ത്രണം, കാലാവസ്ഥാ വിവരങ്ങൾ, സർക്കാർ പദ്ധതികൾ എന്നിവയിൽ ഞാൻ സഹായിക്കാം. ഇന്ന് ഞാൻ എങ്ങനെ സഹായിക്കാം?",
      hi: "नमस्ते! मैं आपका कृषि सहायक हूँ। मैं फसल सलाह, कीट नियंत्रण, मौसम की जानकारी और सरकारी योजनाओं में आपकी मदद कर सकता हूँ। आज मैं आपकी कैसे सहायता कर सकता हूँ?"
    };

    if (messages.length === 0) {
      setMessages([{
        id: '1',
        text: greetings[language] || greetings.en,
        isUser: false,
        timestamp: new Date(),
        type: 'text'
      }]);
    }
  }, [language]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    setTimeout(() => {
      const responses = {
        en: [
          "Based on your location and current weather, I recommend planting rice during the monsoon season. Here are some government schemes that might help: PM-KISAN (₹6000/year), Soil Health Card Scheme, and Pradhan Mantri Fasal Bima Yojana for crop insurance.",
          "For pest control, I suggest using neem-based organic pesticides. They are effective against most common pests and safe for the environment. Apply during early morning or evening for best results.",
          "The weather forecast shows good rainfall this week. It's an ideal time for sowing. Make sure to prepare your fields with proper drainage to prevent waterlogging."
        ],
        ml: [
          "നിങ്ങളുടെ സ്ഥാനവും നിലവിലെ കാലാവസ്ഥയും അടിസ്ഥാനമാക്കി, മൺസൂൺ കാലത്ത് നെല്ല് നടാൻ ഞാൻ ശുപാർശ ചെയ്യുന്നു. സഹായിച്ചേക്കാവുന്ന ചില സർക്കാർ പദ്ധതികൾ: PM-KISAN (₹6000/വർഷം), മണ്ണിന്റെ ആരോഗ്യ കാർഡ് പദ്ധതി, വിള ഇൻഷുറൻസിനായി പ്രധാനമന്ത്രി ഫസൽ ബീമ യോജന.",
          "കീട നിയന്ത്രണത്തിനായി, വേപ്പ് അടിസ്ഥാനമാക്കിയുള്ള ജൈവ കീടനാശിനികൾ ഉപയോഗിക്കാൻ ഞാൻ നിർദ്ദേശിക്കുന്നു. അവ മിക്ക സാധാരണ കീടങ്ങൾക്കെതിരെയും ഫലപ്രദമാണ്, പരിസ്ഥിതിക്ക് സുരക്ഷിതവുമാണ്.",
          "കാലാവസ്ഥാ പ്രവചനം ഈ ആഴ്ച നല്ല മഴ കാണിക്കുന്നു. വിത്ത് വിതയ്ക്കാൻ അനുയോജ്യമായ സമയമാണിത്. ജലക്കെട്ട് തടയാൻ ശരിയായ ഡ്രെയിനേജോടെ നിങ്ങളുടെ വയലുകൾ തയ്യാറാക്കുക."
        ],
        hi: [
          "आपके स्थान और वर्तमान मौसम के आधार पर, मैं मानसून के दौरान धान लगाने की सलाह देता हूं। कुछ सरकारी योजनाएं जो मदद कर सकती हैं: PM-KISAN (₹6000/वर्ष), मृदा स्वास्थ्य कार्ड योजना, और फसल बीमा के लिए प्रधानमंत्री फसल बीमा योजना।",
          "कीट नियंत्रण के लिए, मैं नीम आधारित जैविक कीटनाशकों का उपयोग करने का सुझाव देता हूं। ये अधिकांश सामान्य कीटों के खिलाफ प्रभावी हैं और पर्यावरण के लिए सुरक्षित हैं।",
          "मौसम पूर्वानुमान इस सप्ताह अच्छी बारिश दिखा रहा है। यह बुवाई के लिए आदर्श समय है। जलभराव को रोकने के लिए अपने खेतों को उचित जल निकासी के साथ तैयार करना सुनिश्चित करें।"
        ]
      };

      const responseArray = responses[language] || responses.en;
      const randomResponse = responseArray[Math.floor(Math.random() * responseArray.length)];

      const aiMessage = {
        id: (Date.now() + 1).toString(),
        text: randomResponse,
        isUser: false,
        timestamp: new Date(),
        type: 'text'
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageMessage = {
        id: Date.now().toString(),
        text: `Image uploaded: ${file.name}`,
        isUser: true,
        timestamp: new Date(),
        type: 'image'
      };
      setMessages(prev => [...prev, imageMessage]);

      setTimeout(() => {
        const aiResponse = {
          id: (Date.now() + 1).toString(),
          text: "I can see signs of leaf blight in your crop. This appears to be caused by fungal infection. Apply copper-based fungicide spray in the evening. Ensure proper spacing between plants for better air circulation.",
          isUser: false,
          timestamp: new Date(),
          type: 'text'
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 2000);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        const audioMessage = {
          id: Date.now().toString(),
          text: "Voice message recorded",
          isUser: true,
          timestamp: new Date(),
          type: 'audio'
        };
        setMessages(prev => [...prev, audioMessage]);
      }, 3000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">🤖</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{t.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg ${
                  message.isUser
                    ? 'bg-green-600 text-white rounded-br-none'
                    : 'bg-gray-100 text-gray-900 rounded-bl-none'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                {message.type === 'audio' && (
                  <button className="mt-2 flex items-center space-x-2 text-xs opacity-75">
                    <Volume2 size={16} />
                    <span>Play</span>
                  </button>
                )}
                <p className="text-xs opacity-75 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 p-3 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.placeholder}
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              title={t.uploadImage}
            >
              <Camera size={20} />
            </button>

            <button
              onClick={toggleRecording}
              className={`p-3 rounded-lg transition-colors ${
                isRecording 
                  ? 'bg-red-500 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              title={isRecording ? t.recording : t.startVoice}
            >
              <Mic size={20} />
            </button>

            <button
              onClick={handleSendMessage}
              className="p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              title={t.send}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
