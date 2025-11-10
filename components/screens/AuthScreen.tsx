

import React, { useState } from 'react';
import { auth, db } from '../../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { UserProfile, UserData } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import CyborgBrainLogo from '../ui/CyborgBrainLogo';

interface AuthScreenProps {
  onLoginSuccess: (userData: UserData) => void;
  onGuestContinue: () => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLoginSuccess, onGuestContinue }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const createNewUserData = (uid: string, profile: UserProfile): UserData => ({
    profile,
    stats: { xp: 0, streak: 0, gamesToday: 0, lastPlayed: null },
    gameHistory: [],
    testHistory: [],
  });

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!isLogin && (!name || !age)) {
        setError("Por favor, preencha nome e idade.");
        setLoading(false);
        return;
    }

    try {
      let userCredential;
      if (isLogin) {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
      }
      
      const user = userCredential.user;
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        onLoginSuccess(userDoc.data() as UserData);
      } else {
        const userProfile: UserProfile = { name, age: parseInt(age, 10), email: user.email! };
        const newUserData = createNewUserData(user.uid, userProfile);
        await setDoc(userDocRef, newUserData);
        onLoginSuccess(newUserData);
      }

    } catch (err: any) {
      setError(err.message?.replace('Firebase: ', '') || 'Ocorreu um erro.');
    } finally {
        setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        const userDocRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(userDocRef);

        if (docSnap.exists()) {
            onLoginSuccess(docSnap.data() as UserData);
        } else {
            const userProfile: UserProfile = { name: user.displayName || 'Usuário', age: 18, email: user.email! }; // Default age
            const newUserData = createNewUserData(user.uid, userProfile);
            await setDoc(userDocRef, newUserData);
            onLoginSuccess(newUserData);
        }
    } catch (err: any) {
        setError(err.message?.replace('Firebase: ', '') || "Falha ao entrar com Google.");
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CyborgBrainLogo />
        <h2 className="text-3xl font-bold text-center mb-2 text-slate-800">Cyborg Brain</h2>
        <p className="text-center text-slate-600 mb-8">Descubra e treine suas inteligências.</p>

        <form onSubmit={handleAuth}>
          {!isLogin && (
            <>
              <div className="mb-4">
                <label className="block text-slate-700 text-sm font-bold mb-2" htmlFor="name">Nome</label>
                <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-slate-700 leading-tight focus:outline-none focus:shadow-outline" required />
              </div>
              <div className="mb-4">
                <label className="block text-slate-700 text-sm font-bold mb-2" htmlFor="age">Idade</label>
                <input id="age" type="number" value={age} onChange={e => setAge(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-slate-700 leading-tight focus:outline-none focus:shadow-outline" required />
              </div>
            </>
          )}
          <div className="mb-4">
            <label className="block text-slate-700 text-sm font-bold mb-2" htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-slate-700 leading-tight focus:outline-none focus:shadow-outline" required />
          </div>
          <div className="mb-6">
            <label className="block text-slate-700 text-sm font-bold mb-2" htmlFor="password">Senha</label>
            <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-slate-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" required />
          </div>
          {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
          <div className="flex flex-col gap-4">
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? 'Carregando...' : (isLogin ? 'Entrar' : 'Cadastrar')}
            </Button>
            <Button type="button" onClick={handleGoogleSignIn} disabled={loading} variant='secondary' className="w-full">
              Entrar com Google
            </Button>
          </div>
        </form>

        <p className="text-center text-sm text-slate-600 mt-6">
          {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}
          <button onClick={() => setIsLogin(!isLogin)} className="font-bold text-indigo-600 hover:text-indigo-800 ml-2">
            {isLogin ? 'Cadastre-se' : 'Faça login'}
          </button>
        </p>
        <div className="mt-4 text-center">
            <Button onClick={onGuestContinue} variant="ghost">Continuar como convidado</Button>
        </div>
      </Card>
    </div>
  );
};

export default AuthScreen;