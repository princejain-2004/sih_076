import React, { useState } from 'react';
import { Send, Mic, Phone, Video, Search, Users, MessageCircle } from 'lucide-react';

const CommunityChat = () => {
  const [selectedRoom, setSelectedRoom] = useState('1');
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: '1',
      user: 'Ravi Kumar',
      avatar: '👨‍🌾',
      message: 'Has anyone tried the new organic pesticide for rice crops? Looking for reviews.',
      timestamp: new Date(Date.now() - 3600000),
      type: 'text',
      isOnline: true
    },
    {
      id: '2',
      user: 'Priya Nair',
      avatar: '👩‍🌾',
      message: 'Yes! I used it last season. Very effective against stem borer. Reduced damage by 80%.',
      timestamp: new Date(Date.now() - 3300000),
      type: 'text',
      isOnline: true
    },
    {
      id: '3',
      user: 'Suresh Patel',
      avatar: '👨‍🌾',
      message: 'The price of rice has gone up in Kochi market. ₹28/kg today.',
      timestamp: new Date(Date.now() - 1800000),
      type: 'text',
      isOnline: false
    },
    {
      id: '4',
      user: 'Lakshmi Menon',
      avatar: '👩‍🌾',
      message: 'Voice message: Weather forecast shows heavy rain next week...',
      timestamp: new Date(Date.now() - 900000),
      type: 'audio',
      isOnline: true
    },
    {
      id: '5',
      user: 'Arun Krishnan',
      avatar: '👨‍🌾',
      message: 'Thank you for the weather update! I will harvest my rice before the rain.',
      timestamp: new Date(Date.now() - 300000),
      type: 'text',
      isOnline: true
    }
  ]);

  const chatRooms = [
    {
      id: '1',
      name: 'Rice Farming Community',
      description: 'Share tips about rice cultivation',
      members: 1247,
      lastActivity: new Date(),
      category: 'crops'
    },
    {
      id: '2',
      name: 'Local Market Updates',
      description: 'Daily market prices and trends',
      members: 892,
      lastActivity: new Date(Date.now() - 300000),
      category: 'market'
    },
    {
      id: '3',
      name: 'Weather Alerts',
      description: 'Weather updates and farming advice',
      members: 2156,
      lastActivity: new Date(Date.now() - 600000),
      category: 'weather'
    },
    {
      id: '4',
      name: 'Organic Farming',
      description: 'Pesticide-free farming techniques',
      members: 743,
      lastActivity: new Date(Date.now() - 900000),
      category: 'crops'
    }
  ];

  const currentRoom = chatRooms.find(room => room.id === selectedRoom) || chatRooms[0];

  const getCategoryColor = (category) => {
    switch (category) {
      case 'crops': return 'bg-green-100 text-green-800';
      case 'market': return 'bg-blue-100 text-blue-800';
      case 'weather': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // ✅ Add text message
  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      user: 'You',
      avatar: '🧑‍🌾',
      message: message.trim(),
      timestamp: new Date(),
      type: 'text',
      isOnline: true
    };

    setMessages([...messages, newMessage]);
    setMessage('');
  };

  // ✅ Toggle recording logic (simulate adding audio message)
  const toggleRecording = () => {
    if (isRecording) {
      // Stop recording → add fake audio message
      const audioMessage = {
        id: Date.now().toString(),
        user: 'You',
        avatar: '🧑‍🌾',
        message: 'Voice message',
        timestamp: new Date(),
        type: 'audio',
        isOnline: true
      };
      setMessages([...messages, audioMessage]);
    }
    setIsRecording(!isRecording);
  };

  const filteredRooms = chatRooms.filter(room =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    room.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-[600px] flex">
      {/* Sidebar */}
      <div className="w-1/3 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <MessageCircle className="w-5 h-5 mr-2 text-green-600" />
            Community Chat
          </h3>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search rooms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredRooms.map((room) => (
            <button
              key={room.id}
              onClick={() => setSelectedRoom(room.id)}
              className={`w-full p-4 text-left border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                selectedRoom === room.id ? 'bg-green-50 border-l-4 border-l-green-600' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-1">
                <h4 className="font-medium text-gray-900 text-sm">{room.name}</h4>
                <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(room.category)}`}>
                  {room.category}
                </span>
              </div>
              <p className="text-xs text-gray-600 mb-2">{room.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span className="flex items-center">
                  <Users className="w-3 h-3 mr-1" />
                  {room.members}
                </span>
                <span>{room.lastActivity.toLocaleTimeString()}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-gray-900">{currentRoom.name}</h4>
              <p className="text-sm text-gray-600">{currentRoom.members} members • {currentRoom.description}</p>
            </div>
            <div className="flex space-x-2">
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Phone size={18} />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Video size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm">
                  {msg.avatar}
                </div>
                {msg.isOnline && (
                  <div className="w-2 h-2 bg-green-500 rounded-full -mt-2 ml-6"></div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-medium text-sm text-gray-900">{msg.user}</span>
                  <span className="text-xs text-gray-500">{msg.timestamp.toLocaleTimeString()}</span>
                </div>
                <div className="bg-gray-100 rounded-lg p-3">
                  {msg.type === 'audio' ? (
                    <div className="flex items-center space-x-2">
                      <button className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white">
                        ▶
                      </button>
                      <div className="flex-1 h-2 bg-gray-300 rounded-full">
                        <div className="w-1/3 h-full bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-xs text-gray-500">0:45</span>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-800">{msg.message}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button
              onClick={toggleRecording}
              className={`p-3 rounded-lg transition-colors ${
                isRecording 
                  ? 'bg-red-500 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Mic size={20} />
            </button>
            <button
              onClick={handleSendMessage}
              className="p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityChat;
