# Jeemes Akers

This repository contains the source code for the official Jeemes Akers website.

## Visit the Site

- Website: https://www.jeemesakers.com

## About This Repository

This project is maintained for the Jeemes Akers website by Bethany Curtis and authorized collaborators. It is not open for public installation, redistribution, forks, or unsolicited code contributions.

The site includes the public web experience, long-form Missives content workflow, and supporting assets for the published site.

## Collaboration

If you have a correction, content request, or collaboration inquiry, please contact the maintainer or site owner directly. Public contribution workflows are not supported unless collaborator access has been granted.

## License and Use

Copyright (c) Jeemes Akers and Bethany Curtis. All rights reserved.

No license is granted for copying, modifying, distributing, or using this code, content, or design outside authorized collaboration.

## Missive photo galleries

The hero image stays above the opening epigraph and remains the Missives listing
thumbnail by default. Set `thumbnailImage` to use a separate list crop. See the
[cover photo instructions](CONTRIBUTING.md#preparing-the-cover-photo) for both placements.
Only additional photos appear in a gallery below the epigraph, on the right with
article text flowing to the left. On small screens, photos sit above the text.
Multiple photos show a count, circular side arrows, and a swipeable row of image
cards with a glimpse of the next photo.
Photos advance only when the reader chooses; images are shown without cropping.

To add photos, put the files in `public/images/missives/` and add a `photos` array
to the missive's `metadata` in `src/posts/index.jsx`, in display order:

```js
image: '/images/missives/trip-cover.jpg', // hero image and listing thumbnail
photos: [
  { src: '/images/missives/trip-1.jpg', alt: 'Family gathered on the porch', caption: 'Our summer visit.' },
  { src: '/images/missives/trip-2.jpg', alt: 'Mountain view from the porch' },
],
```

Simple image path strings also work. The `photos` array contains additional images
only; leave the hero image out. Missives without additional photos keep their
original layout with no gallery. One additional photo appears beside the text;
two or more include slideshow controls. When importing a Word document, repeat
`--photo` for each additional photo (files must already be in `public/`):

```sh
npm run import:missive -- /path/to/missive.docx --image /images/missives/trip-cover.jpg --photo /images/missives/trip-1.jpg --photo /images/missives/trip-2.jpg
```
