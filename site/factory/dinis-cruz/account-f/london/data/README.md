# London data, by source

- `index.json`: the one file the site reads. Lists every dataset with path, source, licence and date read.
- `ons/`: Office for National Statistics (www.ons.gov.uk), Open Government Licence v3.0.
- `gla-datastore/`: Greater London Authority London Datastore (data.london.gov.uk), Open Government Licence v2.
- `tfl-website/`: TfL website pages (tfl.gov.uk); blocked by a verification challenge, so `tube-strikes.json` holds no facts.

Every file carries its source URL and the date read. Nothing is recorded that was not read at its source. Live feeds are collected by cl-6.data in PrompTugal__News__Data.
