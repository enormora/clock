export PATH := './node_modules/.bin:' + env_var('PATH')

default:
    @just --list

compile:
    tsc --build

eslint *OPTIONS:
    eslint . --cache --cache-location "./target/eslintcache" --cache-strategy content --max-warnings 0 {{OPTIONS}}

eslint-fix: (eslint '--fix')

lint-filename:
    ls-lint -config tool-configurations/ls-lint.yml

lint-dependencies:
    depcruise source tool-configurations eslint.config.js packtory.config.js --config tool-configurations/dependency-cruiser.config.js

lint-unused-code:
    knip --config tool-configurations/knip.json
    knip --config tool-configurations/knip.json --production

lint-duplication:
    jscpd source --config tool-configurations/jscpd.json

lint: eslint lint-filename lint-dependencies lint-unused-code lint-duplication

lint-fix: eslint-fix

test-unit:
    mocha --config mocha.config.json

test-unit-coverage:
    c8 just test-unit

test: test-unit-coverage packtory-dry-run

packtory-dry-run: compile
    packtory publish

release-plan: compile
    packtory release

release-diff: compile
    packtory release-diff

changelog: compile
    packtory changelog

prepare-release: compile
    packtory release-pull-request maintain --no-dry-run

validate-release-pr:
    packtory release-pull-request validate

authorize-release-publish *OPTIONS:
    packtory release-pull-request authorize-publish {{OPTIONS}}

publish-release: compile
    packtory release --publish --tag --push --github-release --no-dry-run
