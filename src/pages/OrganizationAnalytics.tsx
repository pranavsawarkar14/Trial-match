import OrganizationSidebar from "@/components/OrganizationSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from "recharts";
import { TrendingUp, Users, FlaskConical, Calendar, Target, Clock } from "lucide-react";

const OrganizationAnalytics = () => {
  const monthlyTrialData = [
    { month: "Jan", newTrials: 3, completedTrials: 1, participants: 145 },
    { month: "Feb", newTrials: 2, completedTrials: 2, participants: 178 },
    { month: "Mar", newTrials: 4, completedTrials: 1, participants: 203 },
    { month: "Apr", newTrials: 3, completedTrials: 3, participants: 189 },
    { month: "May", newTrials: 5, completedTrials: 2, participants: 234 },
    { month: "Jun", newTrials: 4, completedTrials: 1, participants: 267 },
  ];

  const trialPhases = [
    { name: "Phase I", value: 15, color: "#3b82f6" },
    { name: "Phase II", value: 25, color: "#10b981" },
    { name: "Phase III", value: 35, color: "#f59e0b" },
    { name: "Phase IV", value: 25, color: "#ef4444" },
  ];

  const recruitmentData = [
    { week: "Week 1", target: 50, actual: 45, efficiency: 90 },
    { week: "Week 2", target: 50, actual: 52, efficiency: 104 },
    { week: "Week 3", target: 50, actual: 48, efficiency: 96 },
    { week: "Week 4", target: 50, actual: 61, efficiency: 122 },
    { week: "Week 5", target: 50, actual: 55, efficiency: 110 },
    { week: "Week 6", target: 50, actual: 67, efficiency: 134 },
  ];

  const trialStatusData = [
    { status: "Recruiting", count: 8, color: "#10b981" },
    { status: "Active", count: 12, color: "#3b82f6" },
    { status: "Completed", count: 15, color: "#6b7280" },
    { status: "Suspended", count: 2, color: "#ef4444" },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <OrganizationSidebar />
      
      <div className="flex-1 lg:ml-0">
        <div className="p-4 lg:p-8 pt-16 lg:pt-8">
          <div className="mb-6 lg:mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              Organization Analytics
            </h1>
            <p className="text-muted-foreground">
              Comprehensive insights into your clinical trial performance and recruitment metrics
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 lg:gap-6 mb-6 lg:mb-8">
            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Trials
                </CardTitle>
                <FlaskConical className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-success-green flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  +2 from last month
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Participants
                </CardTitle>
                <Users className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,247</div>
                <p className="text-xs text-success-green flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  +156 this month
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Recruitment Rate
                </CardTitle>
                <Target className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">87%</div>
                <p className="text-xs text-success-green flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  +5% improvement
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Avg. Trial Duration
                </CardTitle>
                <Clock className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">18mo</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Average completion time
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Success Rate
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">94.2%</div>
                <p className="text-xs text-success-green flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  +2.1% from last year
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  This Year
                </CardTitle>
                <Calendar className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">28</div>
                <p className="text-xs text-success-green flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" />
                  +8 from last year
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Monthly Trial Activity</CardTitle>
                <CardDescription>
                  New trials started and completed over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyTrialData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="newTrials" fill="#3b82f6" name="New Trials" />
                    <Bar dataKey="completedTrials" fill="#10b981" name="Completed" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Trial Phase Distribution</CardTitle>
                <CardDescription>
                  Current breakdown of trials by phase
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={trialPhases}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {trialPhases.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Recruitment Efficiency</CardTitle>
                <CardDescription>
                  Target vs actual recruitment performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={recruitmentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="target" stackId="1" stroke="#94a3b8" fill="#e2e8f0" name="Target" />
                    <Area type="monotone" dataKey="actual" stackId="2" stroke="#3b82f6" fill="#3b82f6" name="Actual" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Trial Status Overview</CardTitle>
                <CardDescription>
                  Current status distribution of all trials
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={trialStatusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {trialStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Participant Growth Chart */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Participant Enrollment Trend</CardTitle>
              <CardDescription>
                Monthly participant enrollment across all trials
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyTrialData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="participants" stroke="#3b82f6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrganizationAnalytics;