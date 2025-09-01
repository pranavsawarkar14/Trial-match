import { useState } from "react";
import OrganizationSidebar from "@/components/OrganizationSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Settings, Building, Users, Bell, Shield, FileText } from "lucide-react";

const OrganizationSettings = () => {
  const [activeTab, setActiveTab] = useState("organization");

  const settingsTabs = [
    { id: "organization", label: "Organization", icon: Building },
    { id: "users", label: "User Management", icon: Users },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "compliance", label: "Compliance", icon: FileText },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <OrganizationSidebar />
      
      <div className="flex-1 lg:ml-0">
        <div className="p-4 lg:p-8 pt-16 lg:pt-8">
          <div className="mb-6 lg:mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              Organization Settings
            </h1>
            <p className="text-muted-foreground">
              Manage your organization profile, users, and system preferences
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Settings Navigation */}
            <div className="w-full lg:w-64">
              <Card className="shadow-card">
                <CardContent className="p-4">
                  <nav className="space-y-2">
                    {settingsTabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                          activeTab === tab.id
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        <tab.icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{tab.label}</span>
                      </button>
                    ))}
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Settings Content */}
            <div className="flex-1">
              {activeTab === "organization" && (
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>Organization Information</CardTitle>
                    <CardDescription>
                      Update your organization's basic information and contact details
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Organization Name</label>
                        <Input defaultValue="Advanced Medical Research Institute" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Organization Type</label>
                        <select className="w-full p-2 border rounded-lg">
                          <option>Research Institute</option>
                          <option>Hospital</option>
                          <option>Pharmaceutical Company</option>
                          <option>Biotech Company</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Primary Contact</label>
                        <Input defaultValue="Dr. Sarah Mitchell" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Contact Email</label>
                        <Input defaultValue="contact@amri.org" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Organization Address</label>
                      <textarea 
                        className="w-full p-3 border rounded-lg resize-none"
                        rows={3}
                        defaultValue="123 Research Drive, Medical Center, NY 10001"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Phone Number</label>
                        <Input defaultValue="+1 (555) 123-4567" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">License Number</label>
                        <Input defaultValue="MED-2024-001234" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Research Areas</label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {["Oncology", "Cardiology", "Neurology", "Diabetes", "Mental Health", "Infectious Diseases"].map((area) => (
                          <label key={area} className="flex items-center space-x-2">
                            <input type="checkbox" className="rounded" defaultChecked={["Oncology", "Cardiology", "Neurology"].includes(area)} />
                            <span className="text-sm">{area}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <Button className="bg-primary hover:bg-primary-hover">
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>
              )}

              {activeTab === "users" && (
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>
                      Manage team members and their access permissions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-lg font-semibold">Team Members</h3>
                      <Button className="bg-primary hover:bg-primary-hover">
                        <Users className="w-4 h-4 mr-2" />
                        Invite User
                      </Button>
                    </div>

                    <div className="space-y-4">
                      {[
                        { name: "Dr. Sarah Mitchell", email: "s.mitchell@amri.org", role: "Administrator", status: "Active" },
                        { name: "Dr. James Wilson", email: "j.wilson@amri.org", role: "Principal Investigator", status: "Active" },
                        { name: "Lisa Chen", email: "l.chen@amri.org", role: "Research Coordinator", status: "Active" },
                        { name: "Michael Rodriguez", email: "m.rodriguez@amri.org", role: "Data Manager", status: "Pending" },
                      ].map((user, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h4 className="font-medium">{user.name}</h4>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm font-medium">{user.role}</span>
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              user.status === "Active" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                            }`}>
                              {user.status}
                            </span>
                            <Button variant="outline" size="sm">Edit</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {activeTab === "notifications" && (
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                    <CardDescription>
                      Configure how and when you receive notifications
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Email Notifications</h3>
                      <div className="space-y-3">
                        {[
                          "New participant applications",
                          "Trial milestone updates", 
                          "Regulatory compliance alerts",
                          "System maintenance notifications",
                          "Weekly progress reports"
                        ].map((item, index) => (
                          <label key={index} className="flex items-center space-x-3">
                            <input type="checkbox" className="rounded" defaultChecked={index < 3} />
                            <span className="text-sm">{item}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-4">SMS Notifications</h3>
                      <div className="space-y-3">
                        {[
                          "Urgent safety alerts",
                          "Critical system issues",
                          "Emergency contact requests"
                        ].map((item, index) => (
                          <label key={index} className="flex items-center space-x-3">
                            <input type="checkbox" className="rounded" defaultChecked />
                            <span className="text-sm">{item}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <Button className="bg-primary hover:bg-primary-hover">
                      Save Preferences
                    </Button>
                  </CardContent>
                </Card>
              )}

              {activeTab === "security" && (
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                    <CardDescription>
                      Manage security policies and access controls
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Password Policy</h3>
                      <div className="space-y-3">
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded" defaultChecked />
                          <span className="text-sm">Require strong passwords (8+ characters, mixed case, numbers, symbols)</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded" defaultChecked />
                          <span className="text-sm">Force password change every 90 days</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Enable two-factor authentication for all users</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-4">Access Controls</h3>
                      <div className="space-y-3">
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded" defaultChecked />
                          <span className="text-sm">Require IP whitelist for admin access</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded" defaultChecked />
                          <span className="text-sm">Log all user activities</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Auto-logout after 30 minutes of inactivity</span>
                        </label>
                      </div>
                    </div>

                    <Button className="bg-primary hover:bg-primary-hover">
                      Update Security Settings
                    </Button>
                  </CardContent>
                </Card>
              )}

              {activeTab === "compliance" && (
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle>Compliance & Regulatory</CardTitle>
                    <CardDescription>
                      Manage compliance requirements and regulatory documentation
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Regulatory Compliance</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <h4 className="font-medium">HIPAA Compliance</h4>
                            <p className="text-sm text-muted-foreground">Health Insurance Portability and Accountability Act</p>
                          </div>
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Compliant</span>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <h4 className="font-medium">FDA 21 CFR Part 11</h4>
                            <p className="text-sm text-muted-foreground">Electronic Records and Signatures</p>
                          </div>
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Compliant</span>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <h4 className="font-medium">ICH GCP Guidelines</h4>
                            <p className="text-sm text-muted-foreground">Good Clinical Practice</p>
                          </div>
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">Review Required</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-4">Documentation</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <span className="text-sm">Standard Operating Procedures (SOPs)</span>
                          <Button variant="outline" size="sm">View/Update</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <span className="text-sm">Institutional Review Board (IRB) Approval</span>
                          <Button variant="outline" size="sm">View/Update</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <span className="text-sm">Data Management Plan</span>
                          <Button variant="outline" size="sm">View/Update</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationSettings;