import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonList, IonLabel, IonItem, IonIcon } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { powerOutline } from 'ionicons/icons';
import { Appareil } from '../model/appareil';
import { AppareilsService } from '../services/appareils-service';
import { provideHttpClient } from '@angular/common/http';

@Component({
  selector: 'app-appareils',
  templateUrl: './appareils.page.html',
  styleUrls: ['./appareils.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonList, IonLabel, IonItem, IonIcon]
})
export class AppareilsPage implements OnInit {

  appareilsList: Appareil[] = [];

  constructor(private router: Router, private appareilsService: AppareilsService) { 
    addIcons({ powerOutline });
  }

  onLoadAppareil(appareil : {name: string, description: string[], etat: boolean}){
    let extras = {
      state:{
        appareil:appareil
      }
    }

    this.router.navigate(['/single-appareil'], extras);

  }

  ngOnInit() {
    this.appareilsService.getAppareils().subscribe(data => {
      this.appareilsList = data.appareilsList;
    });
  }

}
