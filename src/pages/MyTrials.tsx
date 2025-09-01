import PatientSidebar from "../components/PatientSidebar";
import PatientHeader from "../components/PatientHeader";

export default function MyTrials() {
  const myTrials = [
    {
      id: 1,
      title: "Phase III Alzheimer's Disease Treatment Study",
      status: "Active",
      phase: "Phase III",
      startDate: "Jan 15, 2024",
      nextAppointment: "Feb 28, 2024",
      location: "Stanford Medical Center",
      principalInvestigator: "Dr. Sarah Johnson",
      contact: "+1 (650) 723-4000",
      description: "Participating in a groundbreaking study for Alzheimer's treatment. Regular monitoring and medication adjustments ongoing.",
    },
    {
      id: 2,
      title: "Cardiovascular Prevention Study",
      status: "Screening",
      phase: "Phase II",
      startDate: "Pending",
      nextAppointment: "Mar 5, 2024",
      location: "Mayo Clinic",
      principalInvestigator: "Dr. Michael Chen",
      contact: "+1 (507) 284-2511",
      description: "Currently in screening phase for cardiovascular disease prevention trial. Completing eligibility assessments.",
    },
    {
      id: 3,
      title: "Diabetes Management Innovation Trial",
      status: "Completed",
      phase: "Phase III",
      startDate: "Sep 10, 2023",
      nextAppointment: "Follow-up scheduled",
      location: "UCLA Medical Center", 
      principalInvestigator: "Dr. James Wilson",
      contact: "+1 (310) 825-9111",
      description: "Successfully completed 6-month diabetes management study. Follow-up monitoring continues.",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Screening":
        return "bg-yellow-100 text-yellow-800";
      case "Completed":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-blue-100 text-blue-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="flex">
        <PatientSidebar currentPage="my-trials" />

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          <PatientHeader 
            title="My Clinical Trials" 
            subtitle="Track your participation in clinical trials and manage appointments" 
          />

          {/* Page Content */}
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
                <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-2">3</div>
                  <div className="text-xs sm:text-sm text-gray-600">Total Trials</div>
                </div>
                <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
                  <div className="text-xl sm:text-2xl font-bold text-green-600 mb-2">1</div>
                  <div className="text-xs sm:text-sm text-gray-600">Active</div>
                </div>
                <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
                  <div className="text-xl sm:text-2xl font-bold text-yellow-600 mb-2">1</div>
                  <div className="text-xs sm:text-sm text-gray-600">Screening</div>
                </div>
                <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
                  <div className="text-xl sm:text-2xl font-bold text-gray-600 mb-2">1</div>
                  <div className="text-xs sm:text-sm text-gray-600">Completed</div>
                </div>
              </div>

              {/* Trials List */}
              <div className="space-y-4 sm:space-y-6">
                {myTrials.map((trial) => (
                  <div key={trial.id} className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                          <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                            {trial.title}
                          </h3>
                          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getStatusColor(trial.status)}`}>
                            {trial.status}
                          </span>
                          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full border border-gray-300 text-gray-700">
                            {trial.phase}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base text-gray-600 mb-4">
                          {trial.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4">
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                        </svg>
                        <div className="min-w-0">
                          <div className="font-medium">Start Date</div>
                          <div className="text-gray-500 truncate">{trial.startDate}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <div className="min-w-0">
                          <div className="font-medium">Next Appointment</div>
                          <div className="text-gray-500 truncate">{trial.nextAppointment}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <div className="min-w-0">
                          <div className="font-medium">Location</div>
                          <div className="text-gray-500 truncate">{trial.location}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs sm:text-sm">
                        <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                        <div className="min-w-0">
                          <div className="font-medium">Principal Investigator</div>
                          <div className="text-gray-500 truncate">{trial.principalInvestigator}</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-4 border-t border-gray-200 space-y-3 sm:space-y-0">
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                        <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                        <span className="truncate">{trial.contact}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors">
                          View Details
                        </button>
                        {trial.status === "Active" && (
                          <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors">
                            Schedule Appointment
                          </button>
                        )}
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
  );
}