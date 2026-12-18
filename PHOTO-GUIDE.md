# Photo guide

Every place a photo appears on the site has a named **photo spot**. Until a real photo is added, the site shows a free placeholder from Unsplash with a small "Sample photo" tag, or a dashed box.

## How to add a photo

1. Pick the photo. Use only photos you have permission to use, and ask the people in them (see the Community Guidelines).
2. Make it the right size (below). Save it as JPG, under about 400 KB. [Squoosh](https://squoosh.app) does this for free.
3. Put the file in `src/images/photos/`, with a simple name such as `home-hero.jpg`.
4. In the matching file below, set `file: "images/photos/home-hero.jpg"` and change `alt:` to a short description of what the photo shows (this is read aloud to blind visitors).
5. Commit. The site rebuilds itself in about 2 minutes.

## 1. Banners and cards (`src/_data/photos.yaml`)

| Spot | Where it appears | Size | Good subject |
|---|---|---|---|
| `home-hero` | Home, top banner (behind the welcome text) | 2400 x 1200 px, landscape. Keep the left side calm: text sits on it. | Wide shot of a real Postdocs in Boston gathering, or the Boston skyline |
| `home-why` | Home, 'Why we exist' (beside the text) | 1600 x 1200 px, landscape | Audience at one of our talks (e.g. Opening Night) |
| `home-card-community` | Home, 'Community' card | 1200 x 800 px (3:2) | People talking at a social |
| `home-card-research` | Home, 'Research Collaboration' card and lower research card | 1200 x 800 px (3:2) | Postdocs at a bench or a whiteboard |
| `home-card-careers` | Home, 'Careers & Innovation' card and lower careers card | 1200 x 800 px (3:2) | Fireside chat or speaker panel |
| `home-card-boston` | Home, 'Coming to Boston' card | 1200 x 800 px (3:2) | Boston Common, Charles River, a Boston street |
| `banner-community` | Community page, top banner | 2400 x 900 px, landscape, calm left side | Group photo from a social |
| `banner-research` | Research page, top banner | 2400 x 900 px | Lab or research-talk photo |
| `banner-careers` | Careers & Innovation page, top banner | 2400 x 900 px | Career & Networking Series photo |
| `banner-boston` | Coming to Boston page, top banner | 2400 x 900 px | Boston landmark or skyline |
| `banner-team` | Our Team page, top banner | 2400 x 900 px | The board together, or organizers at an event |
| `banner-partner` | Partner with Us page, top banner | 2400 x 900 px | Sponsor moment or networking dinner |
| `banner-open-mic` | Open Mic page, top banner | 2400 x 900 px, dark or evening light | Someone performing at an Open Mic |
| `openmic-music` | Open Mic, 'Music' card | 1200 x 800 px (3:2) | Someone singing or playing an instrument |
| `openmic-stories` | Open Mic, 'Postdoc Stories' card | 1200 x 800 px (3:2) | A recording set-up or someone telling a story |
| `openmic-creative` | Open Mic, 'Creative Corner' card | 1200 x 800 px (3:2) | Art, photography or a performance |
| `past-shakespeare` | Past event 'Shakespeare Night': cover photo on its card and page | 1600 x 900 px (16:9) | Best group photo from that event |
| `past-opening-night` | Past event 'Opening Night: Career & Networking Series': cover photo on its card and page | 1600 x 900 px (16:9) | Best group photo from that event |
| `past-early-gatherings` | Past event 'Our first community gatherings': cover photo on its card and page | 1600 x 900 px (16:9) | Best group photo from that event |

Banner photos sit behind white text on a dark blue shade, so busy or bright photos still work, but the left side should be calm.

Past event covers (`past-*`) have no placeholder: the card shows a blue design until you add a photo, then the photo appears faintly behind the date.

## 2. Team headshots (`src/_data/team.yaml`)

Square, at least 800 x 800 px, face centred, plain background. Set `photo:` on each person. Until then the card shows their initial in a gold circle.

| Person | File name to use |
|---|---|
| Dr. Tharshika Thavayogarajah, MD | `images/photos/team-tharshika.jpg` |
| Dr. Yeganeh Farsi | `images/photos/team-yeganeh.jpg` |
| Anju Yadav | `images/photos/team-anju.jpg` |
| Jitendra Shrestha, PhD | `images/photos/team-jitendra.jpg` |
| Dr. Olivier Clerc | `images/photos/team-olivier.jpg` |

## 3. Past event galleries and speakers (`src/_data/past_events.yaml`)

Each past event page has a gallery. Each empty `file:` shows a dashed "[Insert: …]" box. Landscape photos, about 1600 x 1200 px, work best (they are shown at 4:3).

**Shakespeare Night** (page: `past-event-shakespeare.html`)

- Shakespeare Night group photo
- Theatre or performance photo
- Candid moments from the evening

**Opening Night: Career & Networking Series** (page: `past-event-opening-night.html`)

- Opening Night event banner
- Group photo with speakers and organizers
- Individual speaker photos
- Fireside chat
- Networking and dinner
- Sponsor logo: GENEWIZ | Azenta Life Sciences
- Speaker headshots (square, 400 x 400 px): Ramani Varanasi, Nikolaos Tsopoulidis, Kirti Sharma, Elizabeth Louie

**Our first community gatherings** (page: `past-event-early-gatherings.html`)

- Community gathering 1
- Community gathering 2
- Community gathering 3

## Placeholder credits

Placeholder photos are free Unsplash photos, linked in `photos.yaml` (`placeholder_credit`). Replace them with our own photos before the public launch.
