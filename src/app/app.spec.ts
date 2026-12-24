import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the storefront and meal listing', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Feel good');
    expect(compiled.textContent).toContain('Green Goddess Bowl');
    expect(compiled.textContent).toContain('All week, all good');
  });

  it('should add a meal to the bag and open the cart', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    compiled.querySelector<HTMLButtonElement>('.add-button')?.click();
    fixture.detectChanges();
    compiled.querySelector<HTMLButtonElement>('.bag-button')?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('.cart-panel')?.textContent).toContain('Green Goddess Bowl');
    expect(compiled.querySelector('.bag-count')?.textContent).toBe('1');
  });

  it('should add the selected weekly subscription to the bag', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    compiled.querySelector<HTMLButtonElement>('.plan-featured .button')?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('.cart-panel')?.textContent).toContain('All week, all good · weekly plan');
    expect(compiled.querySelector('.cart-panel')?.textContent).toContain('₹1699');
  });
});
