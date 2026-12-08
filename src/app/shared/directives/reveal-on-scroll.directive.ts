import { afterNextRender, DestroyRef, Directive, ElementRef, inject, signal } from '@angular/core';

@Directive({
  selector: '[appReveal]',
  host: {
    '[class.reveal]': 'animateReveal()',
    '[class.is-visible]': 'revealed()',
  },
})
export class RevealOnScrollDirective {
  private readonly element = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly animateReveal = signal(false);
  protected readonly revealed = signal(false);

  constructor() {
    afterNextRender(() => {
      const node = this.element.nativeElement;

      if (!('IntersectionObserver' in window)) {
        this.revealed.set(true);
        return;
      }

      const rect = node.getBoundingClientRect();

      if (rect.top < window.innerHeight * 0.92 || rect.bottom <= 0) {
        this.revealed.set(true);
        return;
      }

      this.animateReveal.set(true);

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.revealed.set(true);
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
      );

      observer.observe(node);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
