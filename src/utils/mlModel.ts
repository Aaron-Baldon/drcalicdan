import * as tf from '@tensorflow/tfjs';

// Diabetes prediction using logistic regression with TensorFlow.js
// Based on Pima Indians Diabetes Dataset features

export interface HealthInput {
  pregnancies: number;
  glucose: number;
  bloodPressure: number;
  skinThickness: number;
  insulin: number;
  bmi: number;
  age: number;
}

export interface PredictionResult {
  prediction: 'Healthy' | 'At Risk of Diabetes';
  probability: number;
  recommendation: string;
}

// Feature normalization parameters (approximate from Pima dataset statistics)
const FEATURE_MEANS = [3.8, 120.9, 69.1, 20.5, 79.8, 32.0, 33.2];
const FEATURE_STDS = [3.4, 32.0, 19.4, 16.0, 115.2, 7.9, 11.8];

// Pre-trained weights (simplified logistic regression coefficients)
// These are approximate weights based on typical diabetes risk factors
const WEIGHTS = [0.12, 0.35, 0.08, 0.05, 0.10, 0.25, 0.15];
const BIAS = -2.5;

export const predictDiabetesRisk = async (input: HealthInput): Promise<PredictionResult> => {
  // Normalize input features
  const features = [
    input.pregnancies,
    input.glucose,
    input.bloodPressure,
    input.skinThickness,
    input.insulin,
    input.bmi,
    input.age
  ];

  const normalizedFeatures = features.map((val, idx) => 
    (val - FEATURE_MEANS[idx]) / FEATURE_STDS[idx]
  );

  // Create tensors
  const inputTensor = tf.tensor2d([normalizedFeatures]);
  const weightsTensor = tf.tensor2d([WEIGHTS]).transpose();
  const biasTensor = tf.scalar(BIAS);

  // Logistic regression: sigmoid(X * W + b)
  const logits = inputTensor.matMul(weightsTensor).add(biasTensor);
  const probability = tf.sigmoid(logits);
  
  const probabilityValue = (await probability.data())[0];

  // Clean up tensors
  inputTensor.dispose();
  weightsTensor.dispose();
  biasTensor.dispose();
  logits.dispose();
  probability.dispose();

  const isAtRisk = probabilityValue > 0.5;
  
  let recommendation = '';
  if (isAtRisk) {
    const risks = [];
    if (input.glucose > 140) risks.push('elevated glucose levels');
    if (input.bmi > 30) risks.push('high BMI');
    if (input.age > 45) risks.push('age factor');
    
    recommendation = `⚠️ You may be at risk of diabetes${risks.length > 0 ? ` due to ${risks.join(', ')}` : ''}. Recommendations:\n\n` +
      '• Reduce sugar and refined carbohydrate intake\n' +
      '• Engage in regular physical activity (30+ minutes daily)\n' +
      '• Maintain a healthy weight\n' +
      '• Schedule a consultation with your healthcare provider\n' +
      '• Monitor blood glucose levels regularly';
  } else {
    recommendation = '✅ Your health parameters appear normal. Recommendations:\n\n' +
      '• Maintain a balanced diet rich in vegetables and whole grains\n' +
      '• Continue regular exercise routine\n' +
      '• Stay hydrated and get adequate sleep\n' +
      '• Schedule regular health check-ups\n' +
      '• Keep monitoring your health metrics';
  }

  return {
    prediction: isAtRisk ? 'At Risk of Diabetes' : 'Healthy',
    probability: probabilityValue,
    recommendation
  };
};