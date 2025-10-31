import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, ArrowLeft, Calendar, TrendingUp, Trash2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface Prediction {
  id: string;
  created_at: string;
  pregnancies: number;
  glucose: number;
  blood_pressure: number;
  skin_thickness: number;
  insulin: number;
  bmi: number;
  age: number;
  prediction: string;
  recommendation: string;
}

const History = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    fetchPredictions();
  }, [user, navigate]);

  const fetchPredictions = async () => {
    try {
      const { data, error } = await supabase
        .from('health_predictions')
        .select('*')
        .eq('user_id', user!.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPredictions(data || []);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: 'Failed to load history',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase
        .from('health_predictions')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setPredictions(predictions.filter(p => p.id !== id));
      toast({
        title: 'Success',
        description: 'Record deleted successfully'
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: 'Failed to delete record',
        variant: 'destructive'
      });
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold">Dr. Calicdan - History</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <Card className="shadow-elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Your Health Records
                  </CardTitle>
                  <CardDescription>
                    {predictions.length} total assessment{predictions.length !== 1 ? 's' : ''}
                  </CardDescription>
                </div>
                <Button onClick={() => navigate('/predict')} className="bg-gradient-to-r from-primary to-accent">
                  New Assessment
                </Button>
              </div>
            </CardHeader>
          </Card>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading your records...</p>
            </div>
          ) : predictions.length === 0 ? (
            <Card className="shadow-elevated">
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground mb-4">No health assessments yet</p>
                <Button onClick={() => navigate('/predict')} className="bg-gradient-to-r from-primary to-accent">
                  Get Your First Assessment
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {predictions.map((pred) => (
                <Card 
                  key={pred.id} 
                  className={`shadow-card hover:shadow-elevated transition-shadow ${
                    pred.prediction.includes('Risk') ? 'border-l-4 border-l-destructive' : 'border-l-4 border-l-primary'
                  }`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="flex items-center gap-2 text-xl">
                          {pred.prediction.includes('Risk') ? '⚠️' : '✅'}
                          {pred.prediction}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-2">
                          <Calendar className="w-4 h-4" />
                          {format(new Date(pred.created_at), 'MMM dd, yyyy • h:mm a')}
                        </CardDescription>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDelete(pred.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="bg-secondary/50 rounded-lg p-3">
                        <p className="text-xs text-muted-foreground">Glucose</p>
                        <p className="text-lg font-semibold">{pred.glucose} mg/dL</p>
                      </div>
                      <div className="bg-secondary/50 rounded-lg p-3">
                        <p className="text-xs text-muted-foreground">BMI</p>
                        <p className="text-lg font-semibold">{pred.bmi}</p>
                      </div>
                      <div className="bg-secondary/50 rounded-lg p-3">
                        <p className="text-xs text-muted-foreground">BP</p>
                        <p className="text-lg font-semibold">{pred.blood_pressure} mmHg</p>
                      </div>
                      <div className="bg-secondary/50 rounded-lg p-3">
                        <p className="text-xs text-muted-foreground">Age</p>
                        <p className="text-lg font-semibold">{pred.age} years</p>
                      </div>
                    </div>
                    <div className="bg-secondary/30 rounded-lg p-4">
                      <p className="text-sm whitespace-pre-line">{pred.recommendation}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default History;