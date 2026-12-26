import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const elemento = this.el.nativeElement;
    elemento.classList.add('reveal');

    // Fallback para navegadores antigos sem IntersectionObserver
    if (typeof IntersectionObserver === 'undefined') {
      elemento.classList.add('reveal-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            elemento.classList.add('reveal-visible');
            this.observer?.unobserve(elemento); // Anima apenas uma vez
          }
        }
      },
      {
        threshold: 0.12, // Dispara quando 12% do elemento está visível
        rootMargin: '0px 0px -40px 0px',
      },
    );

    this.observer.observe(elemento);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
