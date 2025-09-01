import { Card, CardContent } from "@/components/ui/card";
import { Shield, Brain, Users, Clock, Tag, Handshake, Mail, Phone } from "lucide-react";

export default function About() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">About ClinicalConnect</h2>
          <p className="text-xl text-muted-foreground">Revolutionizing clinical trial recruitment through technology</p>
        </div>

        {/* Mission Section */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              ClinicalConnect bridges the gap between medical research and patient care by creating a secure, efficient platform for clinical trial recruitment. We believe that every patient deserves access to cutting-edge treatments, and every researcher deserves access to diverse, willing participants.
            </p>
          </CardContent>
        </Card>

        {/* Key Features */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Shield className="text-primary h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">HIPAA Compliant Security</h4>
                <p className="text-muted-foreground">All patient data is encrypted and protected according to the highest healthcare standards.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Brain className="text-primary h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Smart Matching</h4>
                <p className="text-muted-foreground">AI-powered algorithms match patients with the most relevant clinical trials.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Users className="text-primary h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Diverse Participation</h4>
                <p className="text-muted-foreground">Promoting inclusive research by reaching underrepresented communities.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Clock className="text-primary h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Streamlined Process</h4>
                <p className="text-muted-foreground">Reduced recruitment timelines through automated screening and communication.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Tag className="text-primary h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Regulatory Compliance</h4>
                <p className="text-muted-foreground">Built to meet FDA, GCP, and international clinical research standards.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Handshake className="text-primary h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Trusted Partners</h4>
                <p className="text-muted-foreground">Working with leading hospitals, research centers, and pharmaceutical companies.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-muted rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-semibold text-foreground text-center mb-8">Platform Impact</h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-organizations-count">850+</div>
              <div className="text-muted-foreground">Healthcare Organizations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-patients-enrolled-count">15,000+</div>
              <div className="text-muted-foreground">Patients Enrolled</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-active-studies-count">2,500+</div>
              <div className="text-muted-foreground">Active Studies</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-faster-recruitment">45%</div>
              <div className="text-muted-foreground">Faster Recruitment</div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-foreground mb-4">Get in Touch</h3>
          <p className="text-muted-foreground mb-6">Have questions about our platform? We're here to help.</p>
          <div className="flex justify-center space-x-8">
            <div className="text-center">
              <Mail className="text-primary h-8 w-8 mx-auto mb-2" />
              <p className="text-foreground font-medium">Email</p>
              <p className="text-muted-foreground">support@clinicalconnect.com</p>
            </div>
            <div className="text-center">
              <Phone className="text-primary h-8 w-8 mx-auto mb-2" />
              <p className="text-foreground font-medium">Phone</p>
              <p className="text-muted-foreground">1-800-CLINICAL</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}