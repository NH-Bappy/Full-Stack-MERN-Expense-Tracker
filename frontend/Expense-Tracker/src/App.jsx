import React from 'react'

import {
  BrowserRouter as Router, // Main wrapper that enables routing in your app
  Routes,                  // Container for all your Route components
  Route,                   // Defines a single route (path + element)
  Navigate,                // Used for redirects
} from "react-router-dom";
import Income from './pages/Dashboard/Income';
import Login from './pages/auth/Login';
import SingUp from './pages/auth/SingUp';
import Home from './pages/Dashboard/Home';
import Expense from './pages/Dashboard/Expense';




const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Root />} />
          <Route path="/login" exact element={<Login />} />
          <Route path='/singUp' exact element={<SingUp />} />
          <Route path='/dashboard' exact element={<Home />}/>
          <Route path='/income' exact element={<Income />}/>
          <Route path='/expense' exact element={<Expense />}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App


const Root = () => {
  // check if token is exists in localStorage
  const isAuthenticated = !!localStorage.getItem("token");
  /**const isAuthenticated = !!localStorage.getItem("token");
localStorage.getItem("token") checks if there is a saved token in the browser’s local storage.
The !! (double exclamation) converts the result into a boolean:
If the token exists → true
If not → false
So this line means:
“Check whether the user is logged in or not based on if a token exists.” */

  //Redirect to dashboard if authenticated , otherwise to login
  return isAuthenticated ? (<Navigate to="/dashboard" />) : (<Navigate to="/login"/>);
  /**return isAuthenticated ? (<Navigate to="/dashboard" />) : (<Navigate to="/login"/>);
This is a ternary operator:
If isAuthenticated is true, navigate to /dashboard
Otherwise, navigate to /login
<Navigate /> is a component from react-router-dom used to redirect the user to another route. */
};