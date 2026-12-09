import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-tools-calories",
  templateUrl: "./tools-calories.component.html",
  styleUrls: ["./tools-calories.component.scss"],
})
export class ToolsCaloriesComponent {
  constructor(public route: ActivatedRoute) {}
}
