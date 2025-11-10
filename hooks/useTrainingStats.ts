import { useState, useEffect, useCallback } from 'react';
import { TrainingStats } from '../types';

export const DAILY_GOAL = 3;

const isSameDay = (d1: Date, d2: Date) => {
    return d1.getFullYear() === d2.getFullYear() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getDate() === d2.getDate();
};

const isYesterday = (d1: Date, d2: Date) => {
    const yesterday = new Date(d1);
    yesterday.setDate(d1.getDate() - 1);
    return isSameDay(yesterday, d2);
};

export const useTrainingStats = (initialStats?: TrainingStats) => {
    const [stats, setStats] = useState<TrainingStats>({
        xp: 0,
        streak: 0,
        gamesToday: 0,
        lastPlayed: null,
    });

    useEffect(() => {
        if (initialStats) {
            const parsedStats = { ...initialStats };
            const today = new Date();
            const lastPlayedDate = parsedStats.lastPlayed ? new Date(parsedStats.lastPlayed) : null;

            if (lastPlayedDate) {
                if (!isSameDay(today, lastPlayedDate)) {
                    parsedStats.gamesToday = 0; // Reset daily count
                    if (!isYesterday(today, lastPlayedDate)) {
                         parsedStats.streak = 0; // Reset streak if a day was missed
                    }
                }
            } else if (parsedStats.streak > 0) {
                 parsedStats.streak = 0;
            }
            
            setStats(parsedStats);
        }
    }, [initialStats]);


    const completeTrainingGame = useCallback(() => {
        setStats(prev => {
            const today = new Date();
            const lastPlayedDate = prev.lastPlayed ? new Date(prev.lastPlayed) : null;
            let newStreak = prev.streak;

            if (!lastPlayedDate) {
                 newStreak = 1;
            } else if (!isSameDay(today, lastPlayedDate)) {
                 if (isYesterday(today, lastPlayedDate)) {
                     newStreak += 1;
                 } else {
                     newStreak = 1; // Start new streak if a day was missed
                 }
            } else if (newStreak === 0) { // First game of the day after a long break
                newStreak = 1;
            }
            
            const newStats: TrainingStats = {
                ...prev,
                xp: prev.xp + 10,
                gamesToday: isSameDay(today, lastPlayedDate || new Date(0)) ? prev.gamesToday + 1 : 1,
                streak: newStreak,
                lastPlayed: today.toISOString(),
            };
            return newStats;
        });
    }, []);

    return { stats, completeTrainingGame, dailyGoal: DAILY_GOAL };
};
