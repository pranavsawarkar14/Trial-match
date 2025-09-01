import { useState } from "react";
import OrganizationSidebar from "@/components/OrganizationSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Filter, Eye, Edit, Users, Calendar, MapPin, FileText } from "lucide-react";
import { Link } from "wouter";

const OrganizationTrials = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const trials = [
    {
      id: "CT-2024-001",
      title: "Phase III Alzheimer's Treatment Study with Aducanumab",
      description: "A randomized, double-blind, placebo-controlled study to evaluate the efficacy and safety of aducanumab in patients with early Alzheimer's disease.",
      status: "Recruiting",
      phase: "Phase III",
      startDate: "2024-01-15",
      endDate: "2025-12-15",
      enrolled: 45,
      target: 100,
      location: "New York, NY",
      principalInvestigator: "Dr. Sarah Mitchell",
      condition: "Alzheimer's Disease"
    },
    {
      id: "CT-2024-002",
      title: "Diabetes Management Clinical Trial",
      description: "Evaluating the effectiveness of a new continuous glucose monitoring system in Type 2 diabetes patients.",
      status: "Active",
      phase: "Phase II",
      startDate: "2023-11-20",
      endDate: "2024-11-20",
      enrolled: 78,
      target: 80,
      location: "Los Angeles, CA",
      principalInvestigator: "Dr. James Wilson",
      condition: "Type 2 Diabetes"
    },
    {
      id: "CT-2024-003",
      title: "Cardiovascular Prevention Study",
      description: "Long-term study on the effects of lifestyle interventions on cardiovascular health in high-risk patients.",
      status: "Screening",
      phase: "Phase III",
      startDate: "2024-02-01",
      endDate: "2026-02-01",
      enrolled: 12,
      target: 150,
      location: "Chicago, IL",
      principalInvestigator: "Dr. Emily Rodriguez",
      condition: "Cardiovascular Disease"
    },
    {
      id: "CT-2023-015",
      title: "Oncology Immunotherapy Trial",
      description: "Testing a novel immunotherapy approach for advanced lung cancer patients.",
      status: "Completed",
      phase: "Phase II",
      startDate: "2023-03-10",
      endDate: "2024-01-10",
      enrolled: 65,
      target: 65,
      location: "Houston, TX",
      principalInvestigator: "Dr. Michael Chen",
      condition: "Lung Cancer"
    },
    {
      id: "CT-2024-004",
      title: "Mental Health Digital Intervention Study",
      description: "Evaluating the effectiveness of a digital therapeutic platform for treating depression and anxiety.",
      status: "Suspended",
      phase: "Phase I",
      startDate: "2024-01-05",
      endDate: "2024-12-05",
      enrolled: 8,
      target: 50,
      location: "Boston, MA",
      principalInvestigator: "Dr. Lisa Park",
      condition: "Depression/Anxiety"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Recruiting": return "bg-green-100 text-green-800";
      case "Active": return "bg-blue-100 text-blue-800";
      case "Screening": return "bg-yellow-100 text-yellow-800";
      case "Completed": return "bg-gray-100 text-gray-800";
      case "Suspended": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case "Phase I": return "bg-purple-100 text-purple-800";
      case "Phase II": return "bg-indigo-100 text-indigo-800";
      case "Phase III": return "bg-orange-100 text-orange-800";
      case "Phase IV": return "bg-teal-100 text-teal-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredTrials = trials.filter(trial => {
    const matchesSearch = trial.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         trial.condition.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         trial.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || trial.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex min-h-screen bg-background">
      <OrganizationSidebar />
      
      <div className="flex-1 lg:ml-0">
        <div className="p-4 lg:p-8 pt-16 lg:pt-8">
          <div className="mb-6 lg:mb-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                  Clinical Trials Management
                </h1>
                <p className="text-muted-foreground">
                  Manage and monitor all your organization's clinical trials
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

          {/* Search and Filters */}
          <Card className="shadow-card mb-8">
            <CardContent className="p-6">
              <div className="flex gap-4 items-center">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search trials by title, condition, or ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select 
                  className="px-4 py-2 border rounded-lg"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="recruiting">Recruiting</option>
                  <option value="active">Active</option>
                  <option value="screening">Screening</option>
                  <option value="completed">Completed</option>
                  <option value="suspended">Suspended</option>
                </select>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Trials List */}
          <div className="space-y-6">
            {filteredTrials.map((trial) => (
              <Card key={trial.id} className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-foreground">{trial.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trial.status)}`}>
                          {trial.status}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPhaseColor(trial.phase)}`}>
                          {trial.phase}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Trial ID: {trial.id}
                      </p>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {trial.description}
                      </p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span>
                        <span className="font-medium">{trial.enrolled}/{trial.target}</span> participants
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{new Date(trial.startDate).toLocaleDateString()} - {new Date(trial.endDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{trial.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span>{trial.principalInvestigator}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-sm">
                        <span className="text-muted-foreground">Enrollment Progress: </span>
                        <span className="font-medium">{Math.round((trial.enrolled / trial.target) * 100)}%</span>
                      </div>
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${(trial.enrolled / trial.target) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Manage Participants
                      </Button>
                      <Button variant="outline" size="sm">
                        View Reports
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredTrials.length === 0 && (
            <Card className="shadow-card">
              <CardContent className="p-12 text-center">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No trials found</h3>
                <p className="text-muted-foreground">
                  No trials match your current search criteria. Try adjusting your filters or search terms.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrganizationTrials;