import { Component, EventEmitter, Inject, Input, OnInit, Optional, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { User } from '../../models/user.model';
import { cpfValidator } from '../../validators/cpf.validator';
import { phoneValidator } from '../../validators/phone.validator';

@Component({
  selector: 'app-user-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  template: `
    <div class="modal-inner">
      <h2 class="modal-title">{{ user ? 'Editar Usuário' : 'Adicionar novo usuário' }}</h2>

      <form [formGroup]="form" class="user-form">

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Usuário (e-mail) *</mat-label>
          <input matInput formControlName="email" type="email" />
          <mat-error *ngIf="form.get('email')?.hasError('required')">E-mail é obrigatório</mat-error>
          <mat-error *ngIf="form.get('email')?.hasError('email')">E-mail inválido</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Nome completo *</mat-label>
          <input matInput formControlName="nome" />
          <mat-error *ngIf="form.get('nome')?.hasError('required')">Nome é obrigatório</mat-error>
          <mat-error *ngIf="form.get('nome')?.hasError('minlength')">Mínimo 3 caracteres</mat-error>
        </mat-form-field>

        <div class="row-three">
          <mat-form-field appearance="outline">
            <mat-label>CPF *</mat-label>
            <input matInput formControlName="cpf" placeholder="000.000.000-00" />
            <mat-error *ngIf="form.get('cpf')?.hasError('required')">Obrigatório</mat-error>
            <mat-error *ngIf="form.get('cpf')?.hasError('cpfInvalido')">CPF inválido</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Número do telefone *</mat-label>
            <input matInput formControlName="telefone" placeholder="(00) 00000-0000" />
            <mat-error *ngIf="form.get('telefone')?.hasError('required')">Obrigatório</mat-error>
            <mat-error *ngIf="form.get('telefone')?.hasError('telefoneInvalido')">Inválido</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Tipo</mat-label>
            <mat-select formControlName="tipoTelefone">
              <mat-option value="celular">CELULAR</mat-option>
              <mat-option value="residencial">RESIDENCIAL</mat-option>
              <mat-option value="comercial">COMERCIAL</mat-option>
            </mat-select>
            <mat-error *ngIf="form.get('tipoTelefone')?.hasError('required')">Obrigatório</mat-error>
          </mat-form-field>
        </div>

      </form>

      <div class="modal-actions">
        <button mat-raised-button color="primary" [disabled]="form.invalid" (click)="onSave()">
          SALVAR
        </button>
      </div>
    </div>
  `,
  styles: [`
    .modal-inner {
      padding: 32px;
    }
    .modal-title {
      font-size: 16px;
      font-weight: 500;
      margin: 0 0 20px;
      color: #333;
    }
    .user-form {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .full-width { width: 100%; }
    .row-three {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 12px;
    }
    @media (max-width: 480px) {
      .row-three { grid-template-columns: 1fr; }
    }
    .modal-actions {
      margin-top: 20px;
    }
  `],
})
export class UserModalComponent implements OnInit {
  @Input() user?: User;
  @Output() saved     = new EventEmitter<any>();
  @Output() cancelled = new EventEmitter<void>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nome:         [this.user?.nome         ?? '', [Validators.required, Validators.minLength(3)]],
      email:        [this.user?.email        ?? '', [Validators.required, Validators.email]],
      cpf:          [this.user?.cpf          ?? '', [Validators.required, cpfValidator]],
      telefone:     [this.user?.telefone     ?? '', [Validators.required, phoneValidator]],
      tipoTelefone: [this.user?.tipoTelefone ?? 'celular', [Validators.required]],
    });
  }

  onSave(): void {
    if (this.form.valid) {
      this.saved.emit({ ...this.form.value, id: this.user?.id });
    }
  }
}