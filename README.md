# geokml

Convert [GeoJSON](https://geojson.org/) to [KML](https://developers.google.com/kml/documentation/) with [simplestyle-spec](https://github.com/mapbox/simplestyle-spec) support, custom marker icon URLs, and folder grouping.

> Maintained fork of `tokml` ([alrico88/tokml](https://github.com/alrico88/tokml)).

## Installation

```bash
npm i geokml
```

Supports both ESM and CommonJS. Requires Node.js `>=22`.

## Usage

### ESM

```ts
import { toKML } from 'geokml';

const kml = toKML(geojson, {
  documentName: 'My List Of Markers',
  documentDescription: 'Places to visit',
  simplestyle: true,
});
```

### CommonJS

```js
const { toKML } = require('geokml');

const kml = toKML(geojson, {
  name: 'title',
  description: 'summary',
});
```

### Grouping features into KML folders

```ts
import { toKML } from 'geokml';

const kml = toKML(featureCollection, {
  groupBy: (properties) => properties.category as string | undefined,
  ungroupedFolderName: 'Other',
});
```

### Custom marker icons

Because the legacy Mapbox marker API is deprecated, you can either override `iconBaseUrl` or set `icon-href` directly on individual Point features when `simplestyle` is enabled:

```ts
import { toKML } from 'geokml';

// Override the base URL used for synthesized marker icons
const kml = toKML(geojson, {
  simplestyle: true,
  iconBaseUrl: 'https://my-icon-api.com/icons/',
});

// Or provide a direct icon URL per feature via `properties['icon-href']`
const kmlWithCustomIcon = toKML(
  {
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [-3.7038, 40.4168] },
    properties: {
      name: 'Madrid',
      'icon-href': 'https://example.com/pins/madrid.png',
    },
  },
  { simplestyle: true }
);
```

## API

### `toKML(geojson, options?)`

Converts a GeoJSON `FeatureCollection`, `Feature`, or `Geometry` object into a KML XML string.

#### Options (`KMLOptions`)

| Option                | Type                                                      | Default                                     | Description                                                                        |
| --------------------- | --------------------------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------- |
| `documentName`        | `string`                                                  | `undefined`                                 | Name of the KML `<Document>`.                                                      |
| `documentDescription` | `string`                                                  | `undefined`                                 | Description of the KML `<Document>`.                                               |
| `name`                | `string`                                                  | `'name'`                                    | Feature property key mapped to `<name>`.                                           |
| `description`         | `string`                                                  | `'description'`                             | Feature property key mapped to `<description>`.                                    |
| `timestamp`           | `string`                                                  | `'timestamp'`                               | Feature property key mapped to `<TimeStamp><when>` (XML Schema Time format).       |
| `simplestyle`         | `boolean`                                                 | `false`                                     | Convert simplestyle-spec properties into KML `<Style>` definitions.                |
| `iconBaseUrl`         | `string`                                                  | `'https://api.tiles.mapbox.com/v3/marker/'` | Base URL used for synthesized marker icons when `simplestyle` is enabled.          |
| `groupBy`             | `(properties: Properties) => string \| null \| undefined` | `undefined`                                 | Groups features in a `FeatureCollection` into `<Folder>` elements by returned key. |
| `ungroupedFolderName` | `string`                                                  | `'Uncategorized'`                           | Folder name used when `groupBy` returns `null` or `undefined`.                     |

#### Feature style properties (`simplestyle: true`)

- Markers (`Point`, `MultiPoint`): `icon-href` (verbatim icon URL), `marker-size`, `marker-symbol`, `marker-color`, `marker-shape`.
- Lines & polygons (`LineString`, `MultiLineString`, `Polygon`, `MultiPolygon`): `stroke`, `stroke-width`, `stroke-opacity`, `fill`, `fill-opacity`.

#### Exported Types

- `KMLOptions`
- `GeoJSONInput`
- `Feature`
- `FeatureCollection`
- `Properties`

## Development

```bash
bun install
bun run check
bun run coverage
bun run build
bun run check:pkg
```

## License

BSD-2-Clause
