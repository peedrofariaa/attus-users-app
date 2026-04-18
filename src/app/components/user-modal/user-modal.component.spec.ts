/// <reference types="jest" />
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserModalComponent } from './user-modal.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('UserModalComponent', () => {
  let component: UserModalComponent;
  let fixture: ComponentFixture<UserModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserModalComponent, NoopAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(UserModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve ser criado', () => {
    expect(component).toBeTruthy();
  });

  it('formulário deve ser inválido quando vazio', () => {
    expect(component.form.invalid).toBe(true);
  });

  it('deve mostrar titulo de adicionar quando nao há usuário', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.modal-title')?.textContent).toContain('Adicionar novo usuário');
  });

  it('deve mostrar titulo de editar quando há usuário', () => {
    component.user = {
      id: 1, nome: 'Ana Lima', email: 'ana@test.com',
      cpf: '529.982.247-25', telefone: '(41) 99999-0001', tipoTelefone: 'celular'
    };
    component.ngOnInit();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.modal-title')?.textContent).toContain('Editar Usuário');
  });

  it('deve preencher formulário com dados do usuário ao editar', () => {
    component.user = {
      id: 1, nome: 'Ana Lima', email: 'ana@test.com',
      cpf: '529.982.247-25', telefone: '(41) 99999-0001', tipoTelefone: 'celular'
    };
    component.ngOnInit();
    expect(component.form.get('nome')?.value).toBe('Ana Lima');
    expect(component.form.get('email')?.value).toBe('ana@test.com');
  });

  it('formulário deve ser válido com dados corretos', () => {
    component.form.patchValue({
      nome: 'Ana Lima',
      email: 'ana@test.com',
      cpf: '529.982.247-25',
      telefone: '(41) 99999-0001',
      tipoTelefone: 'celular',
    });
    expect(component.form.valid).toBe(true);
  });

  it('deve emitir saved com os dados ao salvar formulário válido', () => {
    const saveSpy = jest.spyOn(component.saved, 'emit');
    component.form.patchValue({
      nome: 'Ana Lima',
      email: 'ana@test.com',
      cpf: '529.982.247-25',
      telefone: '(41) 99999-0001',
      tipoTelefone: 'celular',
    });
    component.onSave();
    expect(saveSpy).toHaveBeenCalledWith(expect.objectContaining({ nome: 'Ana Lima' }));
  });

  it('nao deve emitir saved quando formulário inválido', () => {
    const saveSpy = jest.spyOn(component.saved, 'emit');
    component.onSave();
    expect(saveSpy).not.toHaveBeenCalled();
  });

  it('campo email deve ser inválido com email incorreto', () => {
    component.form.get('email')?.setValue('nao-é-email');
    expect(component.form.get('email')?.hasError('email')).toBe(true);
  });

  it('campo nome deve ser inválido com menos de 3 caracteres', () => {
    component.form.get('nome')?.setValue('AB');
    expect(component.form.get('nome')?.hasError('minlength')).toBe(true);
  });
});