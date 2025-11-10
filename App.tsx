import React, { useState, useEffect, useCallback } from 'react';
import { auth, db } from './firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, arrayUnion } from 'firebase/firestore';

import { 
    IntelligenceType, 
    TestResult, 
    UserProfile, 
    UserData, 
    GameHistoryRecord,
    ComprehensiveTestResult,
    Difficulty,
} from './types';
import { getAgeGroup } from './utils/age';
import { calculateQI, calculateMemoryHealth } from './utils/calculations';
import { useTrainingStats } from './hooks/useTrainingStats';

import AuthScreen from './components/screens/AuthScreen';
import HomeScreen from './components/screens/HomeScreen';
import TestScreen from './components/screens/TestScreen';
import SelfAssessmentScreen from './components/screens/SelfAssessmentScreen';
import ReportScreen from './components/screens/ReportScreen';
import RecommendationsScreen from './components/screens/RecommendationsScreen';
import TrainScreen from './components/screens/TrainScreen';
import TrainingSessionScreen from './components/screens/TrainingSessionScreen';
import RandomTrainingScreen from './components/screens/RandomTrainingScreen';
import TrainingReportScreen from './components/screens/TrainingReportScreen';
import ProfileScreen from './components/screens/ProfileScreen';
import Loader from './components/ui/Loader';
import { TTSProvider } from './contexts/TTSContext';
import { MusicProvider } from './contexts/MusicContext';
import TabBar from './components/ui/TabBar';
import MusicToggleButton from './components/ui/MusicToggleButton';

type AppScreen = 
  | 'auth'
  | 'app';

type TabScreen =
  | 'home'
  | 'train'
  | 'profile';

type FlowScreen = 
  | 'test' 
  | 'self-assessment' 
  | 'report' 
  | 'recommendations' 
  | 'training-session' 
  | 'random-training' 
  | 'training-report';

