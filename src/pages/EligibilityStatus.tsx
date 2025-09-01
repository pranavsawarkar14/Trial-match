import PatientSidebar from "../components/PatientSidebar";
import PatientHeader from "../components/PatientHeader";

export default function EligibilityStatus() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="flex">
        <PatientSidebar currentPage="eligibility-status" />

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          <PatientHeader 
            title="Eligibility Status" 
            subtitle="Check your eligibility status for applied trials" 
          />

          {/* Page Content */}
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="max-w-6xl mx-auto space-y-6">
              {/* Status Overview */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
                  <div className="flex items-center">
                    <div className="p-2 sm:p-3 bg-green-100 rounded-lg">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3 sm:ml-4">
                      <p className="text-xs sm:text-sm font-medium text-gray-600">Approved</p>
                      <p className="text-xl sm:text-2xl font-bold text-gray-900">1</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
                  <div className="flex items-center">
                    <div className="p-2 sm:p-3 bg-yellow-100 rounded-lg">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3 sm:ml-4">
                      <p className="text-xs sm:text-sm font-medium text-gray-600">Under Review</p>
                      <p className="text-xl sm:text-2xl font-bold text-gray-900">2</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
                  <div className="flex items-center">
                    <div className="p-2 sm:p-3 bg-red-100 rounded-lg">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3 sm:ml-4">
                      <p className="text-xs sm:text-sm font-medium text-gray-600">Not Eligible</p>
                      <p className="text-xl sm:text-2xl font-bold text-gray-900">0</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Status */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Application Status Details</h3>
                <div className="space-y-4 sm:space-y-6">
                  {/* Approved Trial */}
                  <div className="border border-green-200 bg-green-50 rounded-lg p-4 sm:p-6">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center space-x-2 sm:space-x-3 mb-2">
                          <h4 className="text-base sm:text-lg font-semibold text-gray-900">Phase III Alzheimer's Treatment Study</h4>
                          <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Approved</span>
                        </div>
                        <p className="text-sm sm:text-base text-gray-600 mb-4">Congratulations! You have been approved for this clinical trial.</p>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-xs sm:text-sm text-gray-700">Application reviewed and approved</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-xs sm:text-sm text-gray-700">Medical records verified</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-xs sm:text-sm text-gray-700">Eligibility criteria met</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-left lg:text-right mt-4 lg:mt-0 lg:ml-6">
                        <p className="text-xs sm:text-sm text-gray-500 mb-2">Next Step:</p>
                        <button className="bg-green-600 hover:bg-green-700 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors">
                          Schedule Visit
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Under Review Trials */}
                  <div className="border border-yellow-200 bg-yellow-50 rounded-lg p-4 sm:p-6">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center space-x-2 sm:space-x-3 mb-2">
                          <h4 className="text-base sm:text-lg font-semibold text-gray-900">Cardiovascular Health Study</h4>
                          <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Under Review</span>
                        </div>
                        <p className="text-sm sm:text-base text-gray-600 mb-4">Your application is currently being reviewed by our medical team.</p>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-xs sm:text-sm text-gray-700">Application submitted</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <svg className="w-4 h-4 text-yellow-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                            <span className="text-xs sm:text-sm text-gray-700">Medical records under review</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex-shrink-0"></div>
                            <span className="text-xs sm:text-sm text-gray-500">Eligibility assessment pending</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-left lg:text-right mt-4 lg:mt-0 lg:ml-6">
                        <p className="text-xs sm:text-sm text-gray-500 mb-2">Expected Response:</p>
                        <p className="text-xs sm:text-sm font-medium text-gray-900">Within 5-7 days</p>
                      </div>
                    </div>
                  </div>

                  {/* Another Under Review Trial */}
                  <div className="border border-blue-200 bg-blue-50 rounded-lg p-4 sm:p-6">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center space-x-2 sm:space-x-3 mb-2">
                          <h4 className="text-base sm:text-lg font-semibold text-gray-900">Diabetes Management Innovation Study</h4>
                          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Initial Review</span>
                        </div>
                        <p className="text-sm sm:text-base text-gray-600 mb-4">Your application has been received and is in the initial review stage.</p>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-xs sm:text-sm text-gray-700">Application received</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex-shrink-0"></div>
                            <span className="text-xs sm:text-sm text-gray-500">Medical records review pending</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex-shrink-0"></div>
                            <span className="text-xs sm:text-sm text-gray-500">Eligibility assessment pending</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-left lg:text-right mt-4 lg:mt-0 lg:ml-6">
                        <p className="text-xs sm:text-sm text-gray-500 mb-2">Expected Response:</p>
                        <p className="text-xs sm:text-sm font-medium text-gray-900">Within 10-14 days</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}