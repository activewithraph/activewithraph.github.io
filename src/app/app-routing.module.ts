import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { StartCardioComponent } from "./components/start-cardio/start-cardio.component";
import { BlogPostComponent } from "./components/blog/blog-post/blog-post.component";
import { BlogComponent } from "./components/blog/blog.component";
import { TrainComponent } from "./components/train/train.component";
import { HomeComponent } from "./components/home/home.component";
import { MeComponent } from "./components/me/me.component";
import { NutritionComponent } from "./components/nutrition/nutrition.component";
import { ToolsComponent } from "./components/tools/tools.component";
import { StoryComponent } from "./components/story/story.component";
import { ToolsKcalComponent } from "./components/tools-kcal/tools-kcal.component";
import { ToolsHeartRateComponent } from "./components/tools-heart-rate/tools-heart-rate.component";
import { ToolsBmiComponent } from "./components/tools-bmi/tools-bmi.component";
import { HoldingBackComponent } from "./components/holding-back/holding-back.component";
import { StartComponent } from "./components/start/start.component";
import { StartNumbersComponent } from "./components/start-numbers/start-numbers.component";
import { StartLiftingComponent } from "./components/start-lifting/start-lifting.component";

const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: "home", component: HomeComponent },
  { path: "me", component: MeComponent },
  { path: "story", component: StoryComponent },
  { path: "blog", component: BlogComponent },
  { path: "blog/post/:id", component: BlogPostComponent },
  { path: "site/blog/post/:id", component: BlogPostComponent },
  { path: "train", component: TrainComponent },
  { path: "nutrition", component: NutritionComponent },
  { path: "tools", component: ToolsComponent },
  { path: "tools/kcal", component: ToolsKcalComponent },
  { path: "tools/heart-rate-zones", component: ToolsHeartRateComponent },
  { path: "tools/bmi", component: ToolsBmiComponent },
  { path: "holding-back", component: HoldingBackComponent },
  { path: "start", component: StartComponent },
  { path: "start/numbers", component: StartNumbersComponent },
  { path: "start/lifting", component: StartLiftingComponent },
  { path: "start/cardio", component: StartCardioComponent },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: "top",
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
