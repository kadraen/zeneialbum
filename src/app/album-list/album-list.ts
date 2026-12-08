/*
* File: album-list.ts
* Author: Kazi Máté Benjámin
* Copyright: 2026, Kazi Máté Benjámin
* Group: Szoft II-E
* Date: 2026-12-08
* Github: https://github.com/kadraen/
* Licenc: MIT
*/

import { Component, computed, signal } from '@angular/core';
import { Album, albumok } from '../albumok';

export const DUPLA_ALBUM_HATAR = 50;

export interface AlbumSor extends Album {
  helyezes: number;
  dupla: boolean;
}

@Component({
  imports: [],
  selector: 'app-album-list',
  styleUrl: './album-list.css',
  templateUrl: './album-list.html',
})
export class AlbumList {
  protected readonly hatar = DUPLA_ALBUM_HATAR;
  protected readonly albumok = signal(albumok);

  protected readonly sorok = computed<AlbumSor[]>(() =>
    this.albumok().map((album, index) => ({
      ...album,
      helyezes: index + 1,
      dupla: album.hossz > DUPLA_ALBUM_HATAR,
    })),
  );

  protected readonly osszesHossz = computed(() => {
    let osszeg = 0;
    for (const album of this.albumok()) {
      osszeg += album.hossz;
    }
    return osszeg;
  });

  protected readonly ora = computed(() => Math.floor(this.osszesHossz() / 60));
  protected readonly perc = computed(() => this.osszesHossz() % 60);
}
