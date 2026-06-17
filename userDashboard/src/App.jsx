import {
  useState,
  useEffect,
  useMemo,
  lazy,
  Suspense,
} from "react";

import "./App.css";

import SearchBar from "./components/SearchBar";
import Loading from "./components/Loading";

import { UserContext } from "./context/UserContext";

import withLoading from "./hoc/withLoading";

const UserCard = lazy(() =>
  import("./components/UserCard")
);

function App() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  const UserList = ({ users }) => (
    <div className="grid">
      <Suspense fallback={<Loading />}>
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </Suspense>
    </div>
  );

  const UserListWithLoading = withLoading(UserList);

  return (
    <UserContext.Provider value={{ users }}>
      <div className="container">
        <h1>User Directory</h1>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {error && (
          <h2 className="error">
            Error: {error}
          </h2>
        )}

        <UserListWithLoading
          loading={loading}
          users={filteredUsers}
        />
      </div>
    </UserContext.Provider>
  );
}

export default App;