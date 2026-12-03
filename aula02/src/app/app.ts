import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TagsH } from './tags-h/tags-h';
import { TagParagrafo } from './tag-paragrafo/tag-paragrafo';
import { TagLista } from './tag-lista/tag-lista';
import { TagLink } from './tag-link/tag-link';


@Component({
  imports: [RouterOutlet, TagsH, TagParagrafo, TagLista, TagLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('aula02');
}
