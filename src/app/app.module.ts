import { HttpClient, HttpClientModule } from "@angular/common/http";
import { ToolsHeartRateComponent } from "./components/tools-heart-rate/tools-heart-rate.component";
import { HeartRateCalculatorComponent } from "./components/heart-rate-calculator/heart-rate-calculator.component";
import { StartComponent } from "./components/start/start.component";
import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { MarkdownModule } from "ngx-markdown";
import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { BlogPostComponent } from "./components/blog/blog-post/blog-post.component";
import { BlogComponent } from "./components/blog/blog.component";
import { KcalCalculatorComponent } from "./components/kcal-calculator/kcal-calculator.component";
import { TrainComponent } from "./components/train/train.component";
import { FooterComponent } from "./components/footer/footer.component";
import { HomeComponent } from "./components/home/home.component";
import { MeComponent } from "./components/me/me.component";
import { MenuComponent } from "./components/menu/menu.component";
import { SocialMediaLinkComponent } from "./components/social-media-links/social-media-links.component";
import { StoryComponent } from "./components/story/story.component";
import { NutritionComponent } from "./components/nutrition/nutrition.component";
import { ToolsComponent } from "./components/tools/tools.component";
import { ToolsKcalComponent } from "./components/tools-kcal/tools-kcal.component";
import { ToolsBmiComponent } from "./components/tools-bmi/tools-bmi.component";
import { BmiCalculatorComponent } from "./components/bmi-calculator/bmi-calculator.component";
import { HoldingBackComponent } from "./components/holding-back/holding-back.component";
import { StartNumbersComponent } from "./components/start-numbers/start-numbers.component";
import { StartLiftingComponent } from "./components/start-lifting/start-lifting.component";
import { StartCardioComponent } from "./components/start-cardio/start-cardio.component";

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    MeComponent,
    StoryComponent,
    TrainComponent,
    NutritionComponent,
    ToolsComponent,
    ToolsKcalComponent,
    MenuComponent,
    FooterComponent,
    SocialMediaLinkComponent,
    BlogComponent,
    BlogPostComponent,
    ToolsHeartRateComponent,
    ToolsBmiComponent,
    HoldingBackComponent,
    StartComponent,
    StartNumbersComponent,
    StartLiftingComponent,
    StartCardioComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    NgbModule,
    KcalCalculatorComponent,
    HeartRateCalculatorComponent,
    BmiCalculatorComponent,
    MarkdownModule.forRoot({ loader: HttpClient }),
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
