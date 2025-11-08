import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, Brain, History, LogOut, Stethoscope } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Dr. Calicdan
            </h1>
          </div>
          <Button variant="outline" onClick={handleSignOut} className="gap-2">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-4xl font-bold">Welcome to Your Dashboard</h2>
            <p className="text-muted-foreground text-lg">
              Monitor your health and get AI-powered insights
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card 
              className="cursor-pointer transition-all hover:shadow-elevated hover:scale-105 bg-gradient-to-br from-card to-secondary/20"
              onClick={() => navigate('/symptoms')}
            >
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                  <Stethoscope className="w-7 h-7 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">Symptom Analysis</CardTitle>
                <CardDescription className="text-base">
                  Describe symptoms for AI-powered illness detection
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-gradient-to-r from-primary to-accent">
                  Analyze Symptoms
                </Button>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer transition-all hover:shadow-elevated hover:scale-105 bg-gradient-to-br from-card to-secondary/20"
              onClick={() => navigate('/predict')}
            >
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                  <Brain className="w-7 h-7 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">Diabetes Assessment</CardTitle>
                <CardDescription className="text-base">
                  Get AI-powered health risk assessment for diabetes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-gradient-to-r from-primary to-accent">
                  Start Assessment
                </Button>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer transition-all hover:shadow-elevated hover:scale-105 bg-gradient-to-br from-card to-secondary/20"
              onClick={() => navigate('/history')}
            >
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                  <History className="w-7 h-7 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">View History</CardTitle>
                <CardDescription className="text-base">
                  Review your past health assessments and track progress
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  View Records
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;