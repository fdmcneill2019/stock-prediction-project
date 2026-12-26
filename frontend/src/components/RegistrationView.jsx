import { useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

const RegistrationView = () => {
  // Form data
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [wasSuccessful, setWasSuccessful] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegistration = async (e) => {
    // Prevent page refresh
    e.preventDefault();
    setIsLoading(true);

    // Create DTO
    const UserData = {
      username,
      email,
      password,
    };

    try {
      // Invoke registration API endpoint; deliver DTO
      const res = await axios.post(
        "http://localhost:8000/api/v1/register/",
        UserData,
      );

      // Print response and success messages to console
      console.log("response.data==>", res.data);
      console.log("Registration successful.");
      setErrors({});
      setWasSuccessful(true);
    } catch (error) {
      // Retrieve and store response errors
      setErrors(error.response.data);
      console.error("Registration error:", error.response.data);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 bg-light-dark p-5 rounded">
            <h3 className="text-light text-left mb-4">Create an account</h3>
            <form onSubmit={handleRegistration}>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Username"
                  onChange={(e) => setUsername(e.target.value)}
                  value={username}
                />
                <small>
                  {errors.username && (
                    <div className="text-danger mt-2">{errors.username}</div>
                  )}
                </small>
              </div>

              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                />
                <small>
                  {errors.email && (
                    <div className="text-danger mt-2">{errors.email}</div>
                  )}
                </small>
              </div>

              <div className="mb-4">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password (min 8 characters)"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                />
                <small>
                  {errors.password && (
                    <div className="text-danger mt-2">{errors.password}</div>
                  )}
                </small>
              </div>
              {wasSuccessful && (
                <div className="alert alert-success">
                  Congratulations, your account was successfully created!
                </div>
              )}
              {isLoading ? (
                <button
                  type="submit"
                  className="btn btn-info d-block ms-auto"
                  disabled
                >
                  {" "}
                  <FontAwesomeIcon icon={faSpinner} spin />
                  Please wait...
                </button>
              ) : (
                <button type="submit" className="btn btn-info d-block ms-auto">
                  Register
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegistrationView;
