import React, {useEffect} from "react";
import {useForm} from "react-hook-form";
import {Link, useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {registerUser} from "../features/auth/authSlice";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {loading, error, registerSuccess} = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    watch,
    formState: {errors},
  } = useForm();

  const password = watch("password");

  const onSubmit = (data) => {
    const finalData = {
      fullName: data.fullName,
      email: data.email,
      password: data.password,
      phone: data.phone,
      gender: data.gender,
      role: {roleId: Number(data.role)},
    };

    dispatch(registerUser(finalData));
  };

  useEffect(() => {
    if (registerSuccess) {
      alert("Registration Successful!");
      navigate("/login");
    }
  }, [registerSuccess]);

  return (
    <div className="bg-[#200052] min-h-screen flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex rounded-[35px] mx-auto p-5 flex-col items-center gap-4 bg-[#270082] w-[700px]"
      >
        <h1 className="pt-2 py-2 text-white text-6xl font-bold tracking-widest">
          Sign up
        </h1>

        {error && <p className="text-red-400">{error}</p>}

        {/* FULL NAME */}
        <div className="flex flex-col gap-2 w-full">
          <label className="text-white text-[20px] font-medium">
            Full Name
          </label>
          <input
            {...register("fullName", {required: "Full Name is required"})}
            placeholder="Pankaj Salunke"
            className="w-full text-white bg-[#270082] py-2 px-6 text-xl rounded-[30px] border-[3px] border-[#7A0BC0]"
          />
          {errors.fullName && (
            <p className="text-red-400">{errors.fullName.message}</p>
          )}
        </div>

        {/* EMAIL */}
        <div className="flex flex-col gap-2 w-full">
          <label className="text-white text-[20px] font-medium">Email</label>
          <input
            {...register("email", {required: "Email is required"})}
            placeholder="p@p.com"
            type="email"
            className="w-full text-white bg-[#270082] py-2 px-8 text-xl rounded-[50px] border-[3px] border-[#7A0BC0]"
          />
          {errors.email && (
            <p className="text-red-400">{errors.email.message}</p>
          )}
        </div>

        {/* PHONE */}
        <div className="flex flex-col gap-2 w-full">
          <label className="text-white text-[20px] font-medium">Phone</label>
          <input
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Enter valid 10-digit phone number",
              },
            })}
            placeholder="9876543210"
            className="w-full text-white bg-[#270082] py-2 px-8 text-xl rounded-[50px] border-[3px] border-[#7A0BC0]"
          />
          {errors.phone && (
            <p className="text-red-400">{errors.phone.message}</p>
          )}
        </div>

        {/* GENDER */}
        <div className="flex flex-col gap-2 w-full">
          <label className="text-white text-[20px] font-medium">Gender</label>
          <select
            {...register("gender", {required: "Gender is required"})}
            className="w-full text-white bg-[#270082] py-2 px-8 text-xl rounded-[50px] border-[3px] border-[#7A0BC0]"
          >
            <option value="">Select Gender</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
          </select>
          {errors.gender && (
            <p className="text-red-400">{errors.gender.message}</p>
          )}
        </div>

        {/* ROLE */}
        <div className="flex flex-col gap-2 w-full">
          <label className="text-white text-[20px] font-medium">
            Select Role
          </label>
          <select
            {...register("role", {required: "Role is required"})}
            className="w-full text-white bg-[#270082] py-2 px-8 text-xl rounded-[50px] border-[3px] border-[#7A0BC0]"
          >
            <option value="">Select Role</option>
            <option value="1">USER</option>
            <option value="2">OWNER</option>
          </select>
          {errors.role && <p className="text-red-400">{errors.role.message}</p>}
        </div>

        {/* PASSWORD */}
        <div className="flex flex-col gap-2 w-full">
          <label className="text-white text-[20px] font-medium">Password</label>
          <input
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Minimum 6 characters required",
              },
            })}
            placeholder="********"
            type="password"
            className="w-full text-white bg-[#270082] py-2 px-8 text-xl rounded-[50px] border-[3px] border-[#7A0BC0]"
          />
          {errors.password && (
            <p className="text-red-400">{errors.password.message}</p>
          )}
        </div>

        <button
          disabled={loading}
          className="w-[300px] h-[62px] bg-linear-to-r from-[#7a0bc0] to-[#fa58b6] rounded-[10px] text-white text-[32px] font-bold shadow-lg"
        >
          {loading ? "Registering..." : "Sign up"}
        </button>

        <span className="text-white text-[15px] font-medium pb-3">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#fa58b6] underline"
          >
            Login
          </Link>
        </span>
      </form>
    </div>
  );
};

export default Register;
