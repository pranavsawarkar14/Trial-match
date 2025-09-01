import { Button } from "@/components/ui/button";
import Sidebar from "@/components/Sidebar";
import StatsCard from "@/components/StatsCard";
import TrialCard from "@/components/TrialCard";

// Import doctor images
import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";
import doctor4 from "@/assets/doctor-4.jpg";

const Dashboard = () => {
  const trialData = [
    {
      title: "Phase III Study for Alzheimer's Treatment",
      description: "Phase III study tituls Aducanumab iv iaodemis",
      doctorImage: doctor1,
      doctorName: "Chris Moti",
      location: "View Detail",
    },
    {
      title: "Phase III Study for Alzheimer's Treatment",
      description: "Phase III 3 study tituls ioacantiraitelly iv Paramsnis",
      doctorImage: doctor2,
      doctorName: "Chris Moti",
      location: "View Detail",
    },
    {
      title: "Wueo od Aluthieg Thadeo Tridy",
      description: "Phase III studyttiou oDuiir ooun Wasifity Orrisamroxyo Reicconfuis iv icdoiumis",
      doctorImage: doctor3,
      doctorName: "Ytritan",
      location: "View Detail",
    },
    {
      title: "New Stual Goit This Boratidong",
      description: "Phase III Study Ghirif prmarisitifoto iv tonicaitmis",
      doctorImage: doctor4,
      doctorName: "View Detail",
      location: "",
    },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Dashboard Content */}
        <div className="p-4 lg:p-8 pt-16 lg:pt-8">
          {/* Hero Section */}
          <div className="mb-6 lg:mb-8">
            <h1 className="text-2xl lg:text-4xl font-bold text-foreground mb-4">
              TrialMatch AI:
              <br />
              Find Your Perfect Match
            </h1>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary-hover text-primary-foreground px-6 lg:px-8 py-3 rounded-lg font-semibold w-full sm:w-auto"
            >
              Begin Your Search
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
            <div>
              <StatsCard
                title="Active Trials"
                value="1,245"
              />
            </div>
            <div>
              <StatsCard
                title="Enrolled Patients"
                value="8,973"
              />
            </div>
            <div>
              <StatsCard
                title="New Studies This Month"
                value="215"
              />
            </div>
          </div>

          {/* Featured Clinical Trials */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Featured Clinical Trials
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {trialData.map((trial, index) => (
                <TrialCard
                  key={index}
                  title={trial.title}
                  description={trial.description}
                  doctorImage={trial.doctorImage}
                  doctorName={trial.doctorName}
                  location={trial.location}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;