import React,{useState} from "react";

function ControlledC1() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
    <h1>Controlled Components:</h1>
    <h2>Controlled Form with Multiple Inputs</h2>
    <h3>Login Form: </h3>
      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />

      <input
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Password"
      />
    </>
  );
}
export default ControlledC1;
