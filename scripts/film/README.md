# Films on the site

Every video is cut from AutoNxt's own YouTube videos and photos. Nothing is rendered or generated.

- `footage.sh <folder>`: short loops (`public/videos/real/bales.mp4`, `container.mp4`, ...) and the home page hero.
- `showcase.sh <folder> [name...]`: one showcase film per product (`public/videos/real/film-<slug>.mp4`) and the clips beside the specifications.

`<folder>` holds the downloaded videos, named `<video id>.mp4`. Posters go to `public/images/film/real`.

Films of X45H2, X45C2, the grabber bucket and the loader show that machine. H55C2 is made from a photo (`photos/h55c2.png`).
The catcher film shows the pin-type telescopic loader. The other models have no footage yet, so theirs show other AutoNxt tractors,
and the caption on the page says so. When a model has been filmed, change its line in `showcase.sh` and its entry in
`FILM_NOTE` (`src/components/product/ProductParts.tsx`).