function App() {
  const [appScreen, setAppScreen] = useState<AppScreen>('auth');
  const [activeTab, setActiveTab] = useState<TabScreen>('home');
  const [flowScreen, setFlowScreen] = useState<FlowScreen | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGuest, setIsGuest] = useState(false);
  
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [iqSummary, setIqSummary] = useState('');
  const [intelligencesToDevelop, setIntelligencesToDevelop] = useState<IntelligenceType[]>([]);

  const [trainingIntelligence, setTrainingIntelligence] = useState<IntelligenceType | null>(null);
  const [lastTrainingGame, setLastTrainingGame] = useState<GameHistoryRecord | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  
  const { stats, completeTrainingGame } = useTrainingStats(userData?.stats);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setIsLoading(true);
      if (currentUser) {
        setUser(currentUser);
        const userDocRef = doc(db, 'users', currentUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setUserData(userDoc.data() as UserData);
          setAppScreen('app');
        } else {
          setAppScreen('auth');
        }
      } else {
        setUser(null);
        setUserData(null);
        setIsGuest(false);
        setAppScreen('auth');
        setActiveTab('home');
        setFlowScreen(null);
      }
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (userData) {
      setUserData(prev => prev ? {...prev, stats} : null);
    }
  }, [stats]);
  
  useEffect(() => {
    if (!isGuest && user && userData && JSON.stringify(userData.stats) !== JSON.stringify(stats)) {
        const userDocRef = doc(db, 'users', user.uid);
        updateDoc(userDocRef, { stats });
    }
  }, [stats, user, userData, isGuest]);

  const addGameRecord = useCallback(async (intelligence: IntelligenceType, score: number, durationSeconds: number) => {
    completeTrainingGame(); 
    if (isGuest || !user) return;
    
    const record: GameHistoryRecord = {
      date: new Date().toISOString(),
      intelligence,
      score,
      durationSeconds,
    };
    
    const userDocRef = doc(db, 'users', user.uid);
    await updateDoc(userDocRef, {
      gameHistory: arrayUnion(record),
    });

  }, [isGuest, user, completeTrainingGame]);
  
  const handleLoginSuccess = useCallback((data: UserData) => {
    setUserData(data);
    setIsGuest(false);
    setAppScreen('app');
    setIsLoading(false);
  }, []);

  const handleGuestContinue = useCallback(() => {
    const guestProfile: UserProfile = { name: 'Convidado', age: 25, email: '' };
    setUserData({
      profile: guestProfile,
      stats: { xp: 0, streak: 0, gamesToday: 0, lastPlayed: null },
      gameHistory: [],
      testHistory: [],
    });
    setIsGuest(true);
    setAppScreen('app');
  }, []);

  const handleLogout = useCallback(async () => {
    await signOut(auth);
  }, []);
  
  const resetTestFlow = useCallback(() => {
    setTestResults([]);
    setIqSummary('');
    setIntelligencesToDevelop([]);
    setFlowScreen(null);
    setActiveTab('home');
  }, []);
  
  const handleTestComplete = useCallback((results: TestResult[], summary: string) => {
    setTestResults(results);
    setIqSummary(summary);
    setFlowScreen('self-assessment');
  }, []);
  
  const handleSelfAssessmentComplete = useCallback(async () => {
    if (!userData) return;
    
    const iq = calculateQI(testResults);
    const memoryHealth = calculateMemoryHealth(testResults);
    
    const newTestResult: ComprehensiveTestResult = {
      date: new Date().toISOString(),
      results: testResults,
      iq,
      memoryHealth,
    };
    
    if (!isGuest && user) {
      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, {
        testHistory: arrayUnion(newTestResult),
      });
      const updatedDoc = await getDoc(userDocRef);
      if (updatedDoc.exists()) setUserData(updatedDoc.data() as UserData);
    } else {
      setUserData(prev => prev ? ({ ...prev, testHistory: [...prev.testHistory, newTestResult]}) : null);
    }
    
    setFlowScreen('report');
  }, [userData, testResults, isGuest, user]);

  const handleSelectToDevelop = useCallback((intelligences: IntelligenceType[]) => {
    setIntelligencesToDevelop(intelligences);
    setFlowScreen('recommendations');
  }, []);
  
  const handleSelectIntelligenceToTrain = useCallback((intelligence: IntelligenceType) => {
    setTrainingIntelligence(intelligence);
    setFlowScreen('training-session');
  }, []);

  const handleTrainingSessionComplete = useCallback((record: GameHistoryRecord) => {
    setTrainingIntelligence(null);
    setLastTrainingGame(record);
    setFlowScreen('training-report');
  }, []);
  
  const handleRandomTrainingSessionComplete = useCallback((record: GameHistoryRecord) => {
      setLastTrainingGame(record);
      setFlowScreen('training-report');
  }, []);

  const renderContent = () => {
    if (!userData) return null;

    const { profile } = userData;
    const ageGroup = getAgeGroup(profile.age);

    if (flowScreen) {
      switch (flowScreen) {
        case 'test':
          return <TestScreen age={profile.age} ageGroup={ageGroup} onComplete={handleTestComplete} addGameRecord={addGameRecord} />;
        case 'self-assessment':
          return <SelfAssessmentScreen onComplete={handleSelfAssessmentComplete} />;
        case 'report':
          return <ReportScreen results={testResults} iqSummary={iqSummary} onSelectToDevelop={handleSelectToDevelop} />;
        case 'recommendations':
          return <RecommendationsScreen results={testResults} profile={profile} toDevelop={intelligencesToDevelop} onRestart={resetTestFlow} onGoToTrain={() => { setFlowScreen(null); setActiveTab('train'); }} isGuest={isGuest} onRegister={() => { setIsGuest(false); setAppScreen('auth'); }} onBackToHome={resetTestFlow} />;
        case 'training-session':
          if (!trainingIntelligence) return null;
          return <TrainingSessionScreen intelligence={trainingIntelligence} age={profile.age} ageGroup={ageGroup} onComplete={handleTrainingSessionComplete} onBack={() => setFlowScreen(null)} addGameRecord={addGameRecord} difficulty={difficulty} />;
        case 'random-training':
          return <RandomTrainingScreen age={profile.age} ageGroup={ageGroup} onComplete={handleRandomTrainingSessionComplete} onBack={() => setFlowScreen(null)} addGameRecord={addGameRecord} difficulty={difficulty} />;
        case 'training-report':
          return <TrainingReportScreen gameRecord={lastTrainingGame} onContinue={() => setFlowScreen(null)} />;
      }
    }

    switch (activeTab) {
      case 'home':
        return <HomeScreen userData={userData} isGuest={isGuest} onStartTest={() => setFlowScreen('test')} />;
      case 'train':
        return <TrainScreen onSelectIntelligence={handleSelectIntelligenceToTrain} onStartRandomTraining={() => setFlowScreen('random-training')} difficulty={difficulty} onDifficultyChange={setDifficulty} />;
      case 'profile':
        return <ProfileScreen userData={userData} onLogout={handleLogout} />;
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader text="Carregando..." /></div>;
  }
  
  if (appScreen === 'auth' || !userData) {
      return <AuthScreen onLoginSuccess={handleLoginSuccess} onGuestContinue={handleGuestContinue} />;
  }

  const showMusicToggle = (activeTab === 'home' || activeTab === 'train') && !flowScreen && !isGuest;

  return (
    <TTSProvider>
      <MusicProvider>
        <div className="flex flex-col min-h-screen">
          <main className="flex-grow p-4 sm:p-8">
              <div key={`${activeTab}-${flowScreen}`} className="max-w-4xl mx-auto animate-fade-in-up">
                {renderContent()}
              </div>
          </main>
          {showMusicToggle && <MusicToggleButton />}
          {!flowScreen && !isGuest && (
             <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
          )}
        </div>
      </MusicProvider>
    </TTSProvider>
  );
}

export default App;