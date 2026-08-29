export interface ModelArtifactRegistration {
  modelId: string;
  version: string;
  framework: 'PyTorch' | 'TensorFlow' | 'ONNX';
  parametersCount: number;
  deployedAt: Date;
  accuracyScore: number;
}
