import { useState } from "react";

function Form() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [userError, setUserError] = useState("");
  const [passError, setPassError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setUserError("");
    setPassError("");

    let valid = true;

    // Username validation
    if (username.trim() === "") {
      setUserError("Username is required");
      valid = false;
    }

    // Password validation
    if (password.trim() === "") {
      setPassError("Password is required");
      valid = false;
    } else if (password.length < 6) {
      setPassError("Password must be minimum 6 letters");
      valid = false;
    }

    // Success
    if (valid) {
      alert("Registration Successfully");

      setUsername("");
      setPassword("");
    }
  };

  return (
    <>
      <h1>Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <p>{userError}</p>
        </div>

        <br />

        <div>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <p>{passError}</p>
        </div>

        <br />

        <button type="submit">Register</button>
      </form>
    </>
  );
}

export default Form;