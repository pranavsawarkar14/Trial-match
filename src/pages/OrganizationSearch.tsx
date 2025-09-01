import { useState } from "react";
import OrganizationSidebar from "@/components/OrganizationSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Users, MapPin, Calendar, Phone, Mail, FileText } from "lucide-react";

const OrganizationSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    ageRange: "",
    gender: "",
    condition: "",
    location: "",
    availability: ""
  });

  const potentialParticipants = [
    {
      id: "P001",
      name: "Sarah Johnson",
      age: 45,
      gender: "Female",
      location: "New York, NY",
      conditions: ["Diabetes Type 2", "Hypertension"],
      lastActive: "2024-01-15",
      matchScore: 95,
      phone: "+1 (555) 123-4567",
      email: "sarah.j@email.com",
      eligibleTrials: 3
    },
    {
      id: "P002", 
      name: "Michael Chen",
      age: 52,
      gender: "Male",
      location: "Los Angeles, CA",
      conditions: ["Cardiovascular Disease"],
      lastActive: "2024-01-14",
      matchScore: 88,
      phone: "+1 (555) 987-6543",
      email: "m.chen@email.com",
      eligibleTrials: 2
    },
    {
      id: "P003",
      name: "Emily Rodriguez",
      age: 38,
      gender: "Female", 
      location: "Chicago, IL",
      conditions: ["Alzheimer's (Family History)", "Depression"],
      lastActive: "2024-01-13",
      matchScore: 92,
      phone: "+1 (555) 456-7890",
      email: "emily.r@email.com",
      eligibleTrials: 4
    },
    {
      id: "P004",
      name: "David Wilson",
      age: 61,
      gender: "Male",
      location: "Houston, TX", 
      conditions: ["Oncology - Lung Cancer"],
      lastActive: "2024-01-12",
      matchScore: 97,
      phone: "+1 (555) 321-0987",
      email: "d.wilson@email.com",
      eligibleTrials: 1
    }
  ];

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-100";
    if (score >= 80) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  return (
    <div className="flex min-h-screen bg-background">
      <OrganizationSidebar />
      
      <div className="flex-1 lg:ml-0">
        <div className="p-4 lg:p-8 pt-16 lg:pt-8">
          <div className="mb-6 lg:mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              Patient Search & Recruitment
            </h1>
            <p className="text-muted-foreground">
              Find and connect with potential participants for your clinical trials
            </p>
          </div>

          {/* Search and Filters */}
          <Card className="shadow-card mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="w-5 h-5" />
                Search Criteria
              </CardTitle>
              <CardDescription>
                Use filters to find patients matching your trial requirements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search by condition, location, or demographics..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Age Range</label>
                    <select 
                      className="w-full p-2 border rounded-lg"
                      value={selectedFilters.ageRange}
                      onChange={(e) => setSelectedFilters({...selectedFilters, ageRange: e.target.value})}
                    >
                      <option value="">Any Age</option>
                      <option value="18-30">18-30</option>
                      <option value="31-45">31-45</option>
                      <option value="46-60">46-60</option>
                      <option value="60+">60+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Gender</label>
                    <select 
                      className="w-full p-2 border rounded-lg"
                      value={selectedFilters.gender}
                      onChange={(e) => setSelectedFilters({...selectedFilters, gender: e.target.value})}
                    >
                      <option value="">Any Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Condition</label>
                    <select 
                      className="w-full p-2 border rounded-lg"
                      value={selectedFilters.condition}
                      onChange={(e) => setSelectedFilters({...selectedFilters, condition: e.target.value})}
                    >
                      <option value="">Any Condition</option>
                      <option value="diabetes">Diabetes</option>
                      <option value="cardiovascular">Cardiovascular</option>
                      <option value="oncology">Oncology</option>
                      <option value="alzheimers">Alzheimer's</option>
                      <option value="depression">Mental Health</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Location</label>
                    <select 
                      className="w-full p-2 border rounded-lg"
                      value={selectedFilters.location}
                      onChange={(e) => setSelectedFilters({...selectedFilters, location: e.target.value})}
                    >
                      <option value="">Any Location</option>
                      <option value="ny">New York</option>
                      <option value="ca">California</option>
                      <option value="il">Illinois</option>
                      <option value="tx">Texas</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Availability</label>
                    <select 
                      className="w-full p-2 border rounded-lg"
                      value={selectedFilters.availability}
                      onChange={(e) => setSelectedFilters({...selectedFilters, availability: e.target.value})}
                    >
                      <option value="">Any Time</option>
                      <option value="immediate">Immediate</option>
                      <option value="within-month">Within 1 Month</option>
                      <option value="within-quarter">Within 3 Months</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button className="bg-primary hover:bg-primary-hover">
                    <Search className="w-4 h-4 mr-2" />
                    Search Patients
                  </Button>
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    Advanced Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Search Results */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Potential Participants ({potentialParticipants.length})
                </div>
                <Button variant="outline" size="sm">
                  Export Results
                </Button>
              </CardTitle>
              <CardDescription>
                Patients matching your search criteria, sorted by compatibility score
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {potentialParticipants.map((participant) => (
                  <div key={participant.id} className="border rounded-lg p-6 hover:bg-muted/50 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{participant.name}</h3>
                          <span className="text-sm text-muted-foreground">ID: {participant.id}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMatchScoreColor(participant.matchScore)}`}>
                            {participant.matchScore}% Match
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-muted-foreground" />
                            <span>{participant.age} years, {participant.gender}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span>{participant.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <span>Last active: {new Date(participant.lastActive).toLocaleDateString()}</span>
                          </div>
                        </div>

                        <div className="mt-3">
                          <p className="text-sm text-muted-foreground mb-1">Medical Conditions:</p>
                          <div className="flex flex-wrap gap-2">
                            {participant.conditions.map((condition, index) => (
                              <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                                {condition}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            <span>{participant.phone}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Mail className="w-4 h-4" />
                            <span>{participant.email}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FileText className="w-4 h-4" />
                            <span>Eligible for {participant.eligibleTrials} trials</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 ml-4">
                        <Button size="sm" className="bg-primary hover:bg-primary-hover">
                          Contact Patient
                        </Button>
                        <Button variant="outline" size="sm">
                          View Profile
                        </Button>
                        <Button variant="outline" size="sm">
                          Add to Trial
                        </Button>
                      </div>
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

export default OrganizationSearch;