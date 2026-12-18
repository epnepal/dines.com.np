# dines.com.np — academic website
The published Sites deployment is the static export at `dist/`. Sites does not provide a conventional PHP runtime. The Laravel 12 source is an equivalent single-route site, using a Blade view in `resources/views/home.blade.php` and styles/scripts in `public/assets/`.

## Laravel hosting (requires PHP 8.2+, Composer and Laravel-compatible web hosting)
1. Run `composer install`.
2. Copy `.env.example` to `.env`.
3. Run `php artisan key:generate`.
4. Run `php artisan serve` locally. Set the production web root to `public/`, use APP_ENV=production, APP_DEBUG=false, and configure HTTPS and APP_URL accordingly.
5. Synchronize edits to the Blade view and public assets with the static distribution before publishing to Sites.

PHP/Composer are unavailable in the Sites build environment, so the Laravel scaffolding is not runtime-tested. No database is required. Publications and professional details are based on the linked institutional and publication sources. The optional portrait is sourced from Aarhus University (2017); replace with a current authorized local portrait before public use.

## GitHub Pages
The `docs/` folder contains the static site. Push this project to a GitHub repository, then go to Settings > Pages > Build and deployment. Choose Deploy from a branch, select the main branch and /docs, and Save. GitHub Pages runs the static version only; it does not run the Laravel PHP source.

Once the Pages site is deployed, configure dines.com.np as the custom domain in Settings > Pages, and follow the GitHub DNS and ownership-verification instructions. Do not change DNS until you have checked any existing website or email services.
# dines.com.np
