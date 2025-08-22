import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  features = [
  { 
    title: 'Gestión de Clientes', 
    description: 'Actualice y gestione la información de sus clientes de manera eficiente.',
    icon: 'bi-people-fill', 
    color: '#1d3557', 
    route: '/customers' 
  },
  { 
    title: 'Emisión de Tarjetas', 
    description: 'Emita nuevas tarjetas y gestione el ciclo de vida de las tarjetas existentes.',
    icon: 'bi-credit-card-fill', 
    color: '#e63946', 
    route: '/cards' 
  },
  { 
    title: 'Notificaciones', 
    description: 'Sistema centralizado de notificaciones para mantener informados a sus clientes.',
    icon: 'bi-bell-fill', 
    color: '#f4a261', 
    route: '/notifications' 
  }
];
}
