export type Category = 'transport' | 'food' | 'energy' | 'consumption';

export interface Action {
  id: string;
  title: string;
  description: string;
  category: Category;
  carbonSavedKg: number; // Positive means saved
  creditsEarned: number; // PCC points
}

export interface UserLog {
  id: string;
  actionId: string;
  timestamp: string; // ISO string
}

export interface ChartDataPoint {
  date: string;
  carbonSaved: number;
  credits: number;
}

export const AVAILABLE_ACTIONS: Action[] = [
  {
    id: 'a1',
    title: 'Commute by Bike',
    description: 'Replaced a car trip with biking for the daily commute.',
    category: 'transport',
    carbonSavedKg: 2.5,
    creditsEarned: 15,
  },
  {
    id: 'a2',
    title: 'Plant-Based Meal',
    description: 'Chose a 100% plant-based meal instead of meat/dairy.',
    category: 'food',
    carbonSavedKg: 1.8,
    creditsEarned: 10,
  },
  {
    id: 'a3',
    title: 'Air Dried Clothes',
    description: 'Hung clothes to dry instead of using the electric dryer.',
    category: 'energy',
    carbonSavedKg: 1.2,
    creditsEarned: 5,
  },
  {
    id: 'a4',
    title: 'Zero-Waste Shopping',
    description: 'Shopped with reusable bags and containers, generating no plastic waste.',
    category: 'consumption',
    carbonSavedKg: 0.5,
    creditsEarned: 8,
  },
  {
    id: 'a5',
    title: 'Public Transit',
    description: 'Took the bus or train instead of driving alone.',
    category: 'transport',
    carbonSavedKg: 3.0,
    creditsEarned: 20,
  },
  {
    id: 'a6',
    title: 'Cold Water Wash',
    description: 'Washed laundry in cold water instead of hot.',
    category: 'energy',
    carbonSavedKg: 0.8,
    creditsEarned: 4,
  }
];
