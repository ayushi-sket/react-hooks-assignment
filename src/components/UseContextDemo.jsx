import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function UseContextDemo() {
  const { user, setUser } = useContext(UserContext);

  return (
    <div>
      <h2>useContext Demo</h2>

      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>

      <button
        onClick={() =>
          setUser({
            name: "Ayushi Sharma",
            email: "ayushi123@gmail.com",
            role: "Developer",
          })
        }
      >
        Update User
      </button>
    </div>
  );
}

export default UseContextDemo;
