# dataei.github.io

Source for [dataei.github.io](https://dataei.github.io), the personal site of Denise Ataei. It is built with [Jekyll](https://jekyllrb.com/) and the [al-folio](https://github.com/alshedivat/al-folio) theme (MIT license, see `LICENSE`).

Every push to `main` runs the **Deploy site** workflow, which builds the site and publishes it to the `gh-pages` branch. A pull request runs the same build without publishing, so a green check on a pull request means the site builds.

## Where things live

| To change this                                     | Edit this                                                                                                     |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Bio, headline numbers, research focus, photo strip | `_pages/about.md` (the lists are in the front matter at the top)                                              |
| News items on the home page                        | `_news/` (one short Markdown file per item, the date is in the header)                                        |
| Publications                                       | `_bibliography/papers.bib`                                                                                    |
| Project pages and cards                            | `_projects/` (`featured: true` puts a project on the home page)                                               |
| CV                                                 | `assets/json/resume.json`                                                                                     |
| Teaching page                                      | `_pages/teaching.md`                                                                                          |
| Results chart on the spiking-networks page         | `_data/snn_results.yml` (the chart and its table are both drawn from this file)                               |
| Resume and talk slides                             | `assets/pdf/`                                                                                                 |
| Social links                                       | `_data/socials.yml`                                                                                           |
| Repositories page                                  | `_data/repositories.yml`                                                                                      |
| Site title, description, link-preview image        | `_config.yml`                                                                                                 |
| Accent color and the custom home-page components   | `_sass/_custom.scss`                                                                                          |
| Photos                                             | `assets/img/photos/`, `assets/img/itsc/`, `assets/img/sdr/`, `assets/img/slugbotics/`, `assets/img/projects/` |
| Videos                                             | `assets/video/`                                                                                               |

## Adding things

**A news item.** Copy any file in `_news/`, rename it, change the date and the sentence.

**A publication.** Add a BibTeX entry to `_bibliography/papers.bib`. Add `selected={true}` to show it on the home page, and use `†` after a surname to mark equal contribution.

**A project.** Copy a file in `_projects/`. `category` decides whether it sits under research, engineering, or leadership, `importance` sets the order, and `img` is the card image.

**A photo.** Put it in `assets/img/photos/` and add it to the `snapshots` list in `_pages/about.md` (`wide: true` gives a landscape photo two columns). Strip location data first, for example with `convert in.jpg -auto-orient -strip -resize '1600x1600>' out.jpg`.

**A new resume PDF.** Replace `assets/pdf/Denise_Ataei_Resume.pdf`, or add a file and point `cv_pdf` at it in the header of `_pages/cv.md`. That is the file behind the "Résumé (PDF)" button on the CV page. Everything in this repository is public, so use a copy without a phone number or home address.

**A chart.** The chart on the spiking-networks page is `_includes/snn_results.liquid`, styled under `.viz` in `_sass/_custom.scss`. It reads its numbers from `_data/snn_results.yml`, so changing a result there updates the bars, the hover readout, and the table together.

## Notes

- The blog still exists at `/blog/` but is hidden from the menu. Set `nav: true` in `_pages/blog.md` to bring it back.
- The home page layout is `_layouts/about.liquid`. Its extra sections are small includes: `highlights.liquid`, `focus_areas.liquid`, `featured_projects.liquid`, and `snapshots.liquid`.
- The project cover graphics in `assets/img/projects/` are illustrations, not results. The two `scenario-reasoner-fig` images are the exception: they are figures from the ITSC paper.
- The talk slides in `assets/pdf/` are a slides-only copy, without speaker notes and without the acknowledgements slide.
- `CUSTOMIZE.md`, `INSTALL.md`, and `FAQ.md` are the theme's own documentation and cover everything else.
- Formatting is checked with Prettier on every pull request. Run `npx prettier . --write` before committing if the check fails.
