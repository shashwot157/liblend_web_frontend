import { MinLength } from "class-validator";
import { ValidEmail } from "./email.rule";

export class LoginDto {
  @ValidEmail()
  email!: string;

  @MinLength(6, { message: "Password must be at least 6 characters" })
  password!: string;
}