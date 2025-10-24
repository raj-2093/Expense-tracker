import React, { useState } from "react";
import AuthLayout from "../../layouts/AuthLayout";
import InputField from "../../components/input/InputField";
import { Link } from "react-router-dom";

export default function Signup() {
  const [formValues, setFormValues] = useState({
    email: "", password: ""
  })

  const onChange = (e, stateKey) => {
    console.log(`rj_ onChange > statekey - ${stateKey}`)
    setFormValues((val) => {
      let obj = {...val};
      obj[stateKey] = e.target.value;
      return obj;
    })
  }

  const onSubmit = (e) => {
    e.preventDefault();
  }

  return (
    <AuthLayout>
      <div className="login-form w-full grow flex flex-col items-stretch gap-7 pt-10">
        <div className="form-header flex flex-col gap-2 items-center">
          <h2 className="text-text text-5xl">Sign Up</h2>
          <h5 className="text-text-muted text-md">Let's get started</h5>
        </div>
        <div className="form-wrapper">
          <form className="fields-wrapper flex flex-col items-center gap-4 pl-5 pr-5" onSubmit={onSubmit}>
            <InputField type={"text"} placeholder={"Full Name"} onChange={(e) => {onChange(e, "fullname")}} />
            <InputField type={"email"} placeholder={"Email"} onChange={(e) => {onChange(e, "email")}} />
            <InputField type={"password"} placeholder={"Password"} onChange={(e) => {onChange(e, "password")}} />
            <button className="btn-primary mt-3">Create an account</button>
          </form>
        </div>
        <div className="signup-link pl-8">
          <p>Already have an account ? <Link to={"/login"} className="hover:underline text-blue-500">Login Here</Link>👉</p>
        </div>
      </div>
    </AuthLayout>
  );
}
