import createContextHook from '@nkzw/create-context-hook';
import { useState } from 'react';
import { Package, Trip, Issue, User } from '@/types';
import { mockPackages, mockTrips, mockIssues, mockUser } from '@/data/mockData';

export const [AppProvider, useAppStore] = createContextHook(() => {
  const [user, setUser] = useState<User>(mockUser);
  const [packages, setPackages] = useState<Package[]>(mockPackages);
  const [trips, setTrips] = useState<Trip[]>(mockTrips);
  const [issues, setIssues] = useState<Issue[]>(mockIssues);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [currentScreen, setCurrentScreen] = useState<'Home' | 'Search' | 'SearchResults' | 'CourierDetails' | 'Create' | 'MyLists' | 'Message' | 'Account'>('Home');

  const updatePackageStatus = (packageId: string, status: Package['status']) => {
    setPackages(prev => prev.map(pkg => 
      pkg.id === packageId ? { ...pkg, status } : pkg
    ));
  };

  const addIssue = (issue: Omit<Issue, 'id' | 'createdAt'>) => {
    const newIssue: Issue = {
      ...issue,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setIssues(prev => [newIssue, ...prev]);
  };

  const setPanVerified = (isVerified: boolean) => {
    setUser(prevUser => ({
      ...prevUser,
      isVerified,
    }));
  };

  return {
    user,
    packages,
    trips,
    issues,
    selectedPackage,
    selectedTrip,
    currentScreen,
    setCurrentScreen,
    setSelectedPackage,
    setSelectedTrip,
    updatePackageStatus,
    addIssue,
    setPanVerified,
  };
});