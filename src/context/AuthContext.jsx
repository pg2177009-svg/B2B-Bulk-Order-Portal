import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

// Mock buyer accounts
const MOCK_BUYERS = [
  { id: 'b001', name: 'Grand Hyatt Hotel', email: 'purchase@grandhyatt.com', password: 'hotel123', type: 'Hotel', gst: '36AABCH1234A1Z5', phone: '9876543210', address: 'Banjara Hills, Hyderabad' },
  { id: 'b002', name: 'Aurora X NIAT College', email: 'admin@aurora.edu', password: 'school123', type: 'School/College', gst: '36AAAAU5678B1Z2', phone: '9123456789', address: 'Kompally, Hyderabad' },
  { id: 'b003', name: 'Care Hospitals', email: 'stores@carehospitals.in', password: 'hospital123', type: 'Hospital', gst: '36AABCC9012C1Z9', phone: '9988776655', address: 'Banjara Hills, Hyderabad' },
  { id: 'b004', name: 'TechSpace Office Park', email: 'admin@techspace.in', password: 'office123', type: 'Office', gst: '36AAACT3456D1Z6', phone: '9871234560', address: 'HITEC City, Hyderabad' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('gm_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (email, password) => {
    const found = MOCK_BUYERS.find(b => b.email === email && b.password === password);
    if (!found) return { success: false, message: 'Invalid email or password.' };
    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    localStorage.setItem('gm_user', JSON.stringify(safeUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('gm_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
