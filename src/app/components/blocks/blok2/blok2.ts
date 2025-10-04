import {Component, OnInit} from '@angular/core';
import {Talebe} from '../../../domain/Talebe';
import {TtsService} from '../../../service/tts-service';

@Component({
  selector: 'app-blok2',
  imports: [],
  templateUrl: './blok2.html',
  styleUrl: './blok2.css'
})
export class Blok2 implements OnInit{

  players: Talebe[] = [];

  constructor(private leaderboardService: TtsService) {}

  ngOnInit() {
    this.leaderboardService.getPlayers().subscribe(data => {
      this.players = data;
    });
  }

}
