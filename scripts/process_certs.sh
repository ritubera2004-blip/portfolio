#!/bin/bash
set -e
mkdir -p public/certificates
rm -f /tmp/cert-*.jpg

# slug|source pdf filename
certs=(
"agentic-ai|Agentic AI-certificate (1).pdf"
"ai-creativity|AI Creativity -certificate (1).pdf"
"ai-for-productivity|AI for Productivity -certificate (1).pdf"
"ai-in-spreadsheets|AI in Spreadsheets -certificate (1).pdf"
"ai-literacy-essentials|AI Literacy Essentials-certificate (1).pdf"
"ai-powered-cybersecurity|AI Powered Cybersecurity -certificate (1).pdf"
"design-thinking-ux-ui|Design Thinking & UX_UI-certificate.pdf"
"entrepreneurship-innovation|Entrepreneurship & Innovation-certificate (1).pdf"
"information-media-literacy|Information & Media Literacy-certificate (1).pdf"
"prompt-engineering|Prompt Engineering for Study and Work-certificate (1).pdf"
"statistics-foundations-3|CertificateOfCompletion_Statistics Foundations 3 Using Data Sets.pdf"
"statistics-foundations-4|CertificateOfCompletion_Statistics Foundations 4 Advanced Topics.pdf"
)

for entry in "${certs[@]}"; do
  IFS='|' read -r slug src <<< "$entry"
  echo "Rendering: $slug  <-  $src"
  pdftoppm -jpeg -r 150 -singlefile -f 1 -l 1 "upload/$src" "/tmp/cert-$slug" 2>/dev/null
  cp "upload/$src" "public/certificates/cert-$slug.pdf"
done
echo "Rendered $(ls /tmp/cert-*.jpg | wc -l) images, copied $(ls public/certificates/*.pdf | wc -l) PDFs"
