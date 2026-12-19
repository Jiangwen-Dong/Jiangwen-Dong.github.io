# Jiangwen Dong’s academic website

[Jiangwen Dong’s website](https://jiangwen-dong.github.io/) uses Jekyll. Each push to `master` runs the [publishing workflow](.github/workflows/pages.yml) and deploys the generated site to GitHub Pages. Keep the Pages source set to **GitHub Actions**.

## Edit the site

- Edit the homepage, news, and projects in `_pages/about.md`.
- Edit publication records in `_publications/`. Set `paperurl` to the arXiv abstract for an automatic PDF link, or supply `pdfurl` for other sources. Add `codeurl` when a public repository is available.
- Put citation files in `assets/bibtex/` and set `bibtexurl` to the path starting with `/`. Add a short `finding` to show an expandable result.
- For shared first authorship, list the names in `equal_contributors` exactly as they appear under `authors`. See [S-DAG](_publications/2026-S-DAG.md).
- To show a framework diagram, save the figure in `images/publications/` and set `figure`, `figure_alt`, and `short_title` in the paper record.
- Edit awards in `_data/awards.yml`.
- Edit education in `_data/cv.json`.

The framework figures come from the HTML versions of [BANDMAS](https://arxiv.org/html/2608.00458v1#S4.F2), [HybridFlow](https://arxiv.org/html/2512.22137v5#S0.F1), [S-DAG](https://arxiv.org/html/2511.06727v2#S1.F2), and [Evolving Idea Graphs](https://arxiv.org/html/2605.04922v2#S3.F1).

## Preview the site

Run the local preview with Ruby 4.0 and Bundler. Commit `Gemfile.lock` when updating dependencies so local previews and GitHub use the same versions.

```sh
bundle install
bundle exec jekyll serve
```

## Update the CV

Edit [the LaTeX source](cv/Jiangwen-Dong-CV.tex). In VS Code, open the file in LaTeX Workshop and run a latexmk or pdfLaTeX recipe with its output beside the source. The same build works from the terminal.

```sh
cd cv
latexmk -pdf Jiangwen-Dong-CV.tex
```

Commit the updated source and PDF together. The CV button on the homepage opens the compiled PDF.
