const projects = [
{title: 'Portfolio', desc: 'Site personnel en HTML/CSS/JS', tags: ['web','html']},
{title: 'App de suivi', desc: 'Application de gestion', tags: ['python','flask']},
{title: 'API Rest', desc: 'API pour mobile', tags: ['node','express']}
];


document.getElementById('year').textContent = new Date().getFullYear();


const grid = document.getElementById('projectsGrid');
projects.forEach(p => {
const el = document.createElement('div');
el.className = 'project';
el.innerHTML = `
<h3>${p.title}</h3>
<p>${p.desc}</p>
<div>${p.tags.map(t => `<span class="badge">${t}</span>`).join(' ')}</div>
`;
grid.appendChild(el);
});


// Formulaire : simulation d'envoi
const form = document.getElementById('contactForm');
const result = document.getElementById('formResult');
form.addEventListener('submit', (e) => {
e.preventDefault();
const formData = new FormData(form);
result.textContent = `Merci ${formData.get('name')} — message reçu.`;
form.reset();
});