interface PatientHeaderProps {
  title: string;
  subtitle: string;
}

export default function PatientHeader({ title, subtitle }: PatientHeaderProps) {
  return (
    <div className="bg-white shadow-sm border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
      <div className="flex items-center justify-between">
        <div className="min-w-0 flex-1 pl-12 lg:pl-0">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 truncate">{title}</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">{subtitle}</p>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4 ml-4">
          {/* User Profile */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs sm:text-sm font-semibold">JD</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-900">John Doe</p>
              <p className="text-xs text-gray-500">Patient ID: #12345</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}