import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-switch',
  template: `
    <button type="button" role="switch" class="sw" [attr.aria-checked]="checked()" [attr.aria-label]="label()" (click)="checked.set(!checked())">
      <span class="knob"></span>
    </button>
  `,
  styles: `
    .sw {
      position: relative;
      width: 44px;
      height: 26px;
      flex-shrink: 0;
      border-radius: 999px;
      background: var(--line-strong);
      cursor: pointer;
      transition: background-color 200ms ease;
    }
    .sw[aria-checked='true'] {
      background: var(--accent);
    }
    .knob {
      position: absolute;
      top: 3px;
      left: 3px;
      width: 20px;
      height: 20px;
      border-radius: 999px;
      background: #fff;
      box-shadow: 0 1px 3px rgb(0 0 0 / 0.25);
      transition: transform 240ms var(--ease-in-out), width 160ms var(--ease-out);
    }
    .sw[aria-checked='true'] .knob {
      transform: translateX(18px);
    }
    /* Al presionar, la perilla se estira un poco: confirma que el control escucha */
    .sw:active .knob {
      width: 24px;
    }
    .sw[aria-checked='true']:active .knob {
      transform: translateX(14px);
    }
  `,
})
export class Switch {
  readonly checked = model(false);
  readonly label = input('');
}
