import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Shield, Lock, Tag, Search, Users, Handshake } from "lucide-react";

export default function Landing() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  Connecting Patients with
                  <span className="text-primary"> Clinical Trials</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Bridge the gap between medical research and patient care. Find eligible participants for your studies or discover clinical trials that could change your life.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/register">
                  <Button size="lg" className="w-full sm:w-auto" data-testid="button-join-patient">
                    <Users className="mr-2 h-5 w-5" />
                    Join as Patient
                  </Button>
                </Link>
                <Link href="/register">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto" data-testid="button-join-organization">
                    <Search className="mr-2 h-5 w-5" />
                    Join as Organization
                  </Button>
                </Link>
              </div>

              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Lock className="h-4 w-4 text-green-600" />
                  <span>Secure & Private</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Tag className="h-4 w-4 text-green-600" />
                  <span>FDA Guidelines</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://zerocancer.org/sites/default/files/styles/920x594/public/2023-08/Clinical%20Trial.png.webp?itok=pWu6fIHC"
                alt="Healthcare professional using digital technology"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />

              {/* Stats Overlay */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-6 border border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="text-active-trials">0</div>
                  <div className="text-sm text-muted-foreground">Active Trials</div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-lg p-6 border border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="text-participants-matched">0</div>
                  <div className="text-sm text-muted-foreground">Participants Matched</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">How ClinicalConnect Works</h2>
            <p className="text-xl text-muted-foreground">Streamlined recruitment for better research outcomes</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* For Patients */}
            <div className="text-center space-y-4">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Search className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Discover Trials</h3>
              <p className="text-muted-foreground">
                Search and filter clinical trials based on your condition, location, and preferences. Get matched with relevant studies.
              </p>
            </div>

            {/* For Organizations */}
            <div className="text-center space-y-4">
              <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Find Participants</h3>
              <p className="text-muted-foreground">
                Post your studies and connect with pre-screened, eligible participants. Streamline recruitment with smart matching.
              </p>
            </div>

            {/* Secure Communication */}
            <div className="text-center space-y-4">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Handshake className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Connect Safely</h3>
              <p className="text-muted-foreground">
                Secure, HIPAA-compliant communication between patients and research teams throughout the recruitment process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary" data-testid="text-partner-orgs">0</div>
              <div className="text-muted-foreground">Partner Organizations</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary" data-testid="text-active-trials-stat">0</div>
              <div className="text-muted-foreground">Active Clinical Trials</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary" data-testid="text-patients-enrolled">0</div>
              <div className="text-muted-foreground">Patients Enrolled</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary" data-testid="text-satisfaction-rate">0%</div>
              <div className="text-muted-foreground">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}