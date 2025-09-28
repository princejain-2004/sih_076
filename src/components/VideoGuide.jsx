import React, { useState } from 'react';
import { Play, Book, Clock, Users } from 'lucide-react';

const VideoGuide = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videoGuides = [
    {
      id: '1',
      title: 'Getting Started with KrishiSaathi',
      titleLocal: 'KrishiSaathi ഉപയോഗിക്കാൻ തുടങ്ങുന്നത്',
      description: 'Complete walkthrough of all features and how to use them effectively',
      duration: '5:30',
      category: 'getting-started',
      difficulty: 'Beginner',
      views: 12500,
      thumbnail: '🎬',
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
    },
    {
      id: '2',
      title: 'Using the AI Chatbot for Crop Advice',
      titleLocal: 'വിള ഉപദേശത്തിനായി AI ചാറ്റ്ബോട്ട് ഉപയോഗിക്കുക',
      description: 'Learn how to ask the right questions and upload photos for accurate advice',
      duration: '3:45',
      category: 'features',
      difficulty: 'Beginner',
      views: 8900,
      thumbnail: '🤖',
      videoUrl: 'https://www.w3schools.com/html/movie.mp4'
    },
    // ... add more videos here
  ];

  const categories = [
    { id: 'all', name: 'All Videos', count: videoGuides.length },
    { id: 'getting-started', name: 'Getting Started', count: videoGuides.filter(v => v.category === 'getting-started').length },
    { id: 'features', name: 'Platform Features', count: videoGuides.filter(v => v.category === 'features').length },
    { id: 'farming-tips', name: 'Farming Tips', count: videoGuides.filter(v => v.category === 'farming-tips').length },
    { id: 'troubleshooting', name: 'Troubleshooting', count: videoGuides.filter(v => v.category === 'troubleshooting').length }
  ];

  const filteredVideos = selectedCategory === 'all'
    ? videoGuides
    : videoGuides.filter(video => video.category === selectedCategory);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (selectedVideo) {
    const video = videoGuides.find(v => v.id === selectedVideo);
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Play className="w-6 h-6 text-purple-600" />
            <h3 className="text-xl font-semibold text-gray-900">Video Guide</h3>
          </div>
          <button
            onClick={() => setSelectedVideo(null)}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            ← Back to All Videos
          </button>
        </div>

        {video && (
          <div>
            {/* Video Player */}
            <div className="aspect-video bg-black rounded-lg overflow-hidden mb-6">
              <video
                src={video.videoUrl}
                controls
                className="w-full h-full"
              />
            </div>

            {/* Video Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">Duration: {video.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{video.views.toLocaleString()} views</span>
              </div>
              <div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(video.difficulty)}`}>
                  {video.difficulty}
                </span>
              </div>
            </div>

            <p className="text-gray-700 mb-6">{video.description}</p>
          </div>
        )}
      </div>
    );
  }

  // List view
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
          <Book className="w-6 h-6 text-green-600" />
          <span>Video Guides</span>
        </h3>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
              selectedCategory === cat.id
                ? 'bg-green-600 text-white border-green-600'
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            {cat.name} ({cat.count})
          </button>
        ))}
      </div>

      {/* Video Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVideos.map(video => (
          <div
            key={video.id}
            className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition"
            onClick={() => setSelectedVideo(video.id)}
          >
            <div className="flex items-center justify-center h-32 bg-gray-100 text-4xl rounded-lg mb-3">
              {video.thumbnail}
            </div>
            <h4 className="text-md font-semibold text-gray-900">{video.title}</h4>
            <p className="text-sm text-gray-500">{video.titleLocal}</p>
            <p className="text-xs text-gray-400 mt-1">{video.duration} • {video.views.toLocaleString()} views</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoGuide;
