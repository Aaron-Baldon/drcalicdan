import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Activity, Brain, Shield, TrendingUp } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background">
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg">
              <Activity className="w-7 h-7 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              HealthAI Diagnosis
            </h1>
          </div>
          <Button onClick={() => navigate('/auth')} className="bg-gradient-to-r from-primary to-accent">
            Get Started
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto space-y-16">
          <section className="text-center space-y-6">
            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              AI-Powered Health
              <br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Diagnosis System
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced machine learning technology to assess your diabetes risk and provide personalized health recommendations
            </p>
            <div className="flex gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate('/auth')}
                className="bg-gradient-to-r from-primary to-accent text-lg px-8 shadow-elevated"
              >
                Start Free Assessment
              </Button>
            </div>
          </section>

          <section className="grid md:grid-cols-3 gap-6">
            <div className="bg-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-shadow">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-4">
                <Brain className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">AI Analysis</h3>
              <p className="text-muted-foreground">
                Advanced machine learning algorithms analyze your health metrics using proven medical research
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-shadow">
              <div className="w-14 h-14 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center mb-4">
                <Shield className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">Secure & Private</h3>
              <p className="text-muted-foreground">
                Your health data is encrypted and stored securely. Complete privacy and HIPAA compliance
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-shadow">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">Track Progress</h3>
              <p className="text-muted-foreground">
                Monitor your health journey with detailed history and personalized recommendations
              </p>
            </div>
          </section>

          <section className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-12 text-center space-y-6">
            <h3 className="text-3xl font-bold">How It Works</h3>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div className="space-y-2">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mb-3">
                  1
                </div>
                <h4 className="font-semibold text-lg">Create Account</h4>
                <p className="text-muted-foreground">Sign up in seconds with just your email</p>
              </div>
              <div className="space-y-2">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mb-3">
                  2
                </div>
                <h4 className="font-semibold text-lg">Enter Health Data</h4>
                <p className="text-muted-foreground">Provide basic health metrics like glucose and BMI</p>
              </div>
              <div className="space-y-2">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mb-3">
                  3
                </div>
                <h4 className="font-semibold text-lg">Get Results</h4>
                <p className="text-muted-foreground">Receive AI-powered insights and recommendations</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="container mx-auto px-4 py-8 mt-16 border-t">
        <p className="text-center text-muted-foreground">
          © 2025 HealthAI Diagnosis. For educational purposes. Consult healthcare professionals for medical advice.
        </p>
      </footer>
    </div>
  );
};

export default Index;
