# Content

Every mission, source, AI answer and character line lives here as a YAML file.
Code never contains exercise text. The format is defined in `shared/src/content/schema.ts`.

- `missions/` one file per mission, e.g. `u3-b1-trip.yaml`
- `answers/` fixed AI answers (SR21), never edited after use: a changed answer gets a new id
- `sources/` the Check desk library
- `character/` `lines.yaml`, Loupe's lines by trigger
- `tests/` `form-a.yaml`, `form-b.yaml`
- `judge/` `rubric-v1.md` and `check-set.yaml`

Content goes in `content/<unit>-<topic>` branches and is reviewed by a second person.
