// Local Storage based Leaderboard - Keeps data strictly in the participant's browser
// No remote servers, no data collection. Adheres to strict privacy.

const STORAGE_KEY = 'uccuyo_ruleta_local_leaderboard';

interface LeaderboardEntry {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  difficulty?: 'easy' | 'hard';
  isCorrect?: boolean;
  createdAt?: { toMillis: () => number };
}

// Pre-populated default leaderboard entries to make the game's rank screen look authentic on first load
const DEFAULT_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'mock-1', firstName: 'Sofía', lastName: 'Rodríguez', difficulty: 'easy', isCorrect: true, createdAt: { toMillis: () => Date.now() - 3600000 * 4 } },
  { id: 'mock-2', firstName: 'Mateo', lastName: 'Gómez', difficulty: 'easy', isCorrect: true, createdAt: { toMillis: () => Date.now() - 3600000 * 3 } },
  { id: 'mock-3', firstName: 'Dra. Elena', lastName: 'Martínez', difficulty: 'hard', isCorrect: true, createdAt: { toMillis: () => Date.now() - 3600000 * 2 } },
  { id: 'mock-4', firstName: 'Lic. Lucas', lastName: 'Paz', difficulty: 'hard', isCorrect: false, createdAt: { toMillis: () => Date.now() - 3600000 * 1.5 } },
  { id: 'mock-5', firstName: 'Bruno', lastName: 'Silva', difficulty: 'hard', isCorrect: true, createdAt: { toMillis: () => Date.now() - 3600000 * 1 } },
  { id: 'mock-6', firstName: 'Valeria', lastName: 'Fernández', difficulty: 'easy', isCorrect: false, createdAt: { toMillis: () => Date.now() - 1800000 } },
  { id: 'mock-7', firstName: 'Carolina', lastName: 'Pérez', difficulty: 'hard', isCorrect: true, createdAt: { toMillis: () => Date.now() - 900000 } }
];

function getLeaderboardData(): LeaderboardEntry[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_LEADERBOARD));
      return DEFAULT_LEADERBOARD;
    }
    const parsed = JSON.parse(data);
    // Reconstruct the toMillis date object helper if it came from JSON
    return parsed.map((entry: any) => ({
      ...entry,
      createdAt: entry.createdAt && typeof entry.createdAt.toMillis === 'function' 
        ? entry.createdAt 
        : { toMillis: () => entry.createdAtTime || Date.now() }
    }));
  } catch (e) {
    console.error('Error reading local leaderboard:', e);
    return DEFAULT_LEADERBOARD;
  }
}

function saveLeaderboardData(data: any[]) {
  try {
    // We convert the entry to standard JSON serializable structure
    const serializable = data.map(entry => ({
      id: entry.id,
      firstName: entry.firstName,
      lastName: entry.lastName,
      email: entry.email,
      difficulty: entry.difficulty,
      isCorrect: entry.isCorrect,
      createdAtTime: entry.createdAt?.toMillis ? entry.createdAt.toMillis() : Date.now()
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
  } catch (e) {
    console.error('Error saving local leaderboard:', e);
  }
}

export async function submitRegistration(firstName: string, lastName: string, email: string) {
  const newId = 'local-' + Math.random().toString(36).substr(2, 9);
  const data = getLeaderboardData();
  const newEntry: LeaderboardEntry = {
    id: newId,
    firstName,
    lastName,
    email: email.trim() || undefined,
    createdAt: { toMillis: () => Date.now() }
  };
  data.push(newEntry);
  saveLeaderboardData(data);
  return newId;
}

export async function saveResult(userId: string, difficulty: 'easy' | 'hard', isCorrect: boolean) {
  const data = getLeaderboardData();
  const entryIndex = data.findIndex(e => e.id === userId);
  if (entryIndex !== -1) {
    data[entryIndex].difficulty = difficulty;
    data[entryIndex].isCorrect = isCorrect;
    data[entryIndex].createdAt = { toMillis: () => Date.now() }; // Update timestamp for active score sorting
    saveLeaderboardData(data);
  } else {
    // If played anonymously (without explicit submitRegistration call), create a placeholder
    const anonymousId = userId || 'anon-current';
    const newEntry: LeaderboardEntry = {
      id: anonymousId,
      firstName: 'Tú',
      lastName: '(Estudiante UCCuyo)',
      difficulty,
      isCorrect,
      createdAt: { toMillis: () => Date.now() }
    };
    data.push(newEntry);
    saveLeaderboardData(data);
  }
}

export async function fetchLeaderboard() {
  const data = getLeaderboardData();
  return data;
}

export async function clearLeaderboard() {
  // Clear the custom results and reset to original default mock list
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_LEADERBOARD));
}
