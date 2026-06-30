import { useState } from "react";

function Register() {
    const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
const handleRegister = () => {

  if (
    fullName === "" ||
    email === "" ||
    password === "" ||
    confirmPassword === ""
  ) {
    alert("Please fill all fields.");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  alert("Registration Successful 🎉");

  console.log({
    fullName,
    email,
    password,
  });
};
  
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="bg-slate-900 p-8 rounded-2xl w-[450px] shadow-xl">

        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Create Account 🚀
        </h1>
<input
  type="text"
  placeholder="Full Name"
  value={fullName}
  onChange={(e) => setFullName(e.target.value)}
  className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white outline-none"
/>

        <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full p-3 mb-4 rounded-lg bg-slate-800 text-white outline-none"
/>

        <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full p-3 mb-6 rounded-lg bg-slate-800 text-white outline-none"
/>
<input
  type="password"
  placeholder="Confirm Password"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
  className="w-full p-3 mb-6 rounded-lg bg-slate-800 text-white outline-none"
/>


        <button
  onClick={handleRegister}
  className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg"
>
  Create Account
</button>

      </div>
    </div>
  );
}

export default Register;