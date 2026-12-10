import { Component } from '@angular/core';
import { DateTime } from 'luxon';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  /**Variavel para pegar o tempo no meu local*/
  localDate: string = DateTime.now().toFormat("dd/MM/yyyy");
  localDate2:DateTime<true>  = DateTime.now();
  localDate3: typeof DateTime = DateTime;
}
