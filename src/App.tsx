import React from 'react';
import SignUp from './components/SignUp';
import Login from './components/Login';
import ConfirmEmail from './components/ConfirmEmail';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import Profile from './components/Profile';
import CommunityList from './components/CommunityList';

const App: React.FC = () => {
  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Discussify Frontend</h2>
      <SignUp />
      <Login />
      <Profile />
      <CommunityList />
    </div>
  );
};

export default App;