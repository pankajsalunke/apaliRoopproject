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
      navigate("/rooms");
    }
  }, [user, navigate]);

  return (
    <div className="page-wrap flex min-h-[72vh] items-center justify-center">
      <section className="glass-panel w-full max-w-xl p-7 md:p-9">
        <p className="eyebrow">
          Welcome Back
        </p>
        <h1 className="mt-2 text-4xl font-extrabold text-white">Log In</h1>
        <p className="mt-2 text-sm text-slate-400">
          Access your room dashboard and continue where you left off.
        </p>

        {error && (
          <p className="mt-4 rounded-lg border border-rose-400/40 bg-rose-500/15 p-3 text-sm text-rose-200">
            {error.message || error}
          </p>
        )}

        <form
          className="mt-6 space-y-4"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email", {required: "Email is required"})}
              className="premium-input"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-rose-300">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", {required: "Password is required"})}
              className="premium-input"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-rose-300">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="btn-primary mt-2 w-full py-3"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-300">
          No account?{" "}
          <Link
            to="/register"
            className="font-semibold text-[#bfdbfe] transition hover:text-[#eff6ff]"
          >
            Create one
          </Link>
        </p>
      </section>
    </div>
  );
}

export default Login;
