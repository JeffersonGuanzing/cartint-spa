import { Component, OnInit, signal, ViewChild } from '@angular/core';
import {
  RouterOutlet
} from '@angular/router';
import { NgxUiLoaderModule } from 'ngx-ui-loader';
import { Toast } from 'primeng/toast';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { DialogService } from 'primeng/dynamicdialog';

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
  styleUrl: './app.component.scss',
  providers: [DialogService]
})
export class AppComponent {

}
