"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";
import Field from "./Field";

export default function RegisterForm() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<RegisterDto>({ resolver: classValidatorResolver(RegisterDto) });

  function onSubmit() {
    router.push("/dashboard");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <h2 className="text-2xl font-bold">Create your account</h2>
      <Field label="Full name" autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
      <Field label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <Field label="Phone" type="tel" autoComplete="tel" placeholder="+977 98XXXXXXXX" error={errors.phone?.message} {...register("phone")} />
      <Field label="Password" type="password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />
      <Field label="Confirm password" type="password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
      <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-[#0B5F57] py-3 font-semibold text-white disabled:opacity-60">
        Sign up
      </button>
      <p className="text-center text-sm">
        Already a member? <Link href="/login" className="font-semibold text-[#0B5F57]">Log in</Link>
      </p>
    </form>
  );
}