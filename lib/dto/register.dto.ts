import { Matches, MinLength, ValidateBy } from "class-validator";
import { ValidEmail } from "./email.rule";

// Passes only when this field equals the password field
const SameAsPassword = () =>
  ValidateBy({
    name: "sameAsPassword",
    validator: {
      validate: (value, args) => value === (args?.object as RegisterDto).password,
      defaultMessage: () => "Passwords do not match",
    },
  });

export class RegisterDto {
  @Matches(/^\s*[A-Za-z][A-Za-z ]*$/, { message: "Enter a valid name" })
  fullName!: string;

  @ValidEmail()
  email!: string;

  @Matches(/^\+?( *[0-9]){10,13} *$/, { message: "Enter a valid phone number" })
  phone!: string;

  @MinLength(6, { message: "Password must be at least 6 characters" })
  password!: string;

  @SameAsPassword()
  confirmPassword!: string;
}