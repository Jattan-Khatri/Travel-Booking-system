import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../../context/authContext";
import { useNavigate } from "react-router-dom";
import InputField from "./InputField";
import InputErrors from "./InputErrors";
import Loading from "../../components/StatesShowing.jsx/Loading";
import { loginUser, registerUser } from "../../api/authApi";
import ButtonEffect from "./ButtonEffect";
import ButtonSubmit from "./ButtonSubmit";
import StateMessage from "../../components/StatesShowing.jsx/StateMessage";
import { getErrorMessage } from "../../utils/getErrorMessage";

const RegisterForm = ({ setAccountToggle }) => {
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm();

  const { currUser, setCurrUser, loginStatus } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [errorMessage, setErrorMessage] = useState(null);
  const formRegister = async (data) => {
    try {
      setLoading(true);
      const response = await registerUser(data);
      //   reset();
      console.log("Create Success");
      console.log(response);
      setCurrUser(response.data.data);

      setErrorMessage(null);
      navigate("/");
    } catch (error) {
      console.log(error);
      setErrorMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex-1 space-y-9 rounded-lg bg-white border border-athens-gray p-9">
      {/* display header*/}

      <h1 className="text-blue-zodiac capitalize  text-3xl font-bold">
        Create Account
      </h1>
      {!loading && errorMessage && (
        <StateMessage text={errorMessage} properties={"text-red-400 "} />
      )}
      <div className="relative space-y-4">
        <form onSubmit={handleSubmit(formRegister)} className="space-y-5">
          <div>
            <InputField
              labelText={"Username"}
              labelFor={"username"}
              message={"username is required"}
              type={"text"}
              register={register}
              errors={errors}
            />
            <InputErrors labelFor={"username"} errors={errors} />
          </div>
          <div>
            <InputField
              labelText={"Email"}
              labelFor={"email"}
              message={"email is required"}
              type={"text"}
              register={register}
              errors={errors}
            />
            <InputErrors labelFor={"email"} errors={errors} />
          </div>
          <div>
            <InputField
              labelText={"Full Name"}
              labelFor={"fullname"}
              message={"fullname is required"}
              type={"text"}
              register={register}
              errors={errors}
            />
            <InputErrors labelFor={"fullname"} errors={errors} />
          </div>
          <div>
            <InputField
              labelText={"Password"}
              labelFor={"password"}
              message={"Password is required"}
              type={"password"}
              register={register}
              errors={errors}
            />
            <InputErrors labelFor={"password"} errors={errors} />
          </div>
          <ButtonSubmit value={"Register"} loading={loading} />
        </form>
        <ButtonEffect
          message={"Already have an Account?"}
          action={"Login Now"}
          status={true}
          setAccountToggle={setAccountToggle}
        />
      </div>
    </div>
  );
};

export default RegisterForm;
