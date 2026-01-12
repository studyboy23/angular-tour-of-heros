import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { AppComponent } from "./app.component";
import { Heros } from "./heros/heros";

@NgModule({
  imports:[BrowserModule,FormsModule],
  providers:[],
})

export class AppModule {}
