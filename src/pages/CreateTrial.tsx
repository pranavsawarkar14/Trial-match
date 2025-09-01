import { useState } from "react";
import OrganizationSidebar from "@/components/OrganizationSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, ArrowLeft, Plus, X } from "lucide-react";
import { Link } from "wouter";

const CreateTrial = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    phase: "",
    condition: "",
    targetEnrollment: "",
    startDate: "",
    endDate: "",
    location: "",
    principalInvestigator: "",
    contactEmail: "",
    contactPhone: "",
    eligibilityCriteria: [""],
    exclusionCriteria: [""],
    studyType: "",
    interventionType: "",
    primaryOutcome: "",
    secondaryOutcomes: [""],
    estimatedDuration: "",
    ageRange: { min: "", max: "" },
    gender: "",
    healthyVolunteers: false,
    studyDesign: "",
    allocation: "",
    masking: "",
    purpose: ""
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayChange = (field: string, index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field as keyof typeof prev].map((item: string, i: number) => 
        i === index ? value : item
      )
    }));
  };

  const addArrayItem = (field: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field as keyof typeof prev], ""]
    }));
  };

  const removeArrayItem = (field: string, index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field as keyof typeof prev].filter((_: any, i: number) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    alert("Trial created successfully!");
    console.log("Trial data:", formData);
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <OrganizationSidebar />
      
      <div className="flex-1 lg:ml-0">
        <div className="p-4 lg:p-8 pt-16 lg:pt-8">
          <div className="mb-6 lg:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <Link href="/org-trials" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-2">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Trials
                </Link>
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                  Create New Clinical Trial
                </h1>
                <p className="text-muted-foreground">
                  Set up a new clinical trial with detailed information and requirements
                </p>
              </div>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="mb-6 lg:mb-8">
            <div className="flex items-center justify-between max-w-md mx-auto lg:mx-0">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step <= currentStep 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {step}
                  </div>
                  {step < totalSteps && (
                    <div className={`w-12 lg:w-16 h-1 mx-2 ${
                      step < currentStep ? "bg-primary" : "bg-muted"
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between max-w-md mx-auto lg:mx-0 mt-2">
              <span className="text-xs text-muted-foreground">Basic Info</span>
              <span className="text-xs text-muted-foreground">Study Design</span>
              <span className="text-xs text-muted-foreground">Eligibility</span>
              <span className="text-xs text-muted-foreground">Review</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Basic Trial Information</CardTitle>
                  <CardDescription>
                    Provide the fundamental details about your clinical trial
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Trial Title *</label>
                    <Input
                      value={formData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      placeholder="Enter the full title of your clinical trial"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Description *</label>
                    <textarea
                      className="w-full p-3 border rounded-lg resize-none"
                      rows={4}
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      placeholder="Provide a detailed description of the trial objectives and methodology"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Phase *</label>
                      <select
                        className="w-full p-2 border rounded-lg"
                        value={formData.phase}
                        onChange={(e) => handleInputChange("phase", e.target.value)}
                        required
                      >
                        <option value="">Select Phase</option>
                        <option value="Phase I">Phase I</option>
                        <option value="Phase II">Phase II</option>
                        <option value="Phase III">Phase III</option>
                        <option value="Phase IV">Phase IV</option>
                        <option value="Not Applicable">Not Applicable</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Medical Condition *</label>
                      <Input
                        value={formData.condition}
                        onChange={(e) => handleInputChange("condition", e.target.value)}
                        placeholder="e.g., Alzheimer's Disease, Type 2 Diabetes"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Target Enrollment *</label>
                      <Input
                        type="number"
                        value={formData.targetEnrollment}
                        onChange={(e) => handleInputChange("targetEnrollment", e.target.value)}
                        placeholder="Number of participants"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Estimated Duration</label>
                      <Input
                        value={formData.estimatedDuration}
                        onChange={(e) => handleInputChange("estimatedDuration", e.target.value)}
                        placeholder="e.g., 12 months, 2 years"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Start Date *</label>
                      <Input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => handleInputChange("startDate", e.target.value)}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Expected End Date</label>
                      <Input
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => handleInputChange("endDate", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Location *</label>
                      <Input
                        value={formData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        placeholder="City, State/Country"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Principal Investigator *</label>
                      <Input
                        value={formData.principalInvestigator}
                        onChange={(e) => handleInputChange("principalInvestigator", e.target.value)}
                        placeholder="Dr. Name"
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Study Design */}
            {currentStep === 2 && (
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Study Design & Methodology</CardTitle>
                  <CardDescription>
                    Define the study design and intervention details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Study Type *</label>
                      <select
                        className="w-full p-2 border rounded-lg"
                        value={formData.studyType}
                        onChange={(e) => handleInputChange("studyType", e.target.value)}
                        required
                      >
                        <option value="">Select Study Type</option>
                        <option value="Interventional">Interventional</option>
                        <option value="Observational">Observational</option>
                        <option value="Expanded Access">Expanded Access</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Intervention Type</label>
                      <select
                        className="w-full p-2 border rounded-lg"
                        value={formData.interventionType}
                        onChange={(e) => handleInputChange("interventionType", e.target.value)}
                      >
                        <option value="">Select Intervention</option>
                        <option value="Drug">Drug</option>
                        <option value="Device">Device</option>
                        <option value="Biological">Biological</option>
                        <option value="Behavioral">Behavioral</option>
                        <option value="Procedure">Procedure</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Study Design</label>
                      <select
                        className="w-full p-2 border rounded-lg"
                        value={formData.studyDesign}
                        onChange={(e) => handleInputChange("studyDesign", e.target.value)}
                      >
                        <option value="">Select Design</option>
                        <option value="Parallel Assignment">Parallel Assignment</option>
                        <option value="Crossover Assignment">Crossover Assignment</option>
                        <option value="Single Group Assignment">Single Group Assignment</option>
                        <option value="Sequential Assignment">Sequential Assignment</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Allocation</label>
                      <select
                        className="w-full p-2 border rounded-lg"
                        value={formData.allocation}
                        onChange={(e) => handleInputChange("allocation", e.target.value)}
                      >
                        <option value="">Select Allocation</option>
                        <option value="Randomized">Randomized</option>
                        <option value="Non-Randomized">Non-Randomized</option>
                        <option value="Not Applicable">Not Applicable</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Masking</label>
                      <select
                        className="w-full p-2 border rounded-lg"
                        value={formData.masking}
                        onChange={(e) => handleInputChange("masking", e.target.value)}
                      >
                        <option value="">Select Masking</option>
                        <option value="None (Open Label)">None (Open Label)</option>
                        <option value="Single (Participant)">Single (Participant)</option>
                        <option value="Double (Participant, Investigator)">Double (Participant, Investigator)</option>
                        <option value="Triple (Participant, Investigator, Outcomes Assessor)">Triple</option>
                        <option value="Quadruple (Participant, Care Provider, Investigator, Outcomes Assessor)">Quadruple</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Primary Purpose</label>
                      <select
                        className="w-full p-2 border rounded-lg"
                        value={formData.purpose}
                        onChange={(e) => handleInputChange("purpose", e.target.value)}
                      >
                        <option value="">Select Purpose</option>
                        <option value="Treatment">Treatment</option>
                        <option value="Prevention">Prevention</option>
                        <option value="Diagnostic">Diagnostic</option>
                        <option value="Supportive Care">Supportive Care</option>
                        <option value="Screening">Screening</option>
                        <option value="Health Services Research">Health Services Research</option>
                        <option value="Basic Science">Basic Science</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Primary Outcome Measure *</label>
                    <textarea
                      className="w-full p-3 border rounded-lg resize-none"
                      rows={3}
                      value={formData.primaryOutcome}
                      onChange={(e) => handleInputChange("primaryOutcome", e.target.value)}
                      placeholder="Describe the primary endpoint and how it will be measured"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Secondary Outcome Measures</label>
                    {formData.secondaryOutcomes.map((outcome, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <Input
                          value={outcome}
                          onChange={(e) => handleArrayChange("secondaryOutcomes", index, e.target.value)}
                          placeholder="Describe secondary outcome measure"
                        />
                        {formData.secondaryOutcomes.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeArrayItem("secondaryOutcomes", index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => addArrayItem("secondaryOutcomes")}
                      className="mt-2"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Secondary Outcome
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Eligibility Criteria */}
            {currentStep === 3 && (
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Eligibility Criteria</CardTitle>
                  <CardDescription>
                    Define who can participate in this trial
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Minimum Age</label>
                      <Input
                        type="number"
                        value={formData.ageRange.min}
                        onChange={(e) => handleInputChange("ageRange", { ...formData.ageRange, min: e.target.value })}
                        placeholder="18"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Maximum Age</label>
                      <Input
                        type="number"
                        value={formData.ageRange.max}
                        onChange={(e) => handleInputChange("ageRange", { ...formData.ageRange, max: e.target.value })}
                        placeholder="65"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Gender</label>
                      <select
                        className="w-full p-2 border rounded-lg"
                        value={formData.gender}
                        onChange={(e) => handleInputChange("gender", e.target.value)}
                      >
                        <option value="">All</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.healthyVolunteers}
                        onChange={(e) => handleInputChange("healthyVolunteers", e.target.checked)}
                        className="rounded"
                      />
                      <span className="text-sm font-medium">Accepts Healthy Volunteers</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Inclusion Criteria *</label>
                    {formData.eligibilityCriteria.map((criteria, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <Input
                          value={criteria}
                          onChange={(e) => handleArrayChange("eligibilityCriteria", index, e.target.value)}
                          placeholder="Enter inclusion criterion"
                          required={index === 0}
                        />
                        {formData.eligibilityCriteria.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeArrayItem("eligibilityCriteria", index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => addArrayItem("eligibilityCriteria")}
                      className="mt-2"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Inclusion Criterion
                    </Button>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Exclusion Criteria</label>
                    {formData.exclusionCriteria.map((criteria, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <Input
                          value={criteria}
                          onChange={(e) => handleArrayChange("exclusionCriteria", index, e.target.value)}
                          placeholder="Enter exclusion criterion"
                        />
                        {formData.exclusionCriteria.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeArrayItem("exclusionCriteria", index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => addArrayItem("exclusionCriteria")}
                      className="mt-2"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Exclusion Criterion
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Contact Email *</label>
                      <Input
                        type="email"
                        value={formData.contactEmail}
                        onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                        placeholder="contact@organization.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Contact Phone</label>
                      <Input
                        type="tel"
                        value={formData.contactPhone}
                        onChange={(e) => handleInputChange("contactPhone", e.target.value)}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 4: Review */}
            {currentStep === 4 && (
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Review & Submit</CardTitle>
                  <CardDescription>
                    Review all trial information before submitting
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-2">Basic Information</h3>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Title:</span> {formData.title}</p>
                        <p><span className="font-medium">Phase:</span> {formData.phase}</p>
                        <p><span className="font-medium">Condition:</span> {formData.condition}</p>
                        <p><span className="font-medium">Target Enrollment:</span> {formData.targetEnrollment}</p>
                        <p><span className="font-medium">Location:</span> {formData.location}</p>
                        <p><span className="font-medium">Principal Investigator:</span> {formData.principalInvestigator}</p>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Study Design</h3>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Study Type:</span> {formData.studyType}</p>
                        <p><span className="font-medium">Intervention:</span> {formData.interventionType}</p>
                        <p><span className="font-medium">Design:</span> {formData.studyDesign}</p>
                        <p><span className="font-medium">Allocation:</span> {formData.allocation}</p>
                        <p><span className="font-medium">Masking:</span> {formData.masking}</p>
                        <p><span className="font-medium">Purpose:</span> {formData.purpose}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Description</h3>
                    <p className="text-sm text-muted-foreground">{formData.description}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Primary Outcome</h3>
                    <p className="text-sm text-muted-foreground">{formData.primaryOutcome}</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-2">Eligibility</h3>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Age Range:</span> {formData.ageRange.min || "No min"} - {formData.ageRange.max || "No max"}</p>
                        <p><span className="font-medium">Gender:</span> {formData.gender || "All"}</p>
                        <p><span className="font-medium">Healthy Volunteers:</span> {formData.healthyVolunteers ? "Yes" : "No"}</p>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Contact Information</h3>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Email:</span> {formData.contactEmail}</p>
                        <p><span className="font-medium">Phone:</span> {formData.contactPhone}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row justify-between gap-4 mt-8">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="order-2 sm:order-1"
              >
                Previous
              </Button>

              <div className="flex gap-4 order-1 sm:order-2">
                {currentStep < totalSteps ? (
                  <Button type="button" onClick={nextStep} className="flex-1 sm:flex-none">
                    Next Step
                  </Button>
                ) : (
                  <Button type="submit" className="flex-1 sm:flex-none bg-primary hover:bg-primary-hover">
                    <Save className="w-4 h-4 mr-2" />
                    Create Trial
                  </Button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateTrial;