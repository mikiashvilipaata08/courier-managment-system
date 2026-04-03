import { useState } from 'react';

export const Login = () => {
  const [role, setRole] = useState('User'); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
   
    localStorage.setItem('userRole', role);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('isLoggedIn', 'true');
    
   
    if (role === 'Admin') window.location.href = '/admin';
    else if (role === 'Courier') window.location.href = '/courier';
    else window.location.href = '/user'; 
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-8 uppercase tracking-widest">Courier Management</h1>
      
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Sign in to your account</h2>
        <p className="text-center text-sm text-gray-400 mb-6">
          Or <span className="text-blue-500 cursor-pointer">create a new account</span>
        </p>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Select Role</label>
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border border-gray-200 rounded p-2 text-sm bg-white"
            >
              <option value="User">User</option>
              <option value="Courier">Courier</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Email address</label>
            <input 
              type="email" 
              className="w-full border border-gray-200 rounded p-2 text-sm"
              placeholder="e.g. name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Password</label>
            <input 
              type="password" 
              className="w-full border border-gray-200 rounded p-2 text-sm"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded font-bold hover:bg-blue-600 transition mt-4">
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
};