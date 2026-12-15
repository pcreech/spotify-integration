import { Config, JsonDB } from "node-json-db";
import { SpotifyService } from ".";
import { dirname, resolve } from "path";
import { ensureDir } from "fs-extra";

type SpotifySettings = {
  bannedArtists: string[];
};

export class SpotifySettingsService {
  private readonly spotify: SpotifyService;
  private readonly path: string;

  private _db?: JsonDB;
  private _ready: boolean = false;

  constructor(
    spotifyService: SpotifyService,
    path: string = "./spotifyIntegrationSettings.json"
  ) {
    this.path = resolve(__dirname, path);
    this.spotify = spotifyService;
  }

  public async init() {
    if (this._ready) return;

    const dir = dirname(this.path);

    await ensureDir(dir);

    this._db = new JsonDB(new Config(this.path, true, true));
    this._ready = true;
  }

  public async getSetting(key: keyof SpotifySettings) {
    await this.init();

    return (await this._db?.getData(key)) as SpotifySettings[typeof key];
  }

  public async saveSetting(
    key: keyof SpotifySettings,
    value: SpotifySettings[typeof key]
  ) {
    await this.init();

    await this._db?.push(key, value);
  }
}
