# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Gulp v4-based build system for a static website. The project uses a source → build pipeline where files in `app/` are processed and output to `build/`.

## Development Commands

### Start Development Server
```bash
# Install dependencies first (if needed)
npm install

# Start development server with live reload
gulp
```
The default task starts a BrowserSync server on port 3000, watches for file changes, and automatically rebuilds and reloads.

### Build Tasks (run individually)
```bash
gulp html      # Process HTML includes and copy to build/
gulp sass      # Compile SCSS to CSS (compressed output)
gulp js        # Copy JS files to build/
gulp can__min--js  # Concatenate and minify JS libraries (excludes donate.js)
gulp assets    # Copy all assets (images, etc.) to build/
```

### Production Build
```bash
NODE_ENV=production gulp
```
Set `NODE_ENV=production` to disable sourcemaps in CSS output.

## Architecture

### Source → Build Structure

**Source files** (`app/`):
- `index.html`, `post.html`, `search.json` - Entry HTML/files
- `_include/` - HTML partials for file-include (@@ prefix)
- `_sass/` - SCSS source files
- `assets/` - Images, fonts, JS files

**Built files** (`build/`):
- Processed HTML, CSS, JS
- Compiled/minified assets

### Task Dependencies

The build pipeline order:
1. `js` - Copy JS files
2. `html` - Process HTML includes
3. `sass` - Compile SCSS
4. `assets` - Copy static assets
5. `can__min--js` - Minify library JS

### File Include System

Uses `gulp-file-include` with `@@` prefix:
- `@@include('filename')` includes from `app/_include/`
- Base path is `./app/_include`

### SCSS Architecture

Main entry point: `app/_sass/main.scss`

SCSS modules:
- `mixin/` - Reusable mixins (fonts, media queries)
- `minima/` - Component-specific stylesheets (header, footer, leftMenu, rightAside, rowMenu, etc.)

### Watch Tasks

File watchers trigger rebuilds + BrowserSync reload:
- HTML/includes → `html` task
- SCSS → `sass` task
- Assets → `assets` task
