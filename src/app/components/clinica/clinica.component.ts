import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-clinica',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './clinica.component.html',
  styleUrl: './clinica.component.scss'
})
export class ClinicaComponent implements OnInit {
  menuActivo = 'menu1';
  username = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Verificar autenticación
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    
    this.username = this.authService.getUsername();
  }

  cambiarMenu(menu: string): void {
    this.menuActivo = menu;
  }
}
