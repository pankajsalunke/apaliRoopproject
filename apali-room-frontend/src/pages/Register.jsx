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
    formState: {errors},
  } = useForm();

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
      navigate("/login");
    }
  }, [registerSuccess, navigate]);

  return (
    <div className="page-wrap flex min-h-[72vh] items-center justify-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="glass-panel w-full max-w-3xl space-y-4 p-6 md:p-8"
      >
        <p className="eyebrow">
          Create Account
        </p>
        <h1 className="text-4xl font-extrabold text-white">Sign Up</h1>

        {error && (
          <p className="rounded-lg border border-rose-400/40 bg-rose-500/15 p-3 text-sm text-rose-200">
            {error.message || error}
          </p>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Full Name
            </label>
            <input
              {...register("fullName", {required: "Full Name is required"})}
              placeholder="Your full name"
              className="premium-input"
            />
            {errors.fullName && (
              <p className="mt-1 text-sm text-rose-300">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Email
            </label>
            <input
              {...register("email", {required: "Email is required"})}
              type="email"
              placeholder="you@example.com"
              className="premium-input"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-rose-300">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Phone
            </label>
            <input
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter valid 10-digit phone number",
                },
              })}
              placeholder="9876543210"
              className="premium-input"
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-rose-300">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Gender
            </label>
            <select
              {...register("gender", {required: "Gender is required"})}
              className="premium-select"
            >
              <option value="">Select Gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
            </select>
            {errors.gender && (
              <p className="mt-1 text-sm text-rose-300">{errors.gender.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Role
            </label>
            <select
              {...register("role", {required: "Role is required"})}
              className="premium-select"
            >
              <option value="">Select Role</option>
              <option value="1">User</option>
              <option value="2">Owner</option>
            </select>
            {errors.role && (
              <p className="mt-1 text-sm text-rose-300">{errors.role.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Password
            </label>
            <input
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters required",
                },
              })}
              type="password"
              placeholder="At least 6 characters"
              className="premium-input"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-rose-300">
                {errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Confirm Password
            </label>
            <input
              {...register("confirmPassword", {
                validate: (value, formValues) =>
                  value === formValues.password || "Passwords do not match",
              })}
              type="password"
              placeholder="Re-enter password"
              className="premium-input"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-rose-300">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>

        <button
          disabled={loading}
          className="btn-secondary mt-2 w-full py-3"
          type="submit"
        >
          {loading ? "Registering..." : "Sign Up"}
        </button>

        <p className="text-sm text-slate-300">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#bfdbfe] transition hover:text-[#eff6ff]"
          >
            Log In
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
