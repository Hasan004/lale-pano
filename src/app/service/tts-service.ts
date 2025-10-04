import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {map} from 'rxjs';
import {Talebe} from '../domain/Talebe';

@Injectable({
  providedIn: 'root'
})
export class TtsService {
  private apiUrl = 'https://kemaloner.nl/realtime/dist/system.php?yurt_id=13'; // vervang door echte url
  private players: Talebe[] = [];


  constructor(private http: HttpClient) {
  }

  getPlayers() {
    return this.http.get(this.apiUrl, {responseType: 'text'}).pipe(
      map(html => {
        if (typeof window !== 'undefined' && typeof DOMParser !== 'undefined') {
          const parser = new DOMParser();
          const doc = parser.parseFromString(html, 'text/html');
          const articles = doc.querySelectorAll('article.leaderboard__profile');

          articles.forEach(el => {
            const name = el.querySelector('.leaderboard__name')?.textContent?.trim() || '';
            const puan = parseInt(el.querySelector('.leaderboard__value')?.textContent || '0', 10);
            this.players.push({name, puan});
          });
        }

        return this.players;
      }))
  }

}
