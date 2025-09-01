import { Button } from "@/components/ui/button";
import OrganizationSidebar from "@/components/OrganizationSidebar";
import StatsCard from "@/components/StatsCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Users, FlaskConical, TrendingUp, Calendar, Eye } from "lucide-react";
import { Link } from "wouter";

const OrganizationDashboard = () => {
  const recentTrials = [
    {
      id: "CT-2024-001",
      title: "Phase III Alzheimer's Treatment Study",
      status: "Recruiting",
      enrolled: 45,
      target: 100,
      startDate: "2024-01-15",
      phase: "Phase III"
    },
    {
      id: "CT-2024-002",
      title: "Diabetes Management Clinical Trial",
      status: "Active",
      enrolled: 78,
      target: 80,
      startDate: "2023-11-20",
      phase: "Phase II"
    },
    {
      id: "CT-2024-003",
      title: "Cardiovascular Prevention Study",
      status: "Screening",
      enrolled: 12,
      target: 150,
      startDate: "2024-02-01",
      phase: "Phase III"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Recruiting": return "bg-green-100 text-green-800";
      case "Active": return "bg-blue-100 text-blue-800";
      case "Screening": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <OrganizationSidebar />

      <div className="flex-1 lg:ml-0">
        <div className="p-4 lg:p-8 pt-16 lg:pt-8">
          <div className="mb-6 lg:mb-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                  Organization Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Manage your clinical trials and monitor recruitment progress
                </p>
              </div>
              <Link href="/create-trial">
                <Button className="bg-primary hover:bg-primary-hover text-primary-foreground w-full sm:w-auto">
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Trial
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
            <StatsCard
              title="Active Trials"
              value="12"
              icon={<FlaskConical className="w-5 h-5 text-primary" />}
              trend="+2 this month"
            />
            <StatsCard
              title="Total Participants"
              value="1,247"
              icon={<Users className="w-5 h-5 text-primary" />}
              trend="+156 this month"
            />
            <StatsCard
              title="Recruitment Rate"
              value="87%"
              icon={<TrendingUp className="w-5 h-5 text-primary" />}
              trend="+5% from last month"
            />
            <StatsCard
              title="Trials This Year"
              value="28"
              icon={<Calendar className="w-5 h-5 text-primary" />}
              trend="+8 from last year"
            />
          </div>

          {/* Recent Trials */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Recent Clinical Trials</CardTitle>
              <CardDescription>
                Overview of your latest clinical trial activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTrials.map((trial) => (
                  <div key={trial.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-foreground">{trial.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trial.status)}`}>
                          {trial.status}
                        </span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                          {trial.phase}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        Trial ID: {trial.id} • Started: {new Date(trial.startDate).toLocaleDateString()}
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="text-sm">
                          <span className="text-muted-foreground">Enrollment: </span>
                          <span className="font-medium">{trial.enrolled}/{trial.target}</span>
                        </div>
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${(trial.enrolled / trial.target) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {Math.round((trial.enrolled / trial.target) * 100)}%
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrganizationDashboard;