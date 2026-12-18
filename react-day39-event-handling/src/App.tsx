import { useState } from 'react'

import './App.css'

export default function App() {
  const [name, setName] = useState("")
  const[email,setEmail]=useState("")
  const[phone,setPhone]=useState("")
  const [nameError, setNameError] = useState("")
  const [emailError,setEmailError] = useState("")
  const [phoneError,setPhoneError] = useState("")
  const [genderError,setGenderError] = useState("")
  const [courseError,setCourseError] = useState("")
  const [gender, setGender] = useState("");
  const [course, setCourse] = useState("");
  const [success, setSuccess] = useState("");

  function handleRegister(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setNameError("");
  setEmailError("");
  setPhoneError("");
  setGenderError("");
setCourseError("");
  setSuccess("")
  if (name.trim() === "") {
    setNameError("Please enter your name");
    return;
  }
  if(!/^[A-Za-z ]+$/.test(name)){
    setNameError("Please enter valid name");
    return;
  }
  if(!/^[0-9]{10}$/.test(phone)){
    setPhoneError("Please enter valid phone number");
    return;
  }

  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    setEmailError("Please enter valid email");
    return;
  }
  if (gender === "") {
    setGenderError("Please select your gender");
    return;
  }

  if (course === "") {
    setCourseError("Please select a course");
    return;
  }
  console.log(name);
  console.log(email);
  console.log(phone);
  setSuccess("Registration successful!");
  setName("");
  setEmail("");
  setPhone("");
  setGender("");
  setCourse("")
}
  
  return(
    <>
    <form onSubmit={handleRegister}>
      <input type="text"
      placeholder="Enter your name"
      value={name}
      onChange={(event)=>setName(event.target.value)}
      />
      {nameError && <p>{nameError}</p>}
      <input type="email"
      placeholder="Enter your email"
      value={email}
      onChange={(event)=>setEmail(event.target.value)}
      />
      {emailError && <p>{emailError}</p>}
      <input type="tel"
      placeholder="Enter your Phone number"
      value={phone}
      onChange={(event)=>setPhone(event.target.value)}
      />
      {phoneError && <p>{phoneError}</p>}
      <label>
        <input type="radio"
        value="Male"
        checked={gender==="Male"}
        onChange={(event)=>setGender(event.target.value)}
        /> 
        Male
      </label>
      <label>
        <input type="radio"
        value="Female"
        checked={gender==="Female"}
        onChange={(event)=>setGender(event.target.value)}
        />
        Female
      </label>
      {genderError && <p>{genderError}</p>}
      <select value={course} onChange={(event) => setCourse(event.target.value)}>
        <option value="">Select a course</option>
        <option value="React">React</option>
        <option value="Python">Python</option>
        <option value="Java">Java</option>
    </select>
    {courseError && <p>{courseError}</p>}
    <button type="submit">
      Register
    </button>
    </form>
    
    {success && <p>{success}</p>}
    </>
  );

}