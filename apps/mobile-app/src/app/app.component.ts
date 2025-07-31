import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { Storage } from '@ionic/storage-angular';
import { TestComponent } from '@runmates/ui';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [IonApp, IonRouterOutlet, TestComponent],
})
export class AppComponent {
  constructor(private storage: Storage) {
    this.storage.create();
  }
}
