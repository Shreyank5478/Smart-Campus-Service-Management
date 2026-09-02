import { useState, useEffect, useCallback, useMemo } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { updateDoc, doc, collection, query, onSnapshot } from 'firebase/firestore';
import { auth, db } from './firebase';
import { LandingPage } from './components/LandingPage';
import { Login } from './components/Login';
import { StudentDashboard } from './components/StudentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { StaffDashboard } from './components/StaffDashboard';
import { RequestDetails } from './components/RequestDetails';

export interface ServiceRequest {
  id: string;
  ticketNumber?: string;
  category: string;
  description: string;
  location: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  studentName: string;
  studentId: string;
  dateSubmitted: string;
  assignedTo?: string;
  imageUrl?: string;
  statusUpdates: Array<{
    status: string;
    timestamp: string;
    note: string;
  }>;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<{ name: string; role: string; id: string } | null>(null);
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'student-dashboard' | 'admin-dashboard' | 'staff-dashboard' | 'request-details'>('landing');
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [requestsLoading, setRequestsLoading] = useState(false);

  useEffect(() => {
    setRequestsLoading(true);
    try {
      const requestsQuery = query(collection(db, 'service_requests'));
      const unsubscribe = onSnapshot(
        requestsQuery,
        (snapshot) => {
          const firestoreRequests: ServiceRequest[] = snapshot.docs.map((doc) => {
            const data = doc.data();
            const rawDate = data.dateSubmitted;
            const formattedDate = rawDate
              ? (() => {
                  try {
                    return new Date(rawDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
                  } catch { return rawDate; }
                })()
              : '';
            return {
              id: doc.id,
              ticketNumber: data.ticketNumber || `REQ-${doc.id.slice(0, 8).toUpperCase()}`,
              category: data.category || '',
              description: data.description || '',
              location: data.location || '',
              status: data.status || 'Pending',
              studentName: data.studentName || '',
              studentId: data.studentId || '',
              dateSubmitted: formattedDate,
              assignedTo: data.assignedTo,
              imageUrl: data.imageUrl,
              statusUpdates: data.statusUpdates || []
            };
          });
          setRequests(firestoreRequests);
          setRequestsLoading(false);
        },
        (error) => {
          console.error('Error fetching requests:', error);
          setRequestsLoading(false);
        }
      );
      return unsubscribe;
    } catch (error) {
      console.error('Error setting up Firestore listener:', error);
      setRequestsLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setAuthLoading(false);
      } else {
        setCurrentUser(null);
        setCurrentView('landing');
        setSelectedRequestId(null);
        setAuthLoading(false);
      }
    });
    return unsubscribe;
  }, []);

  const handleLogin = useCallback((name: string, role: string, id: string) => {
    setCurrentUser({ name, role, id });
    if (role === 'Admin') {
      setCurrentView('admin-dashboard');
    } else if (role === 'Staff' || role === 'Technician') {
      setCurrentView('staff-dashboard');
    } else {
      setCurrentView('student-dashboard');
    }
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      await signOut(auth);
      setCurrentUser(null);
      setCurrentView('landing');
      setSelectedRequestId(null);
      setRequests([]);
      localStorage.clear();
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, []);

  const handleAddRequest = useCallback((_request: Omit<ServiceRequest, 'id' | 'status' | 'dateSubmitted' | 'statusUpdates'>) => {
    // Firestore onSnapshot handles new requests automatically
  }, []);

  const handleUpdateRequest = useCallback(async (id: string, updates: Partial<ServiceRequest>) => {
    setRequests(prevRequests =>
      prevRequests.map(req => {
        if (req.id === id) {
          const updatedRequest = { ...req, ...updates };
          if (updates.status && updates.status !== req.status) {
            updatedRequest.statusUpdates = [
              ...req.statusUpdates,
              { status: updates.status, timestamp: new Date().toLocaleString(), note: `Status updated to ${updates.status}` }
            ];
          }
          return updatedRequest;
        }
        return req;
      })
    );
    try {
      const updateData: Record<string, unknown> = { updatedAt: new Date() };
      if (updates.status) updateData.status = updates.status;
      if (updates.assignedTo !== undefined) updateData.assignedTo = updates.assignedTo;
      if (updates.statusUpdates) updateData.statusUpdates = updates.statusUpdates;
      await updateDoc(doc(db, 'service_requests', id), updateData);
    } catch (error) {
      console.error('Failed to persist update to Firestore:', error);
    }
  }, []);

  const handleViewDetails = useCallback((id: string) => {
    setSelectedRequestId(id);
    setCurrentView('request-details');
  }, []);

  const handleBackToDashboard = useCallback(() => {
    setSelectedRequestId(null);
    if (currentUser?.role === 'Admin') {
      setCurrentView('admin-dashboard');
    } else if (currentUser?.role === 'Staff' || currentUser?.role === 'Technician') {
      setCurrentView('staff-dashboard');
    } else {
      setCurrentView('student-dashboard');
    }
  }, [currentUser?.role]);

  const studentRequests = useMemo(
    () => requests.filter(req => currentUser && req.studentId === currentUser.id),
    [requests, currentUser?.id]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {authLoading ? (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="inline-block w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      ) : (
        <>
          {currentView === 'landing' && (
            <LandingPage onGetStarted={() => setCurrentView('login')} />
          )}

          {currentView === 'login' && (
            <Login onLogin={handleLogin} />
          )}

          {currentView === 'student-dashboard' && currentUser && (
            <StudentDashboard
              user={currentUser}
              requests={studentRequests}
              onAddRequest={handleAddRequest}
              onViewDetails={handleViewDetails}
              onLogout={handleLogout}
            />
          )}

          {currentView === 'admin-dashboard' && currentUser && (
            <AdminDashboard
              user={currentUser}
              requests={requests}
              onUpdateRequest={handleUpdateRequest}
              onViewDetails={handleViewDetails}
              onLogout={handleLogout}
            />
          )}

          {currentView === 'staff-dashboard' && currentUser && (
            <StaffDashboard
              user={currentUser}
              requests={requests}
              onUpdateRequest={handleUpdateRequest}
              onViewDetails={handleViewDetails}
              onLogout={handleLogout}
            />
          )}

          {currentView === 'request-details' && selectedRequestId && (
            <RequestDetails
              request={requests.find(req => req.id === selectedRequestId)}
              onBack={handleBackToDashboard}
              isAdmin={currentUser?.role === 'Admin'}
              onUpdateRequest={handleUpdateRequest}
            />
          )}
        </>
      )}
    </div>
  );
}
