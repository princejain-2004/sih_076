import React, { useState } from 'react';
import { FileText, ExternalLink, Calendar, Users, DollarSign, CheckCircle } from 'lucide-react';

const GovernmentSchemes = () => {
  const [selectedScheme, setSelectedScheme] = useState(null);

  const schemes = [
    {
      id: '1',
      name: 'PM-KISAN Samman Nidhi',
      nameLocal: 'PM-കിസാൻ സമ്മാൻ നിധി',
      description: 'Income support scheme providing ₹6,000 per year to eligible farmer families',
      benefit: '₹6,000 per year in 3 installments',
      eligibility: ['Small and marginal farmers', 'Landholding up to 2 hectares', 'Indian citizenship required'],
      deadline: 'Open throughout the year',
      status: 'active',
      applicationLink: 'https://pmkisan.gov.in/',
      documents: ['Aadhaar Card', 'Bank Account Details', 'Land Records', 'Mobile Number']
    },
    {
      id: '2',
      name: 'Pradhan Mantri Fasal Bima Yojana',
      nameLocal: 'പ്രധാനമന്ത്രി ഫസൽ ബീമ യോജന',
      description: 'Crop insurance scheme to protect farmers against crop loss due to natural calamities',
      benefit: 'Up to ₹2 lakh coverage per farmer per season',
      eligibility: ['All farmers growing notified crops', 'Tenant farmers with valid documents', 'Sharecroppers with agreements'],
      deadline: 'Before sowing season',
      status: 'ending_soon',
      applicationLink: 'https://pmfby.gov.in/',
      documents: ['Aadhaar Card', 'Bank Account', 'Land Documents', 'Sowing Certificate']
    },
    {
      id: '3',
      name: 'Soil Health Card Scheme',
      nameLocal: 'മണ്ണിന്റെ ആരോഗ്യ കാർഡ് പദ്ധതി',
      description: 'Free soil testing and nutrient management recommendations for sustainable farming',
      benefit: 'Free soil testing every 2-3 years',
      eligibility: ['All farmers', 'Land ownership or cultivation proof required'],
      deadline: 'Ongoing',
      status: 'active',
      applicationLink: 'https://soilhealth.dac.gov.in/',
      documents: ['Land Records', 'Identity Proof', 'Address Proof']
    },
    {
      id: '4',
      name: 'Kisan Credit Card',
      nameLocal: 'കിസാൻ ക്രെഡിറ്റ് കാർഡ്',
      description: 'Flexible credit facility for agricultural and allied activities',
      benefit: 'Credit limit up to ₹3 lakh at 4% interest',
      eligibility: ['Farmers owning cultivable land', 'Tenant farmers with valid lease', 'Self Help Group members'],
      deadline: 'Apply anytime',
      status: 'active',
      applicationLink: 'https://www.india.gov.in/kisan-credit-card-kcc-scheme',
      documents: ['Identity & Address Proof', 'Land Records', 'Income Certificate', 'Passport Size Photos']
    },
    {
      id: '5',
      name: 'Paramparagat Krishi Vikas Yojana',
      nameLocal: 'പാരമ്പര്യ കൃഷി വികാസ് യോജന',
      description: 'Organic farming promotion with financial support for certification',
      benefit: '₹50,000 per hectare for 3 years',
      eligibility: ['Farmers forming groups of 50', 'Minimum 50 acres cluster', 'Organic farming commitment'],
      deadline: 'State-wise application periods',
      status: 'new',
      applicationLink: 'https://pgsindia-ncof.gov.in/',
      documents: ['Group Formation Certificate', 'Land Records', 'Organic Farming Plan', 'Bank Details']
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'ending_soon': return 'bg-red-100 text-red-800';
      case 'new': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Active';
      case 'ending_soon': return 'Ending Soon';
      case 'new': return 'New';
      default: return 'Unknown';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <FileText className="w-6 h-6 text-blue-600" />
        <h3 className="text-xl font-semibold text-gray-900">Government Schemes</h3>
        <span className="text-sm text-gray-500">Available for farmers</span>
      </div>

      <div className="space-y-4">
        {schemes.map((scheme) => (
          <div key={scheme.id} className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-lg font-semibold text-gray-900">{scheme.name}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(scheme.status)}`}>
                      {getStatusText(scheme.status)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{scheme.nameLocal}</p>
                  <p className="text-sm text-gray-700">{scheme.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="text-xs text-gray-500">Benefit</p>
                    <p className="text-sm font-medium text-green-600">{scheme.benefit}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <div>
                    <p className="text-xs text-gray-500">Deadline</p>
                    <p className="text-sm font-medium text-gray-900">{scheme.deadline}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setSelectedScheme(selectedScheme === scheme.id ? null : scheme.id)}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  {selectedScheme === scheme.id ? 'Show Less' : 'View Details & Apply'}
                </button>
                <a
                  href={scheme.applicationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <span>Apply Now</span>
                  <ExternalLink size={14} />
                </a>
              </div>

              {selectedScheme === scheme.id && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        Eligibility Criteria
                      </h5>
                      <ul className="space-y-1">
                        {scheme.eligibility.map((criteria, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{criteria}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
                        <FileText className="w-4 h-4 mr-1" />
                        Required Documents
                      </h5>
                      <ul className="space-y-1">
                        {scheme.documents.map((doc, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-gray-700">{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      💡 <strong>Application Process:</strong> Click "Apply Now" to visit the official portal. 
                      Create an account, fill the application form, upload required documents, and submit for verification.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GovernmentSchemes;
