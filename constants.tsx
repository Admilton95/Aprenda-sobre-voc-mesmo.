
import React from 'react';
import { IntelligenceType, Scores } from './types';
import { BrainCircuit, MessageSquare, Puzzle, Footprints, Music, Users, User, Leaf } from 'lucide-react';

export const INITIAL_SCORES: Scores = {
  [IntelligenceType.Logical]: 10,
  [IntelligenceType.Linguistic]: 10,
  [IntelligenceType.Spatial]: 10,
  [IntelligenceType.Kinesthetic]: 10,
  [IntelligenceType.Musical]: 10,
  [IntelligenceType.Interpersonal]: 10,
  [IntelligenceType.Intrapersonal]: 10,
  [IntelligenceType.Naturalist]: 10,
};

export const INTELLIGENCE_DATA: Record<IntelligenceType, { icon: React.FC<any>, color: string, description: string }> = {
  [IntelligenceType.Logical]: {
    icon: BrainCircuit,
    color: 'text-cyan-400',
    description: 'Capacidade de usar números de forma eficaz e de raciocinar bem. Envolve lógica, abstrações, raciocínio e pensamento crítico.'
  },
  [IntelligenceType.Linguistic]: {
    icon: MessageSquare,
    color: 'text-orange-400',
    description: 'Sensibilidade para a linguagem falada e escrita, a capacidade de aprender línguas e de usar a linguagem para atingir determinados objetivos.'
  },
  [IntelligenceType.Spatial]: {
    icon: Puzzle,
    color: 'text-purple-400',
    description: 'Capacidade de reconhecer e manipular os padrões do espaço, tanto em grande escala como em pequena escala.'
  },
  [IntelligenceType.Kinesthetic]: {
    icon: Footprints,
    color: 'text-red-400',
    description: 'Potencial de usar o próprio corpo para resolver problemas ou criar produtos. Envolve um sentido de tempo e a perfeição de habilidades através da união mente-corpo.'
  },
  [IntelligenceType.Musical]: {
    icon: Music,
    color: 'text-pink-400',
    description: 'Habilidade na execução, composição e apreciação de padrões musicais. Envolve sensibilidade ao ritmo, tom e timbre.'
  },
  [IntelligenceType.Interpersonal]: {
    icon: Users,
    color: 'text-yellow-400',
    description: 'Capacidade de compreender as intenções, motivações e desejos de outras pessoas. Permite trabalhar eficazmente com os outros.'
  },
  [IntelligenceType.Intrapersonal]: {
    icon: User,
    color: 'text-green-400',
    description: 'Capacidade de se compreender a si mesmo, de ter um modelo de trabalho eficaz de si mesmo - incluindo os próprios desejos, medos e capacidades.'
  },
  [IntelligenceType.Naturalist]: {
    icon: Leaf,
    color: 'text-lime-400',
    description: 'Expertise no reconhecimento e classificação das numerosas espécies da flora e fauna do seu meio. Envolve sensibilidade para com o mundo natural.'
  },
};
