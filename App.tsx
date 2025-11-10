import React, { useState, useCallback, useMemo } from 'react';
import { IntelligenceType, UserProfile, Scores, TestResult } from './types';
import HomeScreen from './components/screens/HomeScreen';
import ProfileScreen from './components/screens/ProfileScreen';
import TestScreen from './components/screens/TestScreen';
import SelfAssessmentScreen from './components/screens/SelfAssessmentScreen';
import ReportScreen from './components/screens/ReportScreen';
import RecommendationsScreen from './components/screens/RecommendationsScreen';
import TrainScreen from './components/screens/TrainScreen';
import TrainingSessionScreen from './components/screens/TrainingSessionScreen';
import { INITIAL_SCORES } from './constants';

type Screen = 'HOME' | 'PROFILE' | 'TEST' | 'ASSESSMENT' | 'REPORT' | 'RECOMMENDATIONS' | 'TRAIN' | 'TRAINING_SESSION';

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const getIQSummary = (rawTotal: number): string => {
    if (rawTotal > 800) return "Excepcionalmente Alto";
    if (rawTotal > 650) return "Acima da Média";
    if (rawTotal > 500) return "Equilibrado";
    return "Potencial em Desenvolvimento";
}

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('HOME');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [scores, setScores] = useState<Scores>(INITIAL_SCORES);
  const [testOrder, setTestOrder] = useState<IntelligenceType[]>([]);
  const [currentTestIndex, setCurrentTestIndex] = useState(0);
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<string, string>>({});
  const [finalReport, setFinalReport] = useState<TestResult[] | null>(null);
  const [iqSummary, setIqSummary] = useState<string>('');
  const [intelligencesToDevelop, setIntelligencesToDevelop] = useState<IntelligenceType[]>([]);
  const [trainingIntelligence, setTrainingIntelligence] = useState<IntelligenceType | null>(null);

  const startTest = useCallback(() => {
    setTestOrder(shuffleArray(Object.values(IntelligenceType)));
    setCurrentTestIndex(0);
    setScores(INITIAL_SCORES);
    setScreen('PROFILE');
  }, []);

  const handleStartTrain = useCallback(() => {
    setScreen('TRAIN');
  }, []);

  const handleSelectTraining = useCallback((intelligence: IntelligenceType) => {
    setTrainingIntelligence(intelligence);
    setScreen('TRAINING_SESSION');
  }, []);
  
  const handleExitTraining = useCallback(() => {
    setTrainingIntelligence(null);
    setScreen('TRAIN');
  }, []);

  const handleProfileSubmit = useCallback((profile: UserProfile) => {
    setUserProfile(profile);
    setScreen('TEST');
  }, []);

  const handleGameComplete = useCallback((intelligence: IntelligenceType, score: number) => {
    setScores(prev => ({ ...prev, [intelligence]: prev[intelligence] + score }));
    if (currentTestIndex < testOrder.length - 1) {
      setCurrentTestIndex(prev => prev + 1);
    } else {
      setScreen('ASSESSMENT');
    }
  }, [currentTestIndex, testOrder.length]);

  const handleAssessmentComplete = useCallback((answers: Record<string, string>) => {
    setAssessmentAnswers(answers);
    
    let updatedScores: Scores = { ...scores };

    if (answers.q1 === 'logic') updatedScores[IntelligenceType.Logical] *= 1.1;
    if (answers.q1 === 'people') updatedScores[IntelligenceType.Interpersonal] *= 1.1;
    if (answers.q2 === 'draw') updatedScores[IntelligenceType.Spatial] *= 1.1;
    if (answers.q2 === 'sing') updatedScores[IntelligenceType.Musical] *= 1.1;
    if (answers.q2 === 'code') updatedScores[IntelligenceType.Logical] *= 1.1;
    if (answers.q2 === 'sports') updatedScores[IntelligenceType.Kinesthetic] *= 1.1;
    if (answers.q3 === 'yes') updatedScores[IntelligenceType.Interpersonal] *= 1.1;
    if (answers.q3 === 'no') updatedScores[IntelligenceType.Intrapersonal] *= 1.1;

    const rawTotal = Object.values(updatedScores).reduce((sum, s) => sum + s, 0);
    setIqSummary(getIQSummary(rawTotal));

    const totalScore = Object.values(updatedScores).reduce((sum, s) => sum + s, 0);
    const report: TestResult[] = Object.entries(updatedScores).map(([key, value]) => ({
        intelligence: key as IntelligenceType,
        score: totalScore > 0 ? Math.round((value / totalScore) * 100) : 0,
    })).sort((a, b) => b.score - a.score);

    setFinalReport(report);
    setScreen('REPORT');
  }, [scores]);

  const handleSelectToDevelop = useCallback((intelligences: IntelligenceType[]) => {
    setIntelligencesToDevelop(intelligences);
    setScreen('RECOMMENDATIONS');
  }, []);
  
  const restartTest = useCallback(() => {
    setUserProfile(null);
    setScores(INITIAL_SCORES);
    setTestOrder([]);
    setCurrentTestIndex(0);
    setAssessmentAnswers({});
    setFinalReport(null);
    setIqSummary('');
    setIntelligencesToDevelop([]);
    setTrainingIntelligence(null);
    setScreen('HOME');
  }, []);

  const currentIntelligence = useMemo(() => testOrder[currentTestIndex], [testOrder, currentTestIndex]);

  const renderScreen = () => {
    switch (screen) {
      case 'HOME':
        return <HomeScreen onStart={startTest} onStartTrain={handleStartTrain} />;
      case 'PROFILE':
        return <ProfileScreen onSubmit={handleProfileSubmit} />;
      case 'TEST':
        return <TestScreen 
                  intelligence={currentIntelligence} 
                  onComplete={handleGameComplete} 
                  progress={((currentTestIndex + 1) / testOrder.length) * 100} />;
      case 'ASSESSMENT':
        return <SelfAssessmentScreen onComplete={handleAssessmentComplete} />;
      case 'REPORT':
        return finalReport && <ReportScreen results={finalReport} iqSummary={iqSummary} onSelectToDevelop={handleSelectToDevelop} />;
      case 'RECOMMENDATIONS':
        return finalReport && userProfile && <RecommendationsScreen 
                  results={finalReport} 
                  profile={userProfile} 
                  toDevelop={intelligencesToDevelop}
                  onRestart={restartTest} />;
      case 'TRAIN':
        return <TrainScreen onSelect={handleSelectTraining} onBack={restartTest} />;
      case 'TRAINING_SESSION':
        return trainingIntelligence && <TrainingSessionScreen intelligence={trainingIntelligence} onExit={handleExitTraining} />;
      default:
        return <HomeScreen onStart={startTest} onStartTrain={handleStartTrain} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-blue-900 p-4 sm:p-6 lg:p-8 flex items-center justify-center font-sans">
      <div className="w-full max-w-4xl mx-auto">
        {renderScreen()}
      </div>
    </div>
  );
};

export default App;