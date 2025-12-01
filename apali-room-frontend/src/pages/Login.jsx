import React, {useEffect} from "react";
import {useForm} from "react-hook-form";
import {Link, useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {loginUser} from "../features/auth/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {loading, error, user} = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm();

  const onSubmit = (data) => {
    dispatch(loginUser(data));
  };

  useEffect(() => {
    if (user) {
      alert("Login Successful!");
      navigate("/rooms");
    }
  }, [user]);

  return (
    <div className="mx-auto flex min-h-screen w-full items-center justify-center bg-[#111526] text-white">
      <section className="flex w-120 flex-col space-y-8">
        <h1 className="text-center text-4xl font-medium">Log In</h1>

        {error && (
          <p className="text-red-400 text-center">{error.message || error}</p>
        )}

        {/* Email */}
        <div>
          <input
            type="text"
            placeholder="Email"
            {...register("email", {required: "Email is required"})}
            className="w-full border-b-2 bg-transparent outline-none"
          />
          {errors.email && (
            <p className="text-red-400">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <input
            type="password"
            placeholder="Password"
            {...register("password", {required: "Password is required"})}
            className="w-full border-b-2 bg-transparent outline-none"
          />
          {errors.password && (
            <p className="text-red-400">{errors.password.message}</p>
          )}
        </div>

        <button
          onClick={handleSubmit(onSubmit)}
          className="bg-indigo-600 py-2 rounded-sm"
          disabled={loading}
        >
          {loading ? "Logging in..." : "LOG IN"}
        </button>

        <p className="text-center">
          No account?{" "}
          <Link
            to="/register"
            className="text-indigo-500 underline"
          >
            Create One
          </Link>
        </p>
      </section>
    </div>
  );
}

export default Login;
