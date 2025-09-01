import { useState } from "react";
import PatientSidebar from "../components/PatientSidebar";
import PatientHeader from "../components/PatientHeader";

export default function SearchTrials() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const searchResults = [
    {
      id: 1,
      title: "Phase III Alzheimer's Disease Treatment Study",
      description: "Evaluating the efficacy of new Alzheimer's treatment in patients with mild to moderate cognitive impairment.",
      doctorName: "Dr. Sarah Johnson",
      location: "Stanford Medical Center",
      phase: "Phase III",
      status: "Recruiting",
      matchPercentage: 95,
      eligibility: ["Age 65+", "Mild cognitive impairment", "No current treatment"]
    },
    {
      id: 2,
      title: "Cardiovascular Health Prevention Trial",
      description: "Long-term study examining preventive measures for cardiovascular disease in high-risk patients.",
      doctorName: "Dr. Michael Chen",
      location: "Mayo Clinic",
      phase: "Phase II",
      status: "Recruiting",
      matchPercentage: 87,
      eligibility: ["Age 45-75", "High blood pressure", "Family history"]
    },
    {
      id: 3,
      title: "Cancer Immunotherapy Clinical Trial",
      description: "Testing innovative immunotherapy approaches for advanced stage cancer patients.",
      doctorName: "Dr. Emily Rodriguez",
      location: "Johns Hopkins Hospital",
      phase: "Phase I",
      status: "Recruiting",
      matchPercentage: 72,
      eligibility: ["Advanced cancer", "Previous treatment", "Good performance status"]
    },
    {
      id: 4,
      title: "Diabetes Management Study",
      description: "Investigating new approaches to diabetes management and glucose control.",
      doctorName: "Dr. James Wilson",
      location: "UCLA Medical Center",
      phase: "Phase III",
      status: "Recruiting",
      matchPercentage: 91,
      eligibility: ["Type 2 diabetes", "Age 18-70", "HbA1c > 7%"]
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="flex">
        <PatientSidebar currentPage="search-trials" />

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          <PatientHeader 
            title="Search Clinical Trials" 
            subtitle="Find clinical trials that match your medical condition and preferences" 
          />

          {/* Page Content */}
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Search Form */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="grid md:grid-cols-4 gap-4 mb-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Medical Condition</label>
                    <div className="relative">
                      <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                      </svg>
                      <input
                        type="text"
                        placeholder="e.g., Alzheimer's, Diabetes, Cancer"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select location</option>
                      <option value="california">California</option>
                      <option value="newyork">New York</option>
                      <option value="texas">Texas</option>
                      <option value="florida">Florida</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phase</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Any phase</option>
                      <option value="phase1">Phase I</option>
                      <option value="phase2">Phase II</option>
                      <option value="phase3">Phase III</option>
                      <option value="phase4">Phase IV</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                    Search Trials
                  </button>
                  <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                    </svg>
                    Advanced Filters
                  </button>
                </div>
              </div>
              
              {/* Search Results */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Search Results ({searchResults.length} trials found)
                  </h2>
                  <div className="flex items-center gap-3">
                    <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                      <option value="relevance">Sort by Relevance</option>
                      <option value="date">Sort by Date</option>
                      <option value="location">Sort by Location</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid gap-6">
                  {searchResults.map((trial) => (
                    <div key={trial.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-semibold text-gray-900">{trial.title}</h3>
                            <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                              trial.matchPercentage >= 90 ? 'bg-green-100 text-green-800' :
                              trial.matchPercentage >= 80 ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {trial.matchPercentage}% Match
                            </span>
                            <span className="text-xs font-medium px-2.5 py-0.5 rounded-full border border-gray-300 text-gray-700">
                              {trial.phase}
                            </span>
                            <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-green-100 text-green-800">
                              {trial.status}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-4">{trial.description}</p>
                          
                          <div className="grid md:grid-cols-3 gap-4 mb-4">
                            <div className="flex items-center gap-2 text-sm">
                              <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                              </svg>
                              <div>
                                <div className="font-medium">Principal Investigator</div>
                                <div className="text-gray-500">{trial.doctorName}</div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2 text-sm">
                              <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                              </svg>
                              <div>
                                <div className="font-medium">Location</div>
                                <div className="text-gray-500">{trial.location}</div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2 text-sm">
                              <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              <div>
                                <div className="font-medium">Eligibility</div>
                                <div className="text-gray-500">{trial.eligibility.join(", ")}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col gap-2 ml-6">
                          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            Apply Now
                          </button>
                          <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            Learn More
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}