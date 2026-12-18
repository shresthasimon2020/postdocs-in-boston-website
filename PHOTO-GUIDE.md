# Photo guide

Every place a photo appears has a named **photo spot**. Until a real photo is added, the site shows a free sample photo tagged "Sample photo", or a dashed box in event galleries.

## How to add a photo

1. Use only photos you have permission to use, and ask the people in them (see the Community Guidelines).
2. Resize to the size below and save as JPG under about 400 KB ([Squoosh](https://squoosh.app) is free).
3. Put the file in `src/images/photos/` (team and event photos can go in `src/images/team/` and `src/images/events/`).
4. Point to it in the file named below, for example `file: "images/photos/home-why.jpg"`, and write a short `alt` text that describes the photo.
5. Commit. The site rebuilds itself in about 2 minutes.

## 1. Page photos (`src/_data/photos.yaml`)

| Spot | Where it appears | Size | Good subject |
|---|---|---|---|
| `home-why` | Home, 'Why we exist' (beside the text) | 1600 x 1200 px, landscape | Audience at one of our talks (e.g. Opening Night) |
| `home-card-community` | Home, 'Community' card; For Postdocs, Community section | 1200 x 800 px (3:2) | People talking at a social |
| `home-card-research` | Home, 'Research Collaboration' card; For Postdocs, Research section | 1200 x 800 px (3:2) | Postdocs at a bench or a whiteboard |
| `home-card-careers` | Home, 'Careers & Innovation' card; For Postdocs, Careers section | 1200 x 800 px (3:2) | Fireside chat or speaker panel |
| `home-card-boston` | Home, 'Coming to Boston' card | 1200 x 800 px (3:2) | Boston Common, Charles River, a Boston street |
| `home-card-openmic` | Home, 'Open Mic' card | 1200 x 800 px (3:2) | Someone performing at one of our Open Mic or Lab Notes nights |
| `openmic-music` | Open Mic, 'Music' card | 1200 x 800 px (3:2) | Someone singing or playing an instrument |
| `openmic-stories` | Open Mic, 'Postdoc Stories' card | 1200 x 800 px (3:2) | A recording set-up or someone telling a story |
| `openmic-creative` | Open Mic, 'Creative Corner' card | 1200 x 800 px (3:2) | Art, photography or a performance |

The page headers (navy banners) and the Home banner use the site's Boston skyline background, set in `src/_scss/_hero.scss`.

## 2. Team headshots (`src/_data/team.yaml`, field `avatar`)

Square, at least 800 x 800 px, face centred. Until set, the card shows a generated pattern.

| Person | Suggested file |
|---|---|
| Tharshika Thavayogarajah | `images/team/tharshika.jpg` |
| Yeganeh Farshi | `images/team/yeganeh.jpg` |
| Anju Yadav | `images/team/anju.jpg` |
| Jitendra Shrestha | `images/team/jitendra.jpg` |
| Olivier Clerc | `images/team/olivier.jpg` |

## 3. Past events (`src/_data/past_events.yaml`)

- `photo`: the cover photo on the event card and story page (16:9, 1600 x 900).
- `gallery`: one entry per photo (`file` and `caption`), landscape about 1600 x 1200. Empty `file` shows a dashed "[Insert: ...]" box.
- `speakers[].photo`: square headshots, 400 x 400.

**Shakespeare Night** (`past-event-shakespeare.html`)

- Shakespeare Night group photo
- Theatre or performance photo
- Candid moments from the evening

**Opening Night: Career & Networking Series** (`past-event-opening-night.html`)

- Opening Night event banner
- Group photo with speakers and organizers
- Individual speaker photos
- Fireside chat
- Networking and dinner
- Sponsor logo: GENEWIZ | Azenta Life Sciences
- Speaker headshots: Ramani Varanasi, Nikolaos Tsopoulidis, Kirti Sharma, Elizabeth Louie

**Our first community gatherings** (`past-event-early-gatherings.html`)

- Community gathering 1
- Community gathering 2
- Community gathering 3

