import { Directive, ElementRef, effect, inject, input } from '@angular/core';

/** Cuenta desde el valor anterior hasta el nuevo. Se ve una vez al cargar: puede tener algo de encanto. */
@Directive({ selector: '[appCountUp]' })
export class CountUp {
  readonly appCountUp = input.required<number>();
  readonly duration = input(900);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private current = 0;
  private raf = 0;

  constructor() {
    effect(() => {
      const target = this.appCountUp();
      const reduce =
        matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.dataset['motion'] === 'reduced';
      cancelAnimationFrame(this.raf);
      if (reduce) {
        this.current = target;
        this.el.nativeElement.textContent = String(target);
        return;
      }
      const from = this.current;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - start) / this.duration(), 1);
        const eased = 1 - Math.pow(1 - t, 4);
        this.current = Math.round(from + (target - from) * eased);
        this.el.nativeElement.textContent = String(this.current);
        if (t < 1) this.raf = requestAnimationFrame(step);
      };
      this.raf = requestAnimationFrame(step);
    });
  }
}
