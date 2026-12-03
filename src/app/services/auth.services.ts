import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private api = 'http://localhost:5000/api/users';

    constructor(private http: HttpClient) { }

    register(data: any): Observable<any> {
        return this.http.post(`${this.api}/register`, data);
    }

    login(data: any): Observable<any> {
        return this.http.post(`${this.api}/login`, data);
    }

    saveUser(res: any) {
        if (res.token) localStorage.setItem('token', res.token);
        if (res.user) localStorage.setItem('user', JSON.stringify(res.user));
    }

    getUser() {
        const u = localStorage.getItem('user');
        return u ? JSON.parse(u) : null;
    }

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
}