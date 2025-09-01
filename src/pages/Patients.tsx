import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Search, Heart, Shield, Clock } from "lucide-react";

const Patients = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-16">     
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              For Patients
            </h1>
            <p className="text-xl text-muted-foreground">
              Find clinical trials that match your medical condition and help advance medical research
            </p>
          </div>

          {/* Benefits Section */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Matching</h3>
              <p className="text-muted-foreground">
                Our AI technology matches you with relevant clinical trials based on your medical profile
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Safe & Secure</h3>
              <p className="text-muted-foreground">
                Your medical information is protected with the highest security standards
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Care</h3>
              <p className="text-muted-foreground">
                Connect with leading medical researchers and receive cutting-edge treatment
              </p>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-card rounded-xl p-8 shadow-card mb-12">
            <h2 className="text-2xl font-bold text-center mb-8">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  1
                </div>
                <h4 className="font-semibold mb-2">Create Profile</h4>
                <p className="text-sm text-muted-foreground">
                  Fill out your medical information and preferences
                </p>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  2
                </div>
                <h4 className="font-semibold mb-2">Get Matched</h4>
                <p className="text-sm text-muted-foreground">
                  Our AI finds trials that match your criteria
                </p>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  3
                </div>
                <h4 className="font-semibold mb-2">Connect</h4>
                <p className="text-sm text-muted-foreground">
                  Connect directly with research teams
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button size="lg" className="px-8 py-3">
              Start Finding Trials
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Patients;