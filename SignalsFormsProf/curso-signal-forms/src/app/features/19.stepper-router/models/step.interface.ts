import { StepFormKeys } from "./step-form-keys.enum";
import { StepKeys } from "./step-keys.enum";

export interface Step {
  key: StepKeys;
  label: string;
  path: string;
  formKey: StepFormKeys;
}
