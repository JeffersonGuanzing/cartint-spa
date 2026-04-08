import { Component, OnInit, signal, ViewChild } from '@angular/core';
import {
  Event as RouterEvent,
  RouterOutlet
} from '@angular/router';
import { NgxUiLoaderModule } from 'ngx-ui-loader';
import { Toast } from 'primeng/toast';
import { ConfirmDialog } from 'primeng/confirmdialog';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NgxUiLoaderModule,
    Toast,
    ConfirmDialog,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

}
