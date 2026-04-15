import { Component } from '@angular/core';
import { ClickEventComponent } from './components/click-event/click-event';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ClickEventComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}