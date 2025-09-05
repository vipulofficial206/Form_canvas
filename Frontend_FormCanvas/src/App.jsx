// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Login from './components/Auth/Loginu';
import Register from './components/Auth/Registeru';
import Dashboard from './components/dashboard/Dashboard';
import FormBuilder from './components/builder/FormBuilder';
import FillForm from './components/filler/FillForm';
import EditForm from './components/editor/EditForm';
import PrivateRoute from './components/auth/PrivateRoute';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import ResponseViewer from './components/viewer/ResponseViewer';


function App() {
  return (
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Private Routes (Authenticated) */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/form/create"
          element={
            <PrivateRoute>
               <DndProvider backend={HTML5Backend}>
                <FormBuilder />
                </DndProvider>
            </PrivateRoute>
          }
        />
        <Route
          path="/form/edit/:id"
          element={
            <PrivateRoute>
              <EditForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/form/response/:id"
          element={
              <ResponseViewer/>
          }
        />

        {/* Public Form Filling */}
        <Route path="/form/fill/:id" element={<FillForm />} />

        {/* 404 Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
  );
}

export default App;
