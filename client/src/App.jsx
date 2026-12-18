import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const [showRegister, setShowRegister] = useState(false);

  if (!user) {
    return showRegister ? (
      <Register
        onLogin={setUser}
        onSwitch={() => setShowRegister(false)}
      />
    ) : (
      <Login
        onLogin={setUser}
        onSwitch={() => setShowRegister(true)}
      />
    );
  }

  return (
    <Dashboard
      user={user}
      onLogout={() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
      }}
    />
  );
}

export default App;