import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Activity, ArrowLeft, Brain, Loader2 } from 'lucide-react';
import { predictDiabetesRisk, HealthInput } from '@/utils/mlModel';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';

const healthSchema = z.object({
  pregnancies: z.number().min(0).max(20),
  glucose: z.number().min(0).max(300),
  bloodPressure: z.number().min(0).max(200),
  skinThickness: z.number().min(0).max(100),
  insulin: z.number().min(0).max(900),
  bmi: z.number().min(10).max(70),
  age: z.number().min(18).max(120)
});

const Predict = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);

  const [formData, setFormData] = useState<HealthInput>({
    pregnancies: 0,
    glucose: 120,
    bloodPressure: 70,
    skinThickness: 20,
    insulin: 80,
    bmi: 25.0,
    age: 30
  });

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  const handleInputChange = (field: keyof HealthInput, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: parseFloat(value) || 0
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setPrediction(null);

    try {
      const validation = healthSchema.safeParse(formData);
      
      if (!validation.success) {
        toast({
          title: 'Validation Error',
          description: validation.error.errors[0].message,
          variant: 'destructive'
        });
        setLoading(false);
        return;
      }

      const result = await predictDiabetesRisk(formData);
      setPrediction(result);

      const { error } = await supabase
        .from('health_predictions')
        .insert({
          user_id: user!.id,
          pregnancies: formData.pregnancies,
          glucose: formData.glucose,
          blood_pressure: formData.bloodPressure,
          skin_thickness: formData.skinThickness,
          insulin: formData.insulin,
          bmi: formData.bmi,
          age: formData.age,
          prediction: result.prediction,
          recommendation: result.recommendation
        });

      if (error) throw error;

      toast({
        title: 'Prediction Complete',
        description: 'Your health assessment has been saved'
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to process prediction',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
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
            <h1 className="text-2xl font-bold">Dr. Calicdan - Health Diagnosis</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-6">
          <Card className="shadow-elevated">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Brain className="w-6 h-6 text-primary" />
                <CardTitle>Enter Health Parameters</CardTitle>
              </div>
              <CardDescription>
                Fill in your health metrics for AI analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Pregnancies</label>
                    <Input
                      type="number"
                      value={formData.pregnancies}
                      onChange={(e) => handleInputChange('pregnancies', e.target.value)}
                      min="0"
                      max="20"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Glucose (mg/dL)</label>
                    <Input
                      type="number"
                      value={formData.glucose}
                      onChange={(e) => handleInputChange('glucose', e.target.value)}
                      min="0"
                      max="300"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Blood Pressure (mmHg)</label>
                    <Input
                      type="number"
                      value={formData.bloodPressure}
                      onChange={(e) => handleInputChange('bloodPressure', e.target.value)}
                      min="0"
                      max="200"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Skin Thickness (mm)</label>
                    <Input
                      type="number"
                      value={formData.skinThickness}
                      onChange={(e) => handleInputChange('skinThickness', e.target.value)}
                      min="0"
                      max="100"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Insulin (μU/mL)</label>
                    <Input
                      type="number"
                      value={formData.insulin}
                      onChange={(e) => handleInputChange('insulin', e.target.value)}
                      min="0"
                      max="900"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">BMI</label>
                    <Input
                      type="number"
                      step="0.1"
                      value={formData.bmi}
                      onChange={(e) => handleInputChange('bmi', e.target.value)}
                      min="10"
                      max="70"
                      required
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <label className="text-sm font-medium">Age (years)</label>
                    <Input
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleInputChange('age', e.target.value)}
                      min="18"
                      max="120"
                      required
                    />
                  </div>
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-primary to-accent"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4 mr-2" />
                      Analyze Health
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {prediction && (
            <Card className={`shadow-elevated ${prediction.prediction.includes('Risk') ? 'border-destructive' : 'border-primary'}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {prediction.prediction.includes('Risk') ? '⚠️' : '✅'}
                  {prediction.prediction}
                </CardTitle>
                <CardDescription>
                  Confidence: {(prediction.probability * 100).toFixed(1)}%
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${
                        prediction.prediction.includes('Risk') ? 'bg-destructive' : 'bg-primary'
                      }`}
                      style={{ width: `${prediction.probability * 100}%` }}
                    />
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Recommendations:</h4>
                    <p className="text-sm whitespace-pre-line">{prediction.recommendation}</p>
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => navigate('/history')}
                  >
                    View All Records
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Predict;