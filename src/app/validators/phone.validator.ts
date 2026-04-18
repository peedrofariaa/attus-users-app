import { AbstractControl, ValidationErrors } from '@angular/forms';

export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const phone = control.value?.replace(/\D/g, '') ?? '';
  const valid = phone.length === 10 || phone.length === 11;
  return valid ? null : { telefoneInvalido: true };
}