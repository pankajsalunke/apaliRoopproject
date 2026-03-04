import {BrowserRouter, Routes, Route} from "react-router-dom";
import Rooms from "./pages/Rooms";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Home from "./component/Home";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer.jsx";
import {useDispatch} from "react-redux";
import {useEffect} from "react";
import {restoreUser} from "./features/auth/authSlice.js";
import RoomDetails from "./pages/RoomDetails.jsx";
import Vacancy from "./component/Vacancy.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import HandleRequests from "./pages/HandleRequests.jsx";
import SeekerRequests from "./pages/SeekerRequests.jsx";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");

      if (token && user) {
        dispatch(restoreUser({token, user: JSON.parse(user)}));
      }
    } catch (err) {
      console.error("Failed to restore user:", err);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }, [dispatch]);

  // return (
  //   <BrowserRouter>
  //     <Navbar />

  //     <Routes>
  //       <Route
  //         path="/login"
  //         element={<Login />}
  //       />
  //       <Route
  //         path="/register"
  //         element={<Register />}
  //       />

  //       <Route
  //         path="/"
  //         element={<Home />}
  //       />

  //       <Route
  //         path="/about"
  //         element={<About />}
  //       />

  //       <Route
  //         path="/services"
  //         element={<Services />}
  //       />

  //       <Route
  //         path="/rooms"
  //         element={<Rooms />}
  //       />

  //       <Route
  //         path="/rooms/:id"
  //         element={<RoomDetails />}
  //       />

  //       <Route
  //         path="/create-vacancy"
  //         element={<Vacancy />}
  //       />

  //       <Route
  //         path="/profile"
  //         element={<ProfilePage />}
  //       />

  //       <Route
  //         path="/requests"
  //         element={<HandleRequests />}
  //       />

  //       <Route
  //         path="/my-requests"
  //         element={<SeekerRequests />}
  //       />
  //     </Routes>

  //     <Footer />
  //   </BrowserRouter>
  // );

  return (
    <BrowserRouter>
      <div className="app-shell flex min-h-screen flex-col">
        <div className="ambient-orb one" />
        <div className="ambient-orb two" />

        <Navbar />

        <main className="grow fade-up">
          <Routes>
            <Route
              path="/login"
              element={<Login />}
            />
            <Route
              path="/register"
              element={<Register />}
            />
            <Route
              path="/"
              element={<Home />}
            />
            <Route
              path="/about"
              element={<About />}
            />
            <Route
              path="/services"
              element={<Services />}
            />
            <Route
              path="/rooms"
              element={<Rooms />}
            />
            <Route
              path="/rooms/:id"
              element={<RoomDetails />}
            />
            <Route
              path="/create-vacancy"
              element={<Vacancy />}
            />
            <Route
              path="/profile"
              element={<ProfilePage />}
            />
            <Route
              path="/requests"
              element={<HandleRequests />}
            />
            <Route
              path="/my-requests"
              element={<SeekerRequests />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
