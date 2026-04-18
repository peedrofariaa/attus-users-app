import { AbstractControl, ValidationErrors } from '@angular/forms';

export function cpfValidator(control: AbstractControl): ValidationErrors | null {
  const cpf = control.value?.replace(/\D/g, '') ?? '';

  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
    return { cpfInvalido: true };
  }

  const calcDigit = (slice: string) => {
    const sum = slice
      .split('')
      .reduce((acc, d, i) => acc + Number(d) * (slice.length + 1 - i), 0);
    const rest = (sum * 10) % 11;
    return rest >= 10 ? 0 : rest;
  };

  const d1 = calcDigit(cpf.slice(0, 9));
  const d2 = calcDigit(cpf.slice(0, 10));

  return d1 === Number(cpf[9]) && d2 === Number(cpf[10])
    ? null
    : { cpfInvalido: true };
}