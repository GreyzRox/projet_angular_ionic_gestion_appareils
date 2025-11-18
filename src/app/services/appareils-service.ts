import { Injectable } from '@angular/core';
import { Appareil } from '../model/appareil';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AppareilsService {
    appareilList!: Appareil[];
    constructor(private http: HttpClient){ }
    
    getAppareils(){
      return this.http.get<{appareilsList: Appareil[]}>('assets/data/appareilsList.json');
    }
  
}
