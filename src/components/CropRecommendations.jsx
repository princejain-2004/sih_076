import React from 'react';
import { Leaf, Calendar, TrendingUp, AlertCircle } from 'lucide-react';

const CropRecommendations = () => {
  const recommendedCrops = [
    {
      id: '1',
      name: 'Rice',
      nameLocal: 'നെല്ല്',
      season: 'Kharif',
      plantingTime: 'June - July',
      harvestTime: 'October - November',
      expectedYield: '4-6 tons/hectare',
      marketPrice: '₹20-25/kg',
      difficulty: 'Medium',
      waterRequirement: 'High',
      profitPotential: 'Medium'
    },
    {
      id: '2',
      name: 'Coconut',
      nameLocal: 'തേങ്ങ',
      season: 'Perennial',
      plantingTime: 'May - September',
      harvestTime: 'Year-round after 6 years',
      expectedYield: '50-80 nuts/tree/year',
      marketPrice: '₹15-20/nut',
      difficulty: 'Easy',
      waterRequirement: 'Medium',
      profitPotential: 'High'
    },
    {
      id: '3',
      name: 'Black Pepper',
      nameLocal: 'കുരുമുളക്',
      season: 'Perennial',
      plantingTime: 'June - September',
      harvestTime: 'December - February',
      expectedYield: '2-5 kg/vine',
      marketPrice: '₹400-600/kg',
      difficulty: 'Medium',
      waterRequirement: 'Medium',
      profitPotential: 'High'
    },
    {
      id: '4',
      name: 'Banana',
      nameLocal: 'വാഴ',
      season: 'Year-round',
      plantingTime: 'March - May, September - October',
      harvestTime: '12-15 months',
      expectedYield: '15-25 kg/plant',
      marketPrice: '₹15-25/kg',
      difficulty: 'Easy',
      waterRequirement: 'Medium',
      profitPotential: 'Medium'
    }
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProfitColor = (profit) => {
    switch (profit) {
      case 'High': return 'text-green-600';
      case 'Medium': return 'text-yellow-600';
      case 'Low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Leaf className="w-6 h-6 text-green-600" />
        <h3 className="text-xl font-semibold text-gray-900">Recommended Crops</h3>
        <span className="text-sm text-gray-500">Based on your location & season</span>
      </div>

      <div className="grid gap-4">
        {recommendedCrops.map((crop) => (
          <div key={crop.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="text-lg font-semibold text-gray-900">{crop.name}</h4>
                <p className="text-sm text-gray-600">{crop.nameLocal}</p>
              </div>
              <div className="flex space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(crop.difficulty)}`}>
                  {crop.difficulty}
                </span>
                <div className={`flex items-center space-x-1 ${getProfitColor(crop.profitPotential)}`}>
                  <TrendingUp size={16} />
                  <span className="text-xs font-medium">{crop.profitPotential} Profit</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
              <div>
                <p className="text-xs text-gray-500 mb-1">Planting</p>
                <p className="text-sm font-medium text-gray-900">{crop.plantingTime}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Harvest</p>
                <p className="text-sm font-medium text-gray-900">{crop.harvestTime}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Expected Yield</p>
                <p className="text-sm font-medium text-gray-900">{crop.expectedYield}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Market Price</p>
                <p className="text-sm font-medium text-green-600">{crop.marketPrice}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>💧 {crop.waterRequirement} Water</span>
                <span>🌱 {crop.season} Season</span>
              </div>
              <button className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-blue-900 mb-1">Pro Tip</h4>
            <p className="text-sm text-blue-800">
              Consider crop rotation and companion planting to maximize yield and soil health. 
              Intercropping banana with black pepper can increase your profit per acre.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropRecommendations;
