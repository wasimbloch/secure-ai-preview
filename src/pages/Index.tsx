import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Shield, Lock, Zap, CheckCircle2 } from "lucide-react";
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
      {/* Animated background glow effects */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-glow" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-glow" style={{ animationDelay: "1.5s" }} />
      
      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              CodeSecure
            </span>
          </div>
          <Button variant="outline" className="border-primary/50 hover:bg-primary/10 hover:border-primary">
            Contact Us
          </Button>
        </header>

        {/* Hero Section */}
        <main className="container mx-auto px-4 py-20">
          <div className="max-w-6xl mx-auto">
            {/* Coming Soon Badge */}
            <div className="flex justify-center mb-8 animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-primary/30 backdrop-blur-sm">
                <Zap className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm font-medium text-muted-foreground">Coming Soon</span>
              </div>
            </div>

            {/* Hero Content */}
            <div className="text-center mb-16 space-y-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                AI-Powered
                <br />
                <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                  Code Security
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                The next generation of code security. Intelligent threat detection, 
                automated vulnerability scanning, and real-time protection powered by advanced AI.
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative mb-16 animate-slide-up" style={{ animationDelay: "0.4s" }}>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-2xl" />
              <img 
                src={heroImage} 
                alt="AI-powered code security visualization" 
                className="relative rounded-2xl shadow-2xl border border-primary/20 w-full h-auto"
              />
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-16 animate-slide-up" style={{ animationDelay: "0.6s" }}>
              {[
                { icon: Shield, title: "AI Detection", desc: "Advanced machine learning algorithms identify threats before they strike" },
                { icon: Lock, title: "Real-time Protection", desc: "Continuous monitoring and instant alerts for your entire codebase" },
                { icon: CheckCircle2, title: "Zero Config", desc: "Seamless integration with your existing development workflow" }
              ].map((feature, idx) => (
                <div 
                  key={idx}
                  className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(51,207,233,0.2)]"
                >
                  <feature.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>

            {/* Email Signup */}
            <div className="max-w-md mx-auto animate-slide-up" style={{ animationDelay: "0.8s" }}>
              <div className="p-8 rounded-2xl bg-card border border-primary/30 backdrop-blur-sm shadow-card">
                <h2 className="text-2xl font-bold mb-2 text-center">Get Early Access</h2>
                <p className="text-muted-foreground text-center mb-6">
                  Be the first to know when we launch
                </p>
                <form onSubmit={handleNotify} className="space-y-4">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-background/50 border-border focus:border-primary"
                  />
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
                  >
                    Notify Me
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-8 text-center text-muted-foreground text-sm">
          <p>© 2025 CodeSecure. Building the future of code security.</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
