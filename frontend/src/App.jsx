import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import {HomePage} from "./pages/HomePage";
import SignupPage from "./pages/SignupPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import { LogoutPage } from "./pages/LogoutPage.jsx";
import { SettingPage } from "./pages/SettingPage.jsx";
import  ProfilePage  from "./pages/ProfilePage.jsx";
import { useEffect } from "react";
import {useAuthStore} from "./store/useAuthStore.js";
import {Loader} from "lucide-react";
import { Toaster } from "react-hot-toast";
const App = () => {

  const {authUser, checkAuth, isCheckingAuth} = useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [checkAuth]);

  console.log(authUser);

  if(isCheckingAuth && !authUser) return (
  // if(true) return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
  );



    return (

      <div>
      <Navbar />

      <Routes>
        <Route path="/" element={authUser ? <HomePage /> : <Navigate to="/login" />} />
        {/* <Route path="/" element={<HomePage />} /> */}
        <Route path="/signup" element={!authUser ? <SignupPage /> : <Navigate to="/" />} />
        <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
        <Route path="/logout" element={<LogoutPage />} />
        {/* <Route path="/setting" element={authUser ? <SettingPage /> : <Navigate to="/login" />} /> */}
        <Route path="/setting" element={<SettingPage />} />
        <Route path="/profile" element={<ProfilePage />} />

      </Routes>

      


      <Toaster />
    </div>
  )
};
export default App;