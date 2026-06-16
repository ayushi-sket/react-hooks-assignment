import { UserProvider } from "./context/UserContext";
import UseContextDemo from "./components/UseContextDemo";
import UseRefDemo from "./components/UseRefDemo";
import UseMemoDemo from "./components/UseMemoDemo";
import UseCallbackDemo from "./components/UseCallbackDemo";

function App() {
  return (
    <UserProvider>
      <h1>React Hooks Assignment</h1>

      <UseContextDemo />

      <hr />

      <UseRefDemo />

      <hr />

      <UseMemoDemo />

      <hr />

      <UseCallbackDemo />
    </UserProvider>
  );
}

export default App;
