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
  protected readonly albumok = signal(albumok);

  protected readonly sorok = computed<AlbumSor[]>(() =>
    this.albumok().map((album, index) => ({
      ...album,
      helyezes: index + 1,
      dupla: album.hossz > DUPLA_ALBUM_HATAR,
    })),
  );

}
