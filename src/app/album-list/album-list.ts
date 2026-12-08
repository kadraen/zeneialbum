import { Component, computed, signal } from '@angular/core';
import { Album, albumok } from '../albumok';

export interface AlbumSor extends Album {
  helyezes: number;
}

@Component({
  imports: [],
  selector: 'app-album-list',
  styleUrl: './album-list.css',
  templateUrl: './album-list.html',
})
export class AlbumList {
  protected readonly albumok = signal(albumok);

  protected readonly sorok = computed<AlbumSor[]>(() =>
    this.albumok().map((album, index) => ({
      ...album,
      helyezes: index + 1,
    })),
  );

}
