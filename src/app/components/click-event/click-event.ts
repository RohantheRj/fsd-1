import { Component } from '@angular/core';

@Component({
  selector: 'app-click-event',
  standalone: true,
  templateUrl: './click-event.html',
  styleUrls: ['./click-event.css']
})
export class ClickEventComponent {

  showAlert() {
    alert("Button Clicked!");
  }

}