import {AppareilsService} from '../services/appareils-service';

export class Appareil {
    name: string;
    description!: string[];
    etat: boolean;
    private appareilsService!: AppareilsService;

    constructor(name: string){
        this.name = name;
        this.etat = false;
        this.appareilsService.getAppareils();
    }

    

}