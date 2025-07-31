import { Component } from '@angular/core';

@Component({
  selector: 'app-test',
  template: '<h1>Test Component again</h1>',
  styles: [`
    h1 {
      color: red;
      font-size: 24px;
      text-align: center;
      background-color: lightgray;
    }
  `],
})
export class TestComponent {}