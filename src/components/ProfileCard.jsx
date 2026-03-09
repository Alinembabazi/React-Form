import React from "react";
import {Link} from "react-router-dom";
import { useState } from "react";
 //image,name,role
const ProfileCard=({image,name,role})=>{
  const [nameOne, setNameOne] = useState("");
  const[email, setEmail] = useState("");
  const[phoneNumber, setPhoneNumber] = useState("");

  const submitForm= ((e)=>{
    e.preventDefault();
    console.log("name",nameOne);
    console.log("email",email);
    console.log("phone number",phoneNumber);
  });
return(
     <div className="bg-white shadow-lg rounded-xl p-6 w-80">
      <link to = '/header' />
     <img
       src={image}
       alt="profile"
       className="w-32 h-32 rounded-full mx-auto"
     />
     <h2 className="text-2xl font-bold text-center mt-4">
       {name}
     </h2>
     <p className="text-gray-600 text-center">
       {role}
     </p>
     <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
       View Profile
     </button>


<form onSubmit={submitForm}>
<h1>Registration Form</h1>
<input
 placeholder="Enter your name" 
 type="text" 
 value={nameOne}
 onChange={(e) => setNameOne(e.target.value)}
 />
<input 
placeholder="Enter your email" 
type="email" 
value={email}
onChange={(e) => setEmail(e.target.value)}
/>
<input 
placeholder="Enter your phone number" 
type="text" 
value={phoneNumber}
onChange={(e) => setPhoneNumber(e.target.value)}
/>
<button type="submit">Submit</button>
     </form>

     </div>
)
};





export default ProfileCard