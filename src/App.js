import { Route, Routes } from 'react-router-dom';
import './App.css';
import { AuctionManagement } from './pages/AdminApp';
import { AddAuctionForm } from './pages/AddAuctionApp';
import { AdminAuctionView } from './pages/ViewAuctionApp';
import DetailsApp from './pages/DetailsApp';
import HomeApp from './pages/HomeApp';
import { AuthProvider, useFirebaseApp } from 'reactfire';
import { getAuth } from 'firebase/auth';
import { AuthContextApp } from './contexts/AuthContextApp';

function App() {
  const firestoreInstance = getAuth(useFirebaseApp());
  return (
    <>
      <AuthProvider sdk={firestoreInstance}>
        <AuthContextApp>
          <Routes>
            <Route exact path='/' element={<HomeApp />} />
            <Route exact path='/admin' element={<AuctionManagement />} />
            <Route exact path='/admin/register' element={<AddAuctionForm />} />
            <Route exact path='/admin/view/:id' element={<AdminAuctionView />} />
            <Route exact path='/home' element={<HomeApp />} />
            <Route exact path='subasta/:id' element={<DetailsApp />} />
          </Routes>
        </AuthContextApp>
      </AuthProvider>
    </>
  );
}

export default App;
