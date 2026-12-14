import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { churchInfo } from '@core/church-info';

@Component({
  selector: 'app-christmas',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './christmas.component.html',
  styleUrl: './christmas.component.scss'
})
export class ChristmasComponent {
  protected readonly church = churchInfo;
}
