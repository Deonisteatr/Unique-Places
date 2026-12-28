import { Directive, ElementRef, inject, input, OnDestroy, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appTooltip]',
  host: {
    '(mouseenter)': 'show()',
    '(mouseleave)': 'hide()',
    '(click)': 'hide()'
  }
})
export class TooltipDirective {
  private element = inject(ElementRef<HTMLElement>);
  private renderer = inject(Renderer2);
  private tooltip: HTMLElement | null = null;

  tooltipText = input('', { alias: 'appTooltip' });

  show() {
    if (!this.tooltipText()) return;

    this.tooltip = this.renderer.createElement('span');
    this.renderer.appendChild(this.tooltip, this.renderer.createText(this.tooltipText()));
    this.renderer.addClass(this.tooltip, 'tooltip');
    this.renderer.appendChild(document.body, this.tooltip);

    const rect = this.element.nativeElement.getBoundingClientRect();
    const gap = 10;
    // смещение стрелки от правого края тултипа (как right у ::after)
    const arrowOffset = 16;

    this.renderer.setStyle(this.tooltip, 'position', 'fixed');
    this.renderer.setStyle(this.tooltip, 'top', `${rect.bottom + gap}px`);
    this.renderer.setStyle(this.tooltip, 'left', `${rect.left + rect.width / 2}px`);
    this.renderer.setStyle(this.tooltip, 'transform', `translateX(calc(-100% + ${arrowOffset}px))`);
    this.renderer.setStyle(this.tooltip, 'z-index', '9999');
    this.renderer.setStyle(this.tooltip, 'pointer-events', 'none');
  };

  hide() {
    if (this.tooltip) {
      this.renderer.removeChild(document.body, this.tooltip);
      this.tooltip = null;
    }
  };

  ngOnDestroy() {
    this.hide();
  }
}
