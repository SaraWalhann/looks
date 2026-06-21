#!/bin/bash
set -e
echo "Building DNSXplore -> bundle.html"
rm -rf dist .parcel-cache bundle.html
./node_modules/.bin/parcel build index.html --dist-dir dist --no-source-maps --no-autoinstall
node inline.cjs
echo "Done -> bundle.html"
