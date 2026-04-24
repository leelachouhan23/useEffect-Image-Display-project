import  { useState, useEffect } from "react";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchUser = async () => {
    setLoading(true);
    setError(false);
    setUser(null);

    try {
      const res = await fetch("https://randomuser.me/api/");

      if (!res.ok) {
        throw new Error("Failed");
      }

      const data = await res.json();
      setUser(data.results[0]); // ✅ correct
    } catch (Error) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      
      {/* Loading */}
      {loading && (
        <div>
          <div className="image-skeleton"></div>
          <div className="text-skeleton"></div>
        </div>
      )}

      {/* Error */}
      {error && <p>Something went wrong</p>}

      {/* Success */}
      {user && !loading && !error && (
        <div>
          <img
            src={user.picture.large}
            alt="user"
            style={{ borderRadius: "50%" }}
          />
          <h2>
            {user.name.first} {user.name.last}
          </h2>
        </div>
      )}

      {/* Button */}
      <button onClick={fetchUser} disabled={loading}>
        Fetch New User
      </button>
    </div>
  );
}

export default App;