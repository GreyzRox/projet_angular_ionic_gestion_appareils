import { Component, effect, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonCard, IonCardHeader, IonCardTitle,IonCardContent, IonLabel} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { Appareil } from '../model/appareil';

@Component({
  selector: 'app-single-appareil',
  templateUrl: './single-appareil.page.html',
  styleUrls: ['./single-appareil.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonLabel]
})
export class SingleAppareilPage implements OnInit {
  appareil!: {
    name: string,
     description: string[]
  };
  constructor(private router: Router) { 

    const nav = effect(() => {
      const signal = router.currentNavigation();
      if (signal){
        this.appareil = signal.extras.state?.['appareil'];
      }
    });

  }

  ngOnInit() {
  }

  onLoadAppareil(appareil : {name: string, description: string[], etat: boolean}){
    let extras = {
      state:{
        appareil:appareil
      }
    }

    this.router.navigate(['/single-appareil'], extras);

  }

  onToggleAppareil(appareil: Appareil){
    if (appareil.etat){
      appareil.etat = false;
    } else {
      appareil.etat = true;
    }
  }
}
