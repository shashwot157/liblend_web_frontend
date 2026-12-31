"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";
import Field from "./Field";

export default function ForgetPasswordForm() {
  const { register, handleSubmit, formState: { errors } } =
    useForm<ForgetPasswordDto>({ resolver: classValidatorResolver(ForgetPasswordDto) });

  return (
    <form onSubmit={handleSubmit(() => alert("Ready to send to backend"))} noValidate className="space-y-4">
      <h2 className="text-2xl font-bold">Forgot password?</h2>
      <p className="text-sm">Enter your email to reset your password.</p>
      <Field label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <button type="submit" className="w-full rounded-lg bg-[#0B5F57] py-3 font-semibold text-white">Send reset link</button>
      <Link href="/login" className="block text-center text-sm font-semibold text-[#0B5F57]">Back to log in</Link>
    </form>
  );
}