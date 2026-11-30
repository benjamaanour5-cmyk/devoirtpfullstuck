import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { Demande, StatutDemande } from '../model/demande';
import { DemandeService } from '../service/demande-service';
import { messageErreur } from '../service/erreur';

// Espace locataire : suivi des demandes envoyees
@Component({
  selector: 'app-mes-demandes',
  imports: [RouterLink, NgxPaginationModule, DatePipe],
  templateUrl: './mes-demandes.html',
})
export class MesDemandes implements OnInit {
  demandes: Demande[] = [];
  errorMessage = '';
  chargement = true;
  p = 1;

  readonly libelles: Record<StatutDemande, string> = {
    EN_ATTENTE: 'En attente',
    ACCEPTEE: 'Acceptée',
    REJETEE: 'Refusée'
  };

  constructor(private demandeService: DemandeService) {}

  ngOnInit(): void {
    this.demandeService.getMesDemandes().subscribe({
      next: (data) => {
        this.demandes = [...data].sort((a, b) => b.id - a.id);
        this.chargement = false;
      },
      error: (err) => {
        this.chargement = false;
        this.errorMessage = messageErreur(err, 'Erreur lors du chargement des demandes');
      }
    });
  }

  classeStatut(statut: StatutDemande): string {
    return statut === 'EN_ATTENTE' ? 'statut-attente' : statut === 'ACCEPTEE' ? 'statut-acceptee' : 'statut-rejetee';
  }
}
