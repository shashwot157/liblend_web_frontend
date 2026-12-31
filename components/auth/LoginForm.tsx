"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";
import Field from "./Field";

export default function LoginForm() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<LoginDto>({ resolver: classValidatorResolver(LoginDto) });

  function onSubmit() {
    router.push("/dashboard");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <h2 className="text-2xl font-bold">Welcome back</h2>
      <Field label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <Field label="Password" type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />
      <Link href="/forget-password" className="block text-right text-sm font-semibold text-[#0B5F57]">Forgot password?</Link>
      <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-[#0B5F57] py-3 font-semibold text-white disabled:opacity-60">
        Log in
      </button>
      <p className="text-center text-sm">
        New here? <Link href="/register" className="font-semibold text-[#0B5F57]">Sign up</Link>
      </p>
    </form>
  );
}