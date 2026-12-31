import { Matches } from "class-validator";

export const ValidEmail = () => Matches(/^[^@\s]+@[^@\s]+\.[^@\s]+$/, { message: "Enter a valid email" });