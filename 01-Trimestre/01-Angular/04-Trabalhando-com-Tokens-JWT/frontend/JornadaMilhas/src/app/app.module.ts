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
import { DropdownUfComponent } from './shared/dropdown-uf/dropdown-uf.component'; // Componente para exibir o dropdown de UFs no formulário de busca
import { SeletorPassageiroComponent } from './shared/seletor-passageiro/seletor-passageiro.component'; // Componente para selecionar o número de passageiros no formulário de busca
import { FormBaseComponent } from './shared/form-base/form-base.component'; // Formulário base para cadastro de usuários

import { HomeComponent } from './pages/home/home.component';
import { PromocoesComponent } from './pages/home/promocoes/promocoes.component';
import { DepoimentosComponent } from './pages/home/depoimentos/depoimentos.component';
import { LoginComponent } from './pages/login/login.component';
import { CadastroComponent } from './pages/cadastro/cadastro.component';
import { PerfilComponent } from './pages/perfil/perfil.component'; // Angular Material para criar checkboxes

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
import { MatAutocompleteModule } from '@angular/material/autocomplete'; // Angular Material para criar campos de preenchimento automático
import { MatRadioModule } from '@angular/material/radio'; // Angular Material para criar radio buttons
import { MatDividerModule } from '@angular/material/divider'; // Angular Material para criar divisores de conteúdo
import { MatCheckboxModule } from '@angular/material/checkbox'; // Angular Material para criar checkboxes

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
    LoginComponent,
    FormBaseComponent,
    CadastroComponent,
    PerfilComponent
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
    MatRadioModule,
    MatDividerModule,
    MatCheckboxModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
