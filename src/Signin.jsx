import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./Signin.css";

function Signin() {

const form = useRef();

const sendEmail = (e) => {
e.preventDefault();

emailjs.sendForm(
'service_exvn5ht',
'template_ytqu0n8',
form.current,
'KPZYf3RgjT5IgGqtI'
)
.then((result) => {
alert("Signin details sent successfully");
})
.catch((error) => {
alert("Error sending mail");
});

e.target.reset();
};

return (
<div className="signin-container">

<h2>SIGN IN</h2>

<form ref={form} onSubmit={sendEmail} className="signin-form">

<input 
type="name"
name="user_name"
placeholder="Enter your name"
required
 />

<input
type="email"
name="user_email"
placeholder="Enter your email"
required
/>

<input
type="password"
name="user_password"
placeholder="Enter password"
required
/>

<button type="submit">Sign In</button>

</form>

</div>
);
}

export default Signin;