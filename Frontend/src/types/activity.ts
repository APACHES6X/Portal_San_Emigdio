export interface Activity {
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  image?: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  capacity: number;
  registeredCount: number;
}
