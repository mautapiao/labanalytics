import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { Usuario, RegistroUsuario, ActualizarPerfil } from '../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiUrl = `${environment.apiBaseUrl}/usuarios`;

  constructor(private http: HttpClient) {}

  registrarUsuario(usuario: RegistroUsuario): Observable<Usuario> {
    // Preparar el objeto para enviar al backend 
    const usuarioData = {
      email: usuario.email,
      rut: usuario.rut,
      dv: usuario.dv,
      nombreUsuario: usuario.nombreUsuario,
      nombres: usuario.nombres,
      paterno: usuario.paterno,
      materno: usuario.materno || null,
      password: usuario.password,
      activo: true, // Por defecto activo
      rolModel: {
        id: usuario.rolModel.id
      }
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<Usuario>(this.apiUrl, usuarioData, { headers });
  }

  // buscar usuario por email en backend
  buscarPorEmail(email: string): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiUrl}/email/${email}`);
  }

  // ACTUALIZAR PERFIL (PATCH - Solo nombres, paterno, materno)
  actualizarPerfil(id: number, datos: ActualizarPerfil): Observable<Usuario> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    // Uso PATCH en el endpoint /perfil
    return this.http.patch<Usuario>(`${this.apiUrl}/${id}/perfil`, datos, { headers });
  }

}