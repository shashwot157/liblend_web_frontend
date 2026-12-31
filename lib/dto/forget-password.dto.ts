import { ValidEmail } from "./email.rule";

export class ForgetPasswordDto {
  @ValidEmail()
  email!: string;
}