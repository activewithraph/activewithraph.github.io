import { Component } from "@angular/core";
import { applyBannerColors } from './components/home/home-banners';

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class AppComponent {
  constructor() {
    applyBannerColors();
  }
}
