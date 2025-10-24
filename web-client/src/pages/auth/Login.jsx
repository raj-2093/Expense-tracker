import React, { useState } from "react";
import AuthLayout from "../../layouts/AuthLayout";
import InputField from "../../components/input/InputField";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/auth/AuthProvider";
import { areLoginFieldsValid } from "../../utils/validations";

export default function Login() {
  const { loginUserWithEmailAndPassword, user } = useAuth();

  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  });

  const onChange = (e, stateKey) => {
    console.log(`rj_ onChange > statekey - ${stateKey}`);
    setFormValues((val) => {
      let obj = { ...val };
      obj[stateKey] = e.target.value;
      return obj;
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();

    loginUserWithEmailAndPassword(formValues.email, formValues.password).then((res) => {
        console.log(`rj_ res -> ${res} ${JSON.stringify(user)}`);
      }).catch((err) => console.log(`rj_ Login.jsx > onsubmit > err ${err}`));
  };

  return (
    <AuthLayout>
      <div className="login-form w-full grow flex flex-col items-stretch gap-7 pt-10">
        <div className="form-header flex flex-col gap-2 items-center">
          <h2 className="text-text text-5xl">Login {user?.fullname}</h2>
          <h5 className="text-text-muted text-md">Welcome back !!</h5>
        </div>
        <div className="form-wrapper">
          <form
            className="fields-wrapper flex flex-col items-center gap-4 pl-5 pr-5"
            onSubmit={onSubmit}
          >
            <InputField
              type={"email"}
              required={true}
              placeholder={"Email"}
              onChange={(e) => {
                onChange(e, "email");
              }}
            />

            <InputField
              type={"password"}
              required={true}
              placeholder={"Password"}
              onChange={(e) => {
                onChange(e, "password");
              }}
            />

            <button className="btn-primary mt-3">
              Login
            </button>
          </form>
        </div>

        <div className="signup-cta pl-8">
          <p>
            Don't have an account ?{" "}
            <Link to={"/signup"} className="hover:underline text-blue-500">
              Signup Here
            </Link>
            👉
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
