import { Component, OnInit, HostListener } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'angularcrud';

  ngOnInit(): void {
    // You can also put detection scripts here if needed
  }

  // 🚫 Disable Right Click
  @HostListener('document:contextmenu', ['$event'])
  onRightClick(event: MouseEvent) {
    event.preventDefault();
  }

  // 🚫 Block DevTools Shortcuts
  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    // F12
    if (event.key === 'F12') {
      event.preventDefault();
    }

    // Ctrl+Shift+I / Ctrl+Shift+J
    if (event.ctrlKey && event.shiftKey && (event.key.toLowerCase() === 'i' || event.key.toLowerCase() === 'j')) {
      event.preventDefault();
    }

    // Ctrl+U (View Source)
    if (event.ctrlKey && event.key.toLowerCase() === 'u') {
      event.preventDefault();
    }
  }
}
