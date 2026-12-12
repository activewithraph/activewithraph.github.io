import { Component } from "@angular/core";
import { HomeBanner, pickBanner } from './home-banners';

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent {
  /** A random banner, chosen once when the page opens. */
  readonly banner: HomeBanner = pickBanner();
}
