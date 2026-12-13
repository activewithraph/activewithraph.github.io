import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-tools-kcal",
  templateUrl: "./tools-kcal.component.html",
  styleUrls: ["./tools-kcal.component.scss"],
})
export class ToolsKcalComponent {
  constructor(public route: ActivatedRoute) {}
}
