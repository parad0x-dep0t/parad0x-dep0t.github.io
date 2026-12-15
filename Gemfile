source "https://rubygems.org"

# GitHub Pages — this pins Jekyll and plugins to the exact versions
# GitHub's build servers use, so local builds match what gets deployed.
gem "github-pages", group: :jekyll_plugins

# If you ever build/deploy yourself instead of via github.com,
# you can drop github-pages and use jekyll directly:
# gem "jekyll", "~> 3.10"

gem "webrick", "~> 1.8" # needed for `jekyll serve` on Ruby 3+

group :jekyll_plugins do
  gem "jekyll-feed"
  gem "jekyll-seo-tag"
  gem "jekyll-sitemap"
end
