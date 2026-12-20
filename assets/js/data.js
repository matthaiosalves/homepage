const projects = [
    {
        imgSrc: "assets/img/promocaovoltaasaulas.com.br.png",
        subtitle: "Web",
        title: "Disney - Volta as aulas",
        link: "assets/img/promocaovoltaasaulas.com.br.png"
    },
    {
        imgSrc: "assets/img/cadfiber.webp",
        subtitle: "Web",
        title: "Cadfiber",
        link: "//cadfiber.com/"
    },
    {
        imgSrc: "assets/img/maquira.jpg",
        subtitle: "Web",
        title: "Maquira Dental Group",
        link: "//maquira.com.br/"
    },
    {
        imgSrc: "assets/img/pactoglobal.jpg",
        subtitle: "Web",
        title: "Pacto Global - Rede Brasil",
        link: "//www.pactoglobal.org.br/"
    },
    {
        imgSrc: "assets/img/cop30-pacto.jpg",
        subtitle: "Web",
        title: "COP30 - Pacto Global",
        link: "//cop30.pactoglobal.org.br/"
    },
    {
        imgSrc: "assets/img/lucastaveirapage.png",
        subtitle: "Web",
        title: "Lucas Taveira Advogados",
        link: "//lucastaveiraadvogados.com.br/"
    },
    {
        imgSrc: "assets/img/arcoeducacaopage.png",
        subtitle: "Web",
        title: "Arco Educação",
        link: "//arcoeducacao.com.br/esg/"
    },
    {
        imgSrc: "assets/img/fatalmodel.png",
        subtitle: "Web",
        title: "Torcedor Fatal",
        link: "assets/img/torcedorfatalpage.png"
    },
    {
        imgSrc: "assets/img/desafioxpnba.png",
        subtitle: "Web",
        title: "Desafio impossível XP/NBA",
        link: "assets/img/desafioxpnbapage.png"
    },
    {
        imgSrc: "assets/img/pedidosdeservico.jpg",
        subtitle: "Web / Mobile",
        title: "Pedidos de serviço - Marinha do Brasil (SPI)",
        link: "//marcosdt.netlify.app/"
    },
    {
        imgSrc: "assets/img/madeiramadeira.webp",
        subtitle: "Web / Mobile",
        title: "Madeira Madeira",
        link: "assets/img/madeiramadeira.webp"
    },
    {
        imgSrc: "assets/img/disneymoana.webp",
        subtitle: "Web / Mobile",
        title: "Disney - Moana",
        link: "assets/img/disneymoana.webp"
    },
    {
        imgSrc: "assets/img/multicoisa.webp",
        subtitle: "Web / Mobile",
        title: "Multicoisas",
        link: "assets/img/multicoisa.webp"
    },
    {
        imgSrc: "assets/img/sodiediadospais.webp",
        subtitle: "Web / Mobile",
        title: "Sodiê - Dia dos pais",
        link: "assets/img/sodiediadospais.webp"
    },
    {
        imgSrc: "assets/img/coletepremiado.webp",
        subtitle: "Web / Mobile",
        title: "XP Investimentos - Colete premiado",
        link: "assets/img/coletepremiado.webp"
    },
];

const skills = [
    { title: "Back-end", items: "PHP (Laravel, CakePHP, WordPress), Node.js, Python, APIs REST e GraphQL, JWT, OAuth" },
    { title: "Front-end", items: "React, Vue, Nuxt, TypeScript, Tailwind CSS, Bootstrap" },
    { title: "Dados", items: "MySQL, PostgreSQL, MongoDB, Redis" },
    { title: "Infra e DevOps", items: "Docker, AWS (S3, EC2, Lambda, SQS, SNS, RDS), Nginx, GitHub Actions, GitLab CI" },
    { title: "Arquitetura", items: "Microsserviços, MVC, MVVM, SOLID, Clean Code, Design Patterns" },
    { title: "Otimização e IA", items: "Modelagem matemática, Gurobi integrado a Laravel e Python, LangChain" },
];

// Do mais recente para o mais antigo. O texto de cada um está em artigos/<slug>.html.
const articles = [
    {"slug": "gurobi-python-otimizacao", "tags": "Otimização · Gurobi · Python", "title": "Sua planilha testa opções. Um otimizador prova qual é a melhor", "summary": "Um modelo de programação inteira em Gurobi e Python, do problema ao resultado."},
    {"slug": "ddd-regra-de-negocio", "tags": "DDD · Arquitetura · PHP", "title": "Seu if de status está em seis lugares. DDD começa por aí", "summary": "Como tirar a regra de negócio dos controllers e colocá-la onde ela não pode ser burlada."},
    {"slug": "fila-de-emails-wordpress", "tags": "WordPress · PHP", "title": "O formulário disse “enviado”. O e-mail nunca chegou", "summary": "Uma fila no estilo do Laravel dentro do WordPress, com novas tentativas e WP-CLI."},
    {"slug": "blocos-gutenberg-acf", "tags": "WordPress · ACF · Vite", "title": "Criar um bloco não deveria começar no functions.php", "summary": "Um tema em que cada pasta é um bloco, com registro automático e gerador por linha de comando."},
    {"slug": "instalacao-laravel-um-comando", "tags": "Laravel", "title": "Clonou o projeto e perdeu a manhã configurando?", "summary": "O que o php artisan app:install faz para preparar o app-demandas."},
    {"slug": "links-slideshow-jetpack", "tags": "Open source · Jetpack", "title": "O slideshow não aceitava links. Em vez de esperar, propus um caminho", "summary": "A solução com ACF que propus à equipe do Jetpack, e o que eu reforçaria nela."},
];

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
}

function createProjectCard(project) {
    const card = el('a', 'card work');
    card.href = project.link;
    card.target = '_blank';
    card.rel = 'noopener';

    const img = el('img');
    img.src = project.imgSrc;
    img.alt = '';
    img.loading = 'lazy';

    const body = el('div', 'work__body');
    body.append(el('h3', '', project.title), el('span', 'card__meta', project.subtitle));
    card.append(img, body);
    return card;
}

function createSkillCard(skill) {
    const card = el('div', 'card');
    card.append(el('h3', '', skill.title), el('p', '', skill.items));
    return card;
}

function createArticleCard(article, base) {
    const card = el('a', 'card');
    card.href = `${base}${article.slug}.html`;
    card.append(
        el('span', 'card__meta', article.tags),
        el('h3', '', article.title),
        el('p', '', article.summary),
        el('span', 'card__link', 'Ler artigo →')
    );
    return card;
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('projects')?.append(...projects.map(createProjectCard));
    document.getElementById('skills')?.append(...skills.map(createSkillCard));

    const list = document.getElementById('articles');
    list?.append(...articles.map(article => createArticleCard(article, list.dataset.base)));
});
