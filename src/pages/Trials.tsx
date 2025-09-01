import { useState } from "react";

export default function Trials() {
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");

  // Mock trial data
  const mockTrials = [
    {
      id: "1",
      title: "Phase III Diabetes Treatment Study",
      description: "Evaluating a new medication for Type 2 diabetes management",
      status: "recruiting",
      phase: "Phase III",
      location: "New York, NY",
      duration: "12 months",
      compensation: "$500",
      ageRange: "18-65 years",
      enrolled: 45,
      needed: 100
    },
    {
      id: "2", 
      title: "Cancer Immunotherapy Trial",
      description: "Testing new immunotherapy approach for lung cancer",
      status: "recruiting",
      phase: "Phase II",
      location: "Boston, MA",
      duration: "18 months",
      compensation: "$1000",
      ageRange: "21-75 years",
      enrolled: 23,
      needed: 60
    }
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Find Clinical Trials</h2>
          <p className="text-xl text-gray-600">Discover research opportunities that match your health profile</p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="grid lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search Condition</label>
              <input
                type="text"
                placeholder="e.g., diabetes, cancer, depression"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                placeholder="City, State or ZIP"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Study Phase</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">All Phases</option>
                <option value="phase-1">Phase I</option>
                <option value="phase-2">Phase II</option>
                <option value="phase-3">Phase III</option>
                <option value="phase-4">Phase IV</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 font-medium">
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <p className="text-gray-600">Showing {mockTrials.length} clinical trials</p>
          </div>

          {/* Trial Cards */}
          <div className="space-y-6">
            {mockTrials.map((trial) => (
              <div key={trial.id} className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{trial.title}</h3>
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        {trial.status}
                      </span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {trial.phase}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">📍 {trial.location}</p>
                    <p className="text-gray-700">{trial.description}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <span className="text-gray-600">Duration:</span>
                    <span className="text-gray-900 ml-2">{trial.duration}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Compensation:</span>
                    <span className="text-gray-900 ml-2">{trial.compensation}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Age Range:</span>
                    <span className="text-gray-900 ml-2">{trial.ageRange}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Enrolled:</span>
                    <span className="text-gray-900 ml-2">{trial.enrolled}/{trial.needed} participants</span>
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                    Learn More
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}