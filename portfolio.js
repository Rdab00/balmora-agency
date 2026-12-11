const h = React.createElement;
const opleidingen = [
  { naam: 'CMD', status: 'Nu bezig', tekst: 'Bij Communication and Multimedia Design verdiep ik me in het ontwerpen van digitale ervaringen. Ik vind het interessant om ideeën te testen en ze met feedback verder te brengen.' },
  { naam: 'FDND', status: 'Afgerond', tekst: 'Bij Frontend Design & Development leerde ik websites bouwen met HTML, CSS en JavaScript, met aandacht voor toegankelijkheid en werken in een team.' }
];

function Opleiding({ naam, status, tekst }) {
  return h('article', null,
    h('span', { className: 'status' }, status),
    h('h3', null, naam),
    h('p', null, tekst)
  );
}

function Hero() {
  const title = React.useRef(null);

  React.useLayoutEffect(() => {
    const lines = [...title.current.children];

    function fitTitle() {
      lines.forEach(line => {
        const word = line.firstElementChild;
        const width = line.clientWidth / word.offsetWidth;
        const height = line.clientHeight / word.offsetHeight;
        word.style.transform = 'scale(' + width + ', ' + Math.min(height * .85, width * 1.65) + ')';
      });
    }

    fitTitle();
    const observer = new ResizeObserver(fitTitle);
    observer.observe(title.current);
    document.fonts.ready.then(fitTitle);
    return () => observer.disconnect();
  }, []);

  return h('section', { className: 'hero', id: 'boven', 'aria-labelledby': 'titel' },
    h('h1', { className: 'hero-title', id: 'titel', ref: title, 'aria-label': 'Frontend developer' },
      h('span', { className: 'line', 'aria-hidden': true }, h('span', { className: 'word' }, 'FRONTEND')),
      h('span', { className: 'line', 'aria-hidden': true }, h('span', { className: 'word' }, 'DEVELOPER'))
    ),
    h('div', { className: 'hero-caption' }, h('p', null, 'Badr Amara'), h('p', null, 'CMD-student in Amsterdam')),
    h('header', null,
      h('a', { className: 'logo', href: '#boven' }, 'BADEV'),
      h('nav', { 'aria-label': 'Hoofdnavigatie' },
        h('a', { href: '#over', className: 'action' }, 'Over mij'),
        h('a', { href: '#opleiding', className: 'action' }, 'Opleiding'),
        h('a', { href: '#werk', className: 'action' }, 'Mijn werk')
      )
    )
  );
}

const projecten = [
  { naam: 'Buurtcampus Oost', tekst: 'Een prototype dat ik met mijn team maakte voor de Stekjesbieb, waar buurtbewoners plantenstekjes kunnen ruilen.', url: 'https://buurtcampus-oost-components.vercel.app/', repo: 'https://github.com/Rdab00/buurtcampus-web' },
  { naam: 'Visual Thinking', tekst: 'Een onderwijsplatform met lesmateriaal waarmee docenten visueel denken in hun lessen kunnen toepassen.', url: 'https://visual-thinking-three.vercel.app/', repo: 'https://github.com/Rdab00/visual-thinking' }
];

function Project({ naam, tekst, url, repo }) {
  return h('article', { className: 'project' },
    h('h3', null, naam),
    h('p', null, tekst),
    h('nav', { 'aria-label': naam },
      h('a', { href: url, className: 'action', 'aria-label': 'Bekijk ' + naam }, 'Bekijk website'),
      h('a', { href: repo, className: 'action', 'aria-label': naam + ' op GitHub' }, 'GitHub')
    )
  );
}

function App() {
  return h(React.Fragment, null,
    h('main', null,
      h(Hero),
      h('section', { className: 'about section', id: 'over' },
        h('div', { className: 'wrap two-col' },
          h('h2', null, 'Ik blijf graag leren.'),
          h('div', null,
            h('p', null, 'Hoi, ik ben Badr. Ik ben leergierig en leer het liefst door iets te maken. Ik vind het leuk om een idee uit te proberen, feedback te krijgen en het daarna beter te bouwen.'),
            h('p', null, 'Ik heb FDND afgerond en studeer nu CMD. Daar wil ik beter begrijpen hoe mensen een website gebruiken en hoe ik daarop kan inspelen met mijn ontwerp.')
          )
        )
      ),
      h('section', { className: 'wrap section', id: 'opleiding' },
        h('h2', null, 'Mijn opleiding'),
        h('div', { className: 'education' }, opleidingen.map(item => h(Opleiding, { key: item.naam, ...item })))
      ),
      h('section', { className: 'wrap section', id: 'werk' },
        h('h2', null, 'Mijn werk'),
        h('div', { className: 'projects' }, projecten.map(item => h(Project, { key: item.naam, ...item })))
      )
    ),
    h('footer', { className: 'wrap' },
      h('a', { className: 'logo', href: '#boven' }, 'BADEV'),
      h('a', { href: 'https://github.com/Rdab00' }, 'GitHub')
    )
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App));
