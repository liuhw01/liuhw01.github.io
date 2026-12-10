const archive = document.getElementById('publication-archive');
const records = archive.querySelector('.archive-records');

function formatBibtex(value = '') {
  return value.replace(/\\_/g, '_').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();
}

function createLink(url, title) {
  const link = document.createElement('a');
  link.href = url;
  link.textContent = title;
  return link;
}

function createCitation(paper) {
  const item = document.createElement('li');
  item.className = 'archive-citation';
  const title = formatBibtex(paper.TITLE);
  const url = formatBibtex(paper.URL || paper.ARXIV);
  if (url) {
    item.append(createLink(url, title));
  } else {
    const label = document.createElement('strong');
    label.textContent = title;
    item.append(label);
  }

  const authors = document.createElement('p');
  formatBibtex(paper.AUTHOR).split(' and ').forEach((name, i) => {
    if (i) authors.append(', ');
    const person = name.split(',').map((part) => part.trim()).reverse().join(' ');
    if (person === 'Hanwei Liu') {
      const highlighted = document.createElement('strong');
      highlighted.textContent = person;
      authors.append(highlighted);
    } else {
      authors.append(person);
    }
  });
  item.append(authors);

  const venue = document.createElement('p');
  venue.textContent = formatBibtex(paper.JOURNAL || paper.BOOKTITLE || paper.SCHOOL || paper.PUBLISHER);
  if (venue.textContent) item.append(venue);

  const resources = document.createElement('p');
  resources.className = 'archive-links';
  for (const [key, label] of [['ARXIV', 'arXiv'], ['PROJECT', 'Project'], ['CODE', 'Code']]) {
    const resource = formatBibtex(paper[key]);
    if (resource && resource !== url) resources.append(createLink(resource, label));
  }
  if (resources.childElementCount) item.append(resources);
  return item;
}

async function renderBibliography() {
  const response = await fetch(archive.dataset.bibtex);
  if (!response.ok) throw new Error('Unable to load the bibliography');
  const parser = new BibtexParser();
  parser.setInput(await response.text());
  parser.bibtex();
  const citations = Object.values(parser.getEntries()).map((paper) => ({
    year: paper.YEAR,
    item: createCitation(paper)
  }));
  for (const item of records.querySelectorAll('[data-publication-year]')) {
    citations.push({ year: item.dataset.publicationYear, item });
  }
  citations.sort((a, b) => Number(b.year) - Number(a.year));

  let year = null;
  let list;
  const fragment = document.createDocumentFragment();
  for (const citation of citations) {
    if (citation.year !== year) {
      year = citation.year;
      const heading = document.createElement('h2');
      heading.id = `publications-${year}`;
      heading.textContent = year;
      list = document.createElement('ul');
      fragment.append(heading, list);
    }
    list.append(citation.item);
  }
  records.replaceChildren(fragment);
}

renderBibliography().catch(() => {
  const message = document.createElement('p');
  message.textContent = 'The bibliography could not load. You can download the BibTeX file above.';
  records.before(message);
});
