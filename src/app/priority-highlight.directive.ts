import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({
  selector: '[appPriorityHighlight]',
  standalone: true
})
export class PriorityHighlightDirective implements OnChanges {
  @Input() appPriorityHighlight: 'low' | 'medium' | 'high' = 'low';

  constructor(private el: ElementRef) {}

  ngOnChanges() {
    const colors = {
      low: '#d4edda',
      medium: '#fff3cd',
      high: '#f8d7da'
    };
    this.el.nativeElement.style.backgroundColor = colors[this.appPriorityHighlight] || 'transparent';
    this.el.nativeElement.style.padding = '8px';
    this.el.nativeElement.style.borderRadius = '4px';
  }
}