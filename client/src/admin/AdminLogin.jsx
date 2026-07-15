import { useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { FiLock } from "react-icons/fi";
import { useAuth } from "../contexts/useAuth";
import { logo } from "../data/siteData";
import { setPageMeta } from "../utils/seo";

const schema = yup.object({
  email: yup.string().email("Enter a valid email.").required("Email is required."),
  password: yup.string().min(6, "Password must be at least 6 characters.").required("Password is required.")
});

export default function AdminLogin() {
  const { login, user, firebaseReady } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const from = location.state?.from?.pathname || "/admin/dashboard";
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({ resolver: yupResolver(schema) });

  useEffect(() => {
    setPageMeta("Admin Login", "VS AGRI TECH admin login.");
  }, []);

  if (user) {
    return <Navigate to={from} replace />;
  }

  const onSubmit = async (values) => {
    setError("");
    try {
      await login(values.email, values.password);
      navigate(from, { replace: true });
    } catch (loginError) {
      setError(loginError.message);
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-agri-field px-4 py-10">
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
        <img src={logo} alt="VS AGRI TECH" className="mx-auto h-28 w-64 object-contain" />
        <div className="mt-6 text-center">
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-md bg-agri-green text-white">
            <FiLock aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-2xl font-black text-agri-ink">Admin Login</h1>
          <p className="mt-2 text-sm text-slate-600">Sign in with Firebase Authentication.</p>
        </div>
        {!firebaseReady ? (
          <p className="mt-5 rounded-md bg-yellow-50 px-4 py-3 text-sm font-bold text-yellow-800">
            Firebase env vars are missing. Add `client/.env` values before admin login.
          </p>
        ) : null}
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-bold text-agri-ink">Email</span>
            <input
              type="email"
              {...register("email")}
              className="focus-ring mt-2 h-12 w-full rounded-md border border-slate-200 px-4 text-sm"
            />
            {errors.email ? <span className="mt-1 block text-xs font-bold text-red-600">{errors.email.message}</span> : null}
          </label>
          <label className="block">
            <span className="text-sm font-bold text-agri-ink">Password</span>
            <input
              type="password"
              {...register("password")}
              className="focus-ring mt-2 h-12 w-full rounded-md border border-slate-200 px-4 text-sm"
            />
            {errors.password ? <span className="mt-1 block text-xs font-bold text-red-600">{errors.password.message}</span> : null}
          </label>
          {error ? <p className="rounded-md bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</p> : null}
          <button
            type="submit"
            disabled={isSubmitting}
            className="focus-ring w-full rounded-md bg-agri-green px-5 py-3 text-sm font-black text-white transition hover:bg-green-700 disabled:opacity-60"
          >
            {isSubmitting ? "Signing in..." : "Login"}
          </button>
        </form>
      </div>
    </section>
  );
}
