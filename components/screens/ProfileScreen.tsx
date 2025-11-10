
import React, { useState, FormEvent } from 'react';
import { UserProfile } from '../../types';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface ProfileScreenProps {
  onSubmit: (profile: UserProfile) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onSubmit }) => {
  const [profile, setProfile] = useState<UserProfile>({ name: '', age: '', hobbies: '', activities: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (profile.name && profile.age) {
      onSubmit(profile);
    }
  };

  const isFormValid = profile.name.trim() !== '' && profile.age.trim() !== '';

  return (
    <Card className="animate-fade-in">
      <h2 className="text-3xl font-bold text-center mb-6 text-slate-100">Crie seu Perfil</h2>
      <p className="text-center text-slate-300 mb-8">
        Suas respostas nos ajudarão a personalizar suas recomendações.
      </p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Nome</label>
          <input
            type="text"
            id="name"
            name="name"
            value={profile.name}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />
        </div>
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-slate-300 mb-2">Idade</label>
          <input
            type="number"
            id="age"
            name="age"
            value={profile.age}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />
        </div>
        <div>
          <label htmlFor="hobbies" className="block text-sm font-medium text-slate-300 mb-2">Hobbies ou paixões (opcional)</label>
          <textarea
            id="hobbies"
            name="hobbies"
            rows={2}
            value={profile.hobbies}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="activities" className="block text-sm font-medium text-slate-300 mb-2">Três atividades que mais gosta de fazer (opcional)</label>
          <textarea
            id="activities"
            name="activities"
            rows={2}
            value={profile.activities}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="pt-4">
          <Button type="submit" disabled={!isFormValid} className="w-full text-lg">
            Continuar
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default ProfileScreen;
