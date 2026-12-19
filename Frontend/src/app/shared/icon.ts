import { Component, ElementRef, effect, inject, input } from '@angular/core';
import { createElement, type IconNode } from 'lucide';

/** Icono de Lucide renderizado como SVG en línea. */
@Component({
  selector: 'app-icon',
  template: '',
  host: {
    class: 'inline-flex shrink-0 items-center justify-center',
    'aria-hidden': 'true',
  },
})
export class Icon {
  readonly icon = input.required<IconNode>();
  readonly size = input(18);
  readonly stroke = input(1.75);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    effect(() => {
      const svg = createElement(this.icon(), {
        width: this.size(),
        height: this.size(),
        'stroke-width': this.stroke(),
      });
      this.el.nativeElement.replaceChildren(svg);
    });
  }
}
