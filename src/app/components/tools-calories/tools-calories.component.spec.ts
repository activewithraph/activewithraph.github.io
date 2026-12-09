import { Component, NO_ERRORS_SCHEMA } from "@angular/core";
import { fakeAsync, TestBed, tick } from "@angular/core/testing";
import { Router } from "@angular/router";
import { RouterTestingModule } from "@angular/router/testing";
import { StartNumbersComponent } from "../start-numbers/start-numbers.component";
import { ToolsComponent } from "../tools/tools.component";
import { ToolsCaloriesComponent } from "./tools-calories.component";

@Component({ template: "<router-outlet></router-outlet>" })
class TestHostComponent {}

describe("Calories calculator navigation", () => {
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestHostComponent, StartNumbersComponent, ToolsComponent, ToolsCaloriesComponent],
      imports: [RouterTestingModule.withRoutes([
        { path: "start/numbers", component: StartNumbersComponent },
        { path: "tools", component: ToolsComponent },
        { path: "tools/calories", component: ToolsCaloriesComponent },
      ])],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
    router = TestBed.inject(Router);
  });

  it("returns to the numbers page when opened from there", fakeAsync(() => {
    const fixture = TestBed.createComponent(TestHostComponent);
    router.navigateByUrl("/start/numbers");
    tick();
    fixture.detectChanges();

    fixture.nativeElement.querySelector('a[href^="/tools/calories"]').click();
    tick();
    fixture.detectChanges();

    expect(router.url).toBe("/tools/calories?from=numbers");
    const back = fixture.nativeElement.querySelector(".back a") as HTMLAnchorElement;
    expect(back.textContent).toContain("Back to know what you eat");
    back.click();
    tick();
    expect(router.url).toBe("/start/numbers");
  }));

  it("returns to tools when opened from tools", fakeAsync(() => {
    const fixture = TestBed.createComponent(TestHostComponent);
    router.navigateByUrl("/tools");
    tick();
    fixture.detectChanges();

    fixture.nativeElement.querySelector('a[href="/tools/calories"]').click();
    tick();
    fixture.detectChanges();

    const back = fixture.nativeElement.querySelector(".back a") as HTMLAnchorElement;
    expect(back.textContent).toContain("Back to tools");
    back.click();
    tick();
    expect(router.url).toBe("/tools");
  }));

  it("defaults to tools for direct links and unrecognized origins", fakeAsync(() => {
    const fixture = TestBed.createComponent(TestHostComponent);
    for (const url of ["/tools/calories", "/tools/calories?from=elsewhere"]) {
      router.navigateByUrl(url);
      tick();
      fixture.detectChanges();
      const back = fixture.nativeElement.querySelector(".back a") as HTMLAnchorElement;
      expect(back.textContent).toContain("Back to tools");
      expect(back.getAttribute("href")).toBe("/tools");
    }
  }));
});