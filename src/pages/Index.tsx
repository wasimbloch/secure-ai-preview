import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Shield, Lock, Zap, CheckCircle2, Sparkles, Award, Users } from "lucide-react";
import heroImage from "@/assets/hero-security.jpg";
import { toast } from "sonner";

const Index = () => {
  const [email, setEmail] = useState("");

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thanks! We'll notify you when we launch.");
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated background effects */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] animate-glow" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px] animate-glow" style={{ animationDelay: "1.5s" }} />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] animate-float" />
      
      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-6 py-8">
          <nav className="flex justify-between items-center backdrop-blur-sm bg-card/30 rounded-2xl px-8 py-4 border border-border/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary via-primary-glow to-secondary bg-clip-text text-transparent">
                CodeSecure
              </span>
            </div>
            <Button className="bg-gradient-to-r from-primary to-primary-glow hover:opacity-90 transition-opacity shadow-elegant">
              Contact Us
            </Button>
          </nav>
        </header>

        {/* Hero Section */}
        <main className="container mx-auto px-6 py-16 md:py-24">
          <div className="max-w-7xl mx-auto">
            {/* Coming Soon Badge */}
            <div className="flex justify-center mb-12 animate-slide-up">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 backdrop-blur-sm shadow-lg">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Coming Soon • Early Access Available
                </span>
              </div>
            </div>

            {/* Hero Content */}
            <div className="text-center mb-20 space-y-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[1.1]">
                <span className="block mb-2">AI-Powered</span>
                <span className="bg-gradient-to-r from-primary via-primary-glow to-secondary bg-clip-text text-transparent inline-block">
                  Code Security
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
                Next-generation protection for your codebase. Intelligent threat detection, 
                automated vulnerability scanning, and real-time security—powered by advanced AI.
              </p>
              
              {/* Trust Indicators */}
              <div className="flex items-center justify-center gap-8 pt-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>SOC 2 Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>Enterprise Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>24/7 Monitoring</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative mb-24 animate-slide-up group" style={{ animationDelay: "0.4s" }}>
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 via-secondary/30 to-primary/30 rounded-3xl blur-3xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
              <div className="relative rounded-3xl overflow-hidden border border-primary/30 shadow-xl">
                <img 
                  src={heroImage} 
                  alt="AI-powered code security dashboard showing real-time threat detection and analysis" 
                  className="relative w-full h-auto transform group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 mb-24 animate-slide-up" style={{ animationDelay: "0.6s" }}>
              {[
                { 
                  icon: Shield, 
                  title: "AI-Powered Detection", 
                  desc: "Advanced machine learning algorithms identify threats and vulnerabilities before they can cause harm",
                  gradient: "from-primary/10 to-primary/5"
                },
                { 
                  icon: Lock, 
                  title: "Real-time Protection", 
                  desc: "Continuous monitoring with instant alerts and automated responses across your entire codebase",
                  gradient: "from-secondary/10 to-secondary/5"
                },
                { 
                  icon: Zap, 
                  title: "Zero Configuration", 
                  desc: "Seamless integration with your workflow. Start securing your code in minutes, not hours",
                  gradient: "from-accent/10 to-accent/5"
                }
              ].map((feature, idx) => (
                <div 
                  key={idx}
                  className="group relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-elegant hover:-translate-y-1"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-primary/30">
                      <feature.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Section */}
            <div className="grid md:grid-cols-3 gap-6 mb-24 animate-slide-up" style={{ animationDelay: "0.7s" }}>
              {[
                { icon: Users, value: "10K+", label: "Developers Trust Us" },
                { icon: Shield, value: "1M+", label: "Threats Blocked" },
                { icon: Award, value: "99.9%", label: "Uptime SLA" }
              ].map((stat, idx) => (
                <div 
                  key={idx}
                  className="text-center p-8 rounded-2xl bg-gradient-to-br from-card/50 to-card border border-border/50 backdrop-blur-sm"
                >
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Email Signup CTA */}
            <div className="max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.8s" }}>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
                <div className="relative p-12 rounded-3xl bg-card border border-primary/40 backdrop-blur-sm shadow-xl">
                  <div className="text-center mb-8">
                    <h2 className="text-4xl font-bold mb-4">Get Early Access</h2>
                    <p className="text-lg text-muted-foreground">
                      Join the waitlist and be among the first to experience next-gen code security
                    </p>
                  </div>
                  <form onSubmit={handleNotify} className="flex flex-col md:flex-row gap-4">
                    <Input
                      type="email"
                      placeholder="Enter your work email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="flex-1 h-14 px-6 bg-background/50 border-border/50 focus:border-primary rounded-xl text-lg"
                    />
                    <Button 
                      type="submit" 
                      size="lg"
                      className="h-14 px-8 bg-gradient-to-r from-primary to-primary-glow hover:opacity-90 transition-opacity shadow-elegant font-semibold text-base md:text-lg whitespace-nowrap"
                    >
                      Join Waitlist
                    </Button>
                  </form>
                  <p className="text-center text-sm text-muted-foreground mt-6">
                    No credit card required • Early bird pricing available
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-12 mt-24 border-t border-border/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  CodeSecure
                </span>
              </div>
              <p className="text-muted-foreground text-sm">
                © 2025 CodeSecure. Securing the future of development.
              </p>
              <div className="flex gap-6 text-sm text-muted-foreground">
                <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                <a href="#" className="hover:text-primary transition-colors">Terms</a>
                <a href="#" className="hover:text-primary transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
