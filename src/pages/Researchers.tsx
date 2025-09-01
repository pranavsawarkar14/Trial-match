import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Users, BarChart, Clock, Target } from "lucide-react";

const Researchers = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              For Researchers
            </h1>
            <p className="text-xl text-muted-foreground">
              Streamline patient recruitment and accelerate your clinical trials with AI-powered matching
            </p>
          </div>

          {/* Benefits Section */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="flex items-start gap-4 p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Faster Recruitment</h3>
                <p className="text-muted-foreground">
                  Reduce recruitment time by 60% with our AI-powered patient matching system
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Better Matches</h3>
                <p className="text-muted-foreground">
                  Find patients who meet complex eligibility criteria with 95% accuracy
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <BarChart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Real-time Analytics</h3>
                <p className="text-muted-foreground">
                  Track recruitment progress and optimize your trial strategy
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Save Time</h3>
                <p className="text-muted-foreground">
                  Automate screening processes and focus on what matters most
                </p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="bg-card rounded-xl p-8 shadow-card mb-12">
            <h2 className="text-2xl font-bold text-center mb-8">Platform Features</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-primary pl-6">
                <h4 className="font-semibold mb-2">Smart Protocol Parsing</h4>
                <p className="text-muted-foreground">
                  Upload your trial protocol and our AI automatically extracts eligibility criteria
                </p>
              </div>
              <div className="border-l-4 border-primary pl-6">
                <h4 className="font-semibold mb-2">Patient Database Access</h4>
                <p className="text-muted-foreground">
                  Search through thousands of pre-screened patients ready to participate
                </p>
              </div>
              <div className="border-l-4 border-primary pl-6">
                <h4 className="font-semibold mb-2">Compliance Management</h4>
                <p className="text-muted-foreground">
                  Built-in compliance tools to ensure your trials meet regulatory requirements
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button size="lg" className="px-8 py-3">
              Start Your Trial
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Researchers;