# Jiangwen Dong’s academic website

The site is built with Jekyll and published from `master` by GitHub Pages. [Live website](https://jiangwen-dong.github.io/)

## Edit the site

- Edit the homepage, news, and projects in `_pages/about.md`.
- Edit publication records in `_publications/` and awards in `_data/awards.yml`.
- Edit education in `_data/cv.json`.

Run the local preview with Bundler and Ruby.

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
