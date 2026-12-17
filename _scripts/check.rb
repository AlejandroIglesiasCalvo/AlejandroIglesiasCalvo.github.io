# frozen_string_literal: true

# Check only the public output. The private document catalogue lives elsewhere.
require 'json'
require 'open3'
require 'yaml'

root = File.expand_path(ARGV.fetch(0, '_site'))
foci = %w[backend lead fullstack platform cloud ai]
projects = YAML.safe_load_file('_data/selected.yml').map { |project| project.fetch('id') }
abort 'Duplicate project ID' unless projects.uniq.size == projects.size
YAML.safe_load_file('_data/focus.yml').each do |profile|
  abort "Invalid order for #{profile.fetch('id')}" unless profile.fetch('order').sort == projects.sort
end
%w[es en].each do |lang|
  page = File.read(File.join(root, lang == 'es' ? 'index.html' : 'en/index.html'))
  abort 'Wrong language' unless page.include?(%(<html lang="#{lang}">))
  ids = page.scan(/\bid="([^"]+)"/).flatten
  abort 'Duplicate HTML or SVG IDs' unless ids.size == ids.uniq.size
  abort 'Incomplete profile controls' unless page.scan(/data-choice="([^"]+)"/).flatten.sort == foci.sort
  abort 'Incomplete projects' unless page.scan(/data-case="([^"]+)"/).flatten.sort == projects.sort
  refs = page.scan(/(?:aria-controls="|href="#)([^"]+)"/).flatten
  abort "Invalid references #{refs - ids}" unless (refs - ids).empty?
  metadata = JSON.parse(page.match(%r{<script type="application/ld\+json">(.+?)</script>}m)[1])
  abort 'Missing profile metadata' unless metadata['@type'] == 'Person'
  page.scan(%r{(?:href|src)="(/[^"?#]*)"}).flatten.each do |url|
    path = File.join(root, url)
    abort "Missing local link #{url}" unless File.exist?(path)
  end
  cv = "assets/cv/#{lang}/Alejandro-Iglesias-Calvo-CV.pdf"
  pdf = File.join(root, cv)
  abort "Invalid public CV #{lang}" unless File.binread(pdf, 5) == '%PDF-' && !File.symlink?(pdf)
  body, status = Open3.capture2('pdftotext', '-layout', pdf, '-')
  pages = body.split("\f").reject { |text| text.strip.empty? }
  headline = lang == 'es' ? 'Ingeniero sénior de software' : 'Senior Software Engineer'
  abort 'Expected a two-page public CV' unless status.success? && pages.size == 2 && pages.first.include?(headline)
  abort 'Private contact or profile URL in CV' if body.match?(/@|\+34|\?focus=|cv-candidaturas/)
  abort 'Missing main download' unless page.include?(%(href="/#{cv}" download title=))
  abort 'Unexpected private URL' if page.match?(%r{https?://(?:localhost|127\.0\.0\.1|10\.\d+\.|192\.168\.)|/home/ale/|cv-candidaturas|ghp_[A-Za-z0-9]+}i)
end
puts 'Portfolio verified: 2 languages, 6 specialisations, projects, links, metadata and public PDFs.'
