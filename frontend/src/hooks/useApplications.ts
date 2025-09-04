import { useState } from 'react';
import type { User, Application, ApplicationsState } from '../types';

// Mock data for Aaryan and Sanchit
const initialUsers: User[] = [
  { id: 'aaryan', name: 'Aaryan' },
  { id: 'sanchit', name: 'Sanchit' }
];

const initialApplications: Application[] = [
  // Aaryan's applications
  { id: '1', date: '2025-08-15', company: 'Google', position: 'Software Engineer', userId: 'aaryan' },
  { id: '2', date: '2025-08-18', company: 'Meta', position: 'Data Scientist', userId: 'aaryan' },
  { id: '3', date: '2025-08-20', company: 'Apple', position: 'ML Engineer', userId: 'aaryan' },
  { id: '4', date: '2025-08-22', company: 'Microsoft', position: 'Frontend Developer', userId: 'aaryan' },
  { id: '5', date: '2025-08-25', company: 'Netflix', position: 'Backend Engineer', userId: 'aaryan' },
  { id: '6', date: '2025-08-28', company: 'Uber', position: 'Full Stack Developer', userId: 'aaryan' },
  { id: '7', date: '2025-09-01', company: 'Stripe', position: 'Software Engineer', userId: 'aaryan' },
  { id: '8', date: '2025-09-03', company: 'Airbnb', position: 'Product Engineer', userId: 'aaryan' },
  
  // Sanchit's applications  
  { id: '9', date: '2025-08-16', company: 'Amazon', position: 'Software Engineer', userId: 'sanchit' },
  { id: '10', date: '2025-08-19', company: 'Tesla', position: 'AI Engineer', userId: 'sanchit' },
  { id: '11', date: '2025-08-23', company: 'SpaceX', position: 'Software Engineer', userId: 'sanchit' },
  { id: '12', date: '2025-08-26', company: 'OpenAI', position: 'ML Researcher', userId: 'sanchit' },
  { id: '13', date: '2025-08-30', company: 'Anthropic', position: 'AI Safety Engineer', userId: 'sanchit' },
  { id: '14', date: '2025-09-02', company: 'Palantir', position: 'Data Engineer', userId: 'sanchit' },
  { id: '15', date: '2025-09-04', company: 'Databricks', position: 'Platform Engineer', userId: 'sanchit' }
];

export const useApplications = () => {
  const [state, setState] = useState<ApplicationsState>({
    users: initialUsers,
    applications: initialApplications
  });

  const addApplication = (application: Omit<Application, 'id'>) => {
    const newApplication: Application = {
      ...application,
      id: Date.now().toString()
    };
    
    setState(prev => ({
      ...prev,
      applications: [...prev.applications, newApplication]
    }));
  };

  const getUserApplications = (userId: string) => {
    return state.applications.filter(app => app.userId === userId);
  };

  return {
    users: state.users,
    applications: state.applications,
    addApplication,
    getUserApplications
  };
};