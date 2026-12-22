import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { BannerComponent } from './shared/banner/banner.component';
import { CardComponent } from './shared/card/card.component';
import { ContainerComponent } from './shared/container/container.component';
import { CardBuscaComponent } from './shared/card-busca/card-busca.component';
import { CardDepoimentoComponent } from './shared/card-depoimento/card-depoimento.component';
import { FormBuscaComponent } from './shared/form-busca/form-busca.component';
import { BotaoControleComponent } from './shared/botao-controle/botao-controle.component'; // Angular Material para criar modais
import { ModalComponent } from './shared/modal/modal.component'; // Angular Material campos de entrada de data nativos
import { DropdownUfComponent } from './shared/form-busca/dropdown-uf/dropdown-uf.component'; // Componente para exibir o dropdown de UFs no formulário de busca

import { HomeComponent } from './pages/home/home.component';
import { PromocoesComponent } from './pages/home/promocoes/promocoes.component';
import { DepoimentosComponent } from './pages/home/depoimentos/depoimentos.component';

import { MatToolbarModule } from '@angular/material/toolbar'; //Angular Material Toolbar
import { MatButtonModule } from '@angular/material/button'; //Angular Material botões
import { MatCardModule } from '@angular/material/card'; //Angular Material cards
import { MatButtonToggleModule } from '@angular/material/button-toggle'; //Angular Material botão toggle
import { MatIconModule } from '@angular/material/icon'; // Angular Material ícones
import { MatChipsModule } from '@angular/material/chips'; // Angular Material chips(etiquetas)
import { MatFormFieldModule } from '@angular/material/form-field'; // Angular Material campos de formulário
import { MatInputModule } from '@angular/material/input'; // Angular Material campos de entrada de dados
import { MatDatepickerModule } from '@angular/material/datepicker'; // Angular Material campos de entrada de data
import { MatNativeDateModule } from '@angular/material/core'; // Angular Material campos de entrada de data nativos
import { MatDialogModule } from '@angular/material/dialog'; // Angular Material para criar modais
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { SeletorPassageiroComponent } from './shared/seletor-passageiro/seletor-passageiro.component';
import { LoginComponent } from './pages/login/login.component'; // Angular Material campos de entrada com autocomplete

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    BannerComponent,
    CardComponent,
    ContainerComponent,
    HomeComponent,
    CardBuscaComponent,
    CardDepoimentoComponent,
    FormBuscaComponent,
    ModalComponent,
    BotaoControleComponent,
    PromocoesComponent,
    DropdownUfComponent,
    DepoimentosComponent,
    SeletorPassageiroComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatButtonToggleModule,
    MatIconModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogModule,
    MatAutocompleteModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
