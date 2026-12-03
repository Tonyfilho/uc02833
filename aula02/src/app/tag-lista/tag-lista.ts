import { Component } from '@angular/core';

/**criando minha tipagem */
type aluno = {
  id : number,
  nome: string,
  telemovel: string,
}


@Component({
  imports: [],
  selector: 'app-tag-lista',
  styleUrl: './tag-lista.css',
  templateUrl: './tag-lista.html',
})
export class TagLista {
  // comentario de linha
  /** falarmos de tipagem */

  /***Variaveis globais */
  minhaString: string = 'Eu sou um texto';
  minhaString2 = 'Eu sou um texto';
  minhaString3Falsa: any = 'Eu sou um texto';
  meuBoolean = true;
  /***Objeto */
 aluno01: aluno = {id: 20, nome: "tony", telemovel: "918203784"}

  /**Array de string*/
  minhaLista: string[] = ['Natalia', 'Bruno', 'Criatovão', 'Rita'];
  minhaListaJs: any[] = [10, 'Bruno', true, 'Rita'];

  constructor() {
    this.minhaString3Falsa = 10;
    this.meuBoolean = false;
    /**Este é a ferramenta chamada FOR no TS*/
    for (let i = 0; i < this.minhaListaJs.length; i++) {
      const element = this.minhaListaJs[i];
      console.log('meus andares :', i, ' meu valores: ', element);
    }
    /***variaveis locais  */
    const bruno = 'bruno pereira';
  }

 
  
} // fim de classe
