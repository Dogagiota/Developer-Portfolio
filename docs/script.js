document.addEventListener('DOMContentLoaded', () => {
	const menuToggle = document.querySelector('.dev-menu-toggle');
	const mainNav = document.querySelector('#developer-nav');
	const languageSelect = document.querySelector('#language-select');

	const translations = {
		'en': {},
		'pt-BR': {
			'Skip to content': 'Ir para o conteúdo',
			'Matheus Jochem, home': 'Matheus Jochem, início',
			'Open navigation': 'Abrir navegação',
			'Close navigation': 'Fechar navegação',
			'About': 'Sobre', 'Tech stack': 'Tecnologias', 'Projects': 'Projetos', 'Services': 'Serviços', 'Contact': 'Contato',
			'FULL-STACK DEVELOPER': 'DESENVOLVEDOR FULL-STACK', 'SOFTWARE ENGINEERING': 'ENGENHARIA DE SOFTWARE',
			'Building ideas into': 'Transformando ideias em', 'functional software.': 'software funcional.',
			"I'm Matheus, a Full-Stack Developer focused on building web applications, mobile solutions, and software systems.": 'Sou Matheus, Desenvolvedor Full-Stack focado em aplicações web, soluções mobile e sistemas de software.',
			'Explore projects': 'Explorar projetos', 'Contact me': 'Entre em contato', 'Scroll to explore': 'Role para explorar',
			'DEVELOPER PROFILE': 'PERFIL DE DESENVOLVEDOR', 'BUILDING ACROSS THE STACK': 'CONSTRUINDO EM TODA A PILHA',
			'ABOUT': 'SOBRE', 'A PRACTICAL, END-TO-END APPROACH': 'UMA ABORDAGEM PRÁTICA DE PONTA A PONTA',
			'I like understanding how the whole system works.': 'Gosto de entender como o sistema inteiro funciona.',
			"I'm a Full-Stack Developer who enjoys building complete applications and solving problems across the stack. My experience includes mobile development, web technologies, relational databases, API integrations, Linux environments, and hardware projects.": 'Sou Desenvolvedor Full-Stack e gosto de criar aplicações completas e resolver problemas em toda a pilha. Minha experiência inclui desenvolvimento mobile, tecnologias web, bancos de dados relacionais, integração de APIs, ambientes Linux e projetos com hardware.',
			'I focus on functionality, maintainable code, usability, and practical solutions. My portfolio reflects the projects and skills I have actually worked with, without overstating commercial experience.': 'Meu foco é funcionalidade, código sustentável, usabilidade e soluções práticas. Este portfólio apresenta os projetos e conhecimentos que trabalhei de fato, sem exagerar minha experiência comercial.',
			'From interface to database,': 'Da interface ao banco de dados,', 'from code to connected hardware.': 'do código ao hardware conectado.',
			'TOOLS I WORK WITH': 'FERRAMENTAS QUE UTILIZO', 'Technical toolkit': 'Ferramentas técnicas', 'Technologies and concepts used across my projects. No ratings, just the tools I work with.': 'Tecnologias e conceitos usados nos meus projetos. Sem níveis, apenas as ferramentas com que trabalho.',
			'Programming languages': 'Linguagens de programação', 'Frameworks & libraries': 'Frameworks e bibliotecas', 'Data & APIs': 'Dados e APIs', 'Web development': 'Desenvolvimento web', 'Mobile development': 'Desenvolvimento mobile', 'Hardware & embedded systems': 'Hardware e sistemas embarcados', 'Tools & environment': 'Ferramentas e ambiente',
			'Relational databases': 'Bancos de dados relacionais', 'Database modeling': 'Modelagem de banco de dados', 'CRUD operations': 'Operações CRUD', 'REST API integration': 'Integração com APIs REST', 'Full-Stack Development': 'Desenvolvimento Full-Stack', 'Frontend development': 'Desenvolvimento frontend', 'Backend development': 'Desenvolvimento backend', 'Responsive applications': 'Aplicações responsivas', 'Authentication systems': 'Sistemas de autenticação', 'Server-side logic': 'Lógica no servidor', 'Android development': 'Desenvolvimento Android', 'Local database integration': 'Integração com banco de dados local', 'Mobile architecture': 'Arquitetura mobile', 'Sensor integration': 'Integração de sensores', 'I2C communication': 'Comunicação I2C', 'Embedded programming': 'Programação embarcada', 'Robotics & automation': 'Robótica e automação', 'Terminal & command line': 'Terminal e linha de comando',
			'SELECTED WORK & PROJECT AREAS': 'TRABALHOS SELECIONADOS E ÁREAS DE PROJETOS', 'Built to solve real problems.': 'Criados para resolver problemas reais.', 'Two featured projects, plus dedicated spaces for future web and experimental work.': 'Dois projetos em destaque, além de espaços para futuros trabalhos web e experimentos.',
			'Mobile application': 'Aplicação mobile', 'Robotics & embedded systems': 'Robótica e sistemas embarcados', 'SCREENSHOT PLACEHOLDER': 'ESPAÇO PARA CAPTURA DE TELA', 'Add real screenshots when available.': 'Adicione capturas reais quando estiverem disponíveis.',
			'A fishing products marketplace that connects sellers and customers through a Flutter application.': 'Um marketplace de produtos de pesca que conecta vendedores e clientes por meio de uma aplicação Flutter.', 'Technical details': 'Detalhes técnicos', 'Repository link to add': 'Link do repositório a adicionar',
			'The application brings customer and seller workflows together. Seller-facing product CRUD and customer-facing product discovery and cart flows are supported by local SQLite persistence; EmailJS is integrated for email-related workflows.': 'A aplicação reúne os fluxos de clientes e vendedores. O CRUD de produtos para vendedores e a busca de produtos e carrinho para clientes usam persistência local com SQLite; o EmailJS é integrado aos fluxos de e-mail.',
			'Separate customer and seller experiences': 'Experiências separadas para clientes e vendedores', 'Product registration, visualization, and management': 'Cadastro, visualização e gerenciamento de produtos', 'Shopping cart and persistent local data with SQLite': 'Carrinho de compras e dados locais persistentes com SQLite', 'Email integration using EmailJS': 'Integração de e-mail usando EmailJS',
			'An autonomous robot developed for the Brazilian Robotics Olympiad (OBR), focused on navigation and rescue tasks.': 'Um robô autônomo desenvolvido para a Olimpíada Brasileira de Robótica (OBR), focado em navegação e tarefas de resgate.',
			'The build combines an Arduino Mega 2560 with an I2C sensor bus, a PCA9548A multiplexer for multiple TCS34725 color sensors, ultrasonic distance sensing, an MPU-6050, and an L298N motor driver.': 'A construção combina Arduino Mega 2560, barramento I2C, multiplexador PCA9548A para vários sensores TCS34725, sensores ultrassônicos, MPU-6050 e ponte H L298N.',
			'Line following and color identification': 'Seguimento de linha e identificação de cores', 'I2C communication across multiple sensors': 'Comunicação I2C entre vários sensores', 'Obstacle detection with ultrasonic sensors': 'Detecção de obstáculos com sensores ultrassônicos', 'Motor control and navigation logic for rescue scenarios': 'Controle de motores e lógica de navegação para cenários de resgate',
			'Project collection': 'Coleção de projetos', 'PROJECT COLLECTION': 'COLEÇÃO DE PROJETOS', 'Web development': 'Desenvolvimento web', 'A space for completed websites, Laravel applications, landing pages, and API-driven projects as they are published.': 'Um espaço para websites concluídos, aplicações Laravel, landing pages e projetos com APIs à medida que forem publicados.', 'Personal & experimental': 'Projetos pessoais e experimentos', 'A flexible space for small applications, API and database experiments, Linux tooling, automation scripts, and open-source contributions.': 'Um espaço flexível para pequenos aplicativos, experimentos com APIs e bancos de dados, ferramentas Linux, scripts de automação e contribuições open-source.', 'Discuss a project': 'Conversar sobre um projeto',
			'WAYS I CAN HELP': 'COMO POSSO AJUDAR', 'Services': 'Serviços', 'Practical development support, scoped to the needs of each project.': 'Suporte prático de desenvolvimento, adaptado às necessidades de cada projeto.',
			'Full-Stack Web Development': 'Desenvolvimento Web Full-Stack', 'Web applications built across the interface, server-side logic, and data layer.': 'Aplicações web construídas em toda a interface, lógica do servidor e camada de dados.', 'Website Development': 'Desenvolvimento de Websites', 'Responsive websites with clear structure and maintainable implementation.': 'Websites responsivos com estrutura clara e implementação sustentável.', 'Landing Page Development': 'Desenvolvimento de Landing Pages', 'Focused pages for products, services, and project launches.': 'Páginas focadas em produtos, serviços e lançamentos.', 'Backend Development': 'Desenvolvimento Backend', 'Server-side features, application logic, and data workflows.': 'Recursos no servidor, lógica de aplicação e fluxos de dados.', 'Laravel Applications': 'Aplicações Laravel', 'Laravel features and applications shaped around practical requirements.': 'Recursos e aplicações Laravel adaptados a requisitos práticos.', 'Flutter Mobile Applications': 'Aplicações Mobile em Flutter', 'Cross-platform mobile experiences with local data integration.': 'Experiências mobile multiplataforma com integração de dados locais.', 'API Development & Integration': 'Desenvolvimento e Integração de APIs', 'REST API connections and application-to-service integrations.': 'Conexões REST API e integrações entre aplicações e serviços.', 'Database Integration': 'Integração de Banco de Dados', 'Relational data modeling, SQLite integration, and CRUD workflows.': 'Modelagem de dados relacionais, integração SQLite e fluxos CRUD.', 'Bug Fixing & Maintenance': 'Correção de Bugs e Manutenção', 'Targeted troubleshooting, fixes, and improvements to existing software.': 'Diagnóstico direcionado, correções e melhorias em software existente.', 'Automation & Arduino Programming': 'Automação e Programação Arduino', 'Embedded logic, sensor integration, and practical automation prototypes.': 'Lógica embarcada, integração de sensores e protótipos práticos de automação.',
			'HAVE A PROJECT IN MIND?': 'TEM UM PROJETO EM MENTE?', "Let's build something useful.": 'Vamos construir algo útil.', "Tell me what you're working on. I'm open to freelance projects, collaborations, and professional opportunities.": 'Conte-me no que está trabalhando. Estou aberto a projetos freelance, colaborações e oportunidades profissionais.', 'EMAIL': 'E-MAIL', 'LINKEDIN': 'LINKEDIN', 'Connect with me': 'Conecte-se comigo', 'Back to top': 'Voltar ao topo'
		},
		'es': {
			'Skip to content': 'Ir al contenido', 'Matheus Jochem, home': 'Matheus Jochem, inicio', 'Open navigation': 'Abrir navegación', 'Close navigation': 'Cerrar navegación',
			'About': 'Sobre mí', 'Tech stack': 'Tecnologías', 'Projects': 'Proyectos', 'Services': 'Servicios', 'Contact': 'Contacto', 'FULL-STACK DEVELOPER': 'DESARROLLADOR FULL-STACK', 'SOFTWARE ENGINEERING': 'INGENIERÍA DE SOFTWARE',
			'Building ideas into': 'Convirtiendo ideas en', 'functional software.': 'software funcional.', "I'm Matheus, a Full-Stack Developer focused on building web applications, mobile solutions, and software systems.": 'Soy Matheus, Desarrollador Full-Stack especializado en aplicaciones web, soluciones móviles y sistemas de software.', 'Explore projects': 'Explorar proyectos', 'Contact me': 'Contáctame', 'Scroll to explore': 'Desliza para explorar',
			'DEVELOPER PROFILE': 'PERFIL DE DESARROLLADOR', 'BUILDING ACROSS THE STACK': 'CONSTRUYENDO EN TODA LA PILA', 'ABOUT': 'SOBRE MÍ', 'A PRACTICAL, END-TO-END APPROACH': 'UN ENFOQUE PRÁCTICO DE PUNTA A PUNTA', 'I like understanding how the whole system works.': 'Me gusta entender cómo funciona el sistema completo.',
			"I'm a Full-Stack Developer who enjoys building complete applications and solving problems across the stack. My experience includes mobile development, web technologies, relational databases, API integrations, Linux environments, and hardware projects.": 'Soy Desarrollador Full-Stack y disfruto creando aplicaciones completas y resolviendo problemas en toda la pila. Mi experiencia incluye desarrollo móvil, tecnologías web, bases de datos relacionales, integración de APIs, entornos Linux y proyectos con hardware.', 'I focus on functionality, maintainable code, usability, and practical solutions. My portfolio reflects the projects and skills I have actually worked with, without overstating commercial experience.': 'Me centro en la funcionalidad, el código mantenible, la usabilidad y las soluciones prácticas. Este portafolio refleja los proyectos y conocimientos con los que he trabajado, sin exagerar la experiencia comercial.', 'From interface to database,': 'De la interfaz a la base de datos,', 'from code to connected hardware.': 'del código al hardware conectado.',
			'TOOLS I WORK WITH': 'HERRAMIENTAS QUE UTILIZO', 'Technical toolkit': 'Herramientas técnicas', 'Technologies and concepts used across my projects. No ratings, just the tools I work with.': 'Tecnologías y conceptos utilizados en mis proyectos. Sin niveles, solo las herramientas con las que trabajo.',
			'Programming languages': 'Lenguajes de programación', 'Frameworks & libraries': 'Frameworks y bibliotecas', 'Data & APIs': 'Datos y APIs', 'Web development': 'Desarrollo web', 'Mobile development': 'Desarrollo móvil', 'Hardware & embedded systems': 'Hardware y sistemas embebidos', 'Tools & environment': 'Herramientas y entorno', 'Relational databases': 'Bases de datos relacionales', 'Database modeling': 'Modelado de bases de datos', 'CRUD operations': 'Operaciones CRUD', 'REST API integration': 'Integración de APIs REST', 'Full-Stack Development': 'Desarrollo Full-Stack', 'Frontend development': 'Desarrollo frontend', 'Backend development': 'Desarrollo backend', 'Responsive applications': 'Aplicaciones responsivas', 'Authentication systems': 'Sistemas de autenticación', 'Server-side logic': 'Lógica del servidor', 'Android development': 'Desarrollo Android', 'Local database integration': 'Integración con bases de datos locales', 'Mobile architecture': 'Arquitectura móvil', 'Sensor integration': 'Integración de sensores', 'I2C communication': 'Comunicación I2C', 'Embedded programming': 'Programación embebida', 'Robotics & automation': 'Robótica y automatización', 'Terminal & command line': 'Terminal y línea de comandos',
			'SELECTED WORK & PROJECT AREAS': 'TRABAJOS SELECCIONADOS Y ÁREAS DE PROYECTOS', 'Built to solve real problems.': 'Creados para resolver problemas reales.', 'Two featured projects, plus dedicated spaces for future web and experimental work.': 'Dos proyectos destacados, además de espacios para futuros trabajos web y experimentos.',
			'Mobile application': 'Aplicación móvil', 'Robotics & embedded systems': 'Robótica y sistemas embebidos', 'SCREENSHOT PLACEHOLDER': 'ESPACIO PARA CAPTURA DE PANTALLA', 'Add real screenshots when available.': 'Añade capturas reales cuando estén disponibles.', 'A fishing products marketplace that connects sellers and customers through a Flutter application.': 'Un mercado de productos de pesca que conecta vendedores y clientes mediante una aplicación Flutter.', 'Technical details': 'Detalles técnicos', 'Repository link to add': 'Enlace del repositorio por añadir',
			'The application brings customer and seller workflows together. Seller-facing product CRUD and customer-facing product discovery and cart flows are supported by local SQLite persistence; EmailJS is integrated for email-related workflows.': 'La aplicación reúne los flujos de clientes y vendedores. El CRUD de productos para vendedores y la búsqueda de productos y el carrito para clientes usan persistencia local con SQLite; EmailJS se integra en los flujos de correo.', 'Separate customer and seller experiences': 'Experiencias separadas para clientes y vendedores', 'Product registration, visualization, and management': 'Registro, visualización y gestión de productos', 'Shopping cart and persistent local data with SQLite': 'Carrito de compras y datos locales persistentes con SQLite', 'Email integration using EmailJS': 'Integración de correo usando EmailJS',
			'An autonomous robot developed for the Brazilian Robotics Olympiad (OBR), focused on navigation and rescue tasks.': 'Un robot autónomo desarrollado para la Olimpiada Brasileña de Robótica (OBR), enfocado en navegación y tareas de rescate.', 'The build combines an Arduino Mega 2560 with an I2C sensor bus, a PCA9548A multiplexer for multiple TCS34725 color sensors, ultrasonic distance sensing, an MPU-6050, and an L298N motor driver.': 'La construcción combina Arduino Mega 2560, bus I2C, multiplexor PCA9548A para varios sensores TCS34725, sensores ultrasónicos, MPU-6050 y controlador L298N.', 'Line following and color identification': 'Seguimiento de línea e identificación de colores', 'I2C communication across multiple sensors': 'Comunicación I2C entre varios sensores', 'Obstacle detection with ultrasonic sensors': 'Detección de obstáculos con sensores ultrasónicos', 'Motor control and navigation logic for rescue scenarios': 'Control de motores y lógica de navegación para escenarios de rescate',
			'Project collection': 'Colección de proyectos', 'PROJECT COLLECTION': 'COLECCIÓN DE PROYECTOS', 'A space for completed websites, Laravel applications, landing pages, and API-driven projects as they are published.': 'Un espacio para sitios web terminados, aplicaciones Laravel, landing pages y proyectos con APIs a medida que se publiquen.', 'Personal & experimental': 'Proyectos personales y experimentales', 'A flexible space for small applications, API and database experiments, Linux tooling, automation scripts, and open-source contributions.': 'Un espacio flexible para pequeñas aplicaciones, experimentos con APIs y bases de datos, herramientas Linux, scripts de automatización y contribuciones open source.', 'Discuss a project': 'Hablar sobre un proyecto',
			'WAYS I CAN HELP': 'CÓMO PUEDO AYUDAR', 'Services': 'Servicios', 'Practical development support, scoped to the needs of each project.': 'Soporte práctico de desarrollo adaptado a las necesidades de cada proyecto.', 'Full-Stack Web Development': 'Desarrollo web Full-Stack', 'Web applications built across the interface, server-side logic, and data layer.': 'Aplicaciones web construidas en toda la interfaz, la lógica del servidor y la capa de datos.', 'Website Development': 'Desarrollo de sitios web', 'Responsive websites with clear structure and maintainable implementation.': 'Sitios web responsivos con estructura clara e implementación mantenible.', 'Landing Page Development': 'Desarrollo de landing pages', 'Focused pages for products, services, and project launches.': 'Páginas enfocadas en productos, servicios y lanzamientos.', 'Backend Development': 'Desarrollo backend', 'Server-side features, application logic, and data workflows.': 'Funciones del servidor, lógica de aplicación y flujos de datos.', 'Laravel Applications': 'Aplicaciones Laravel', 'Laravel features and applications shaped around practical requirements.': 'Funciones y aplicaciones Laravel adaptadas a requisitos prácticos.', 'Flutter Mobile Applications': 'Aplicaciones móviles con Flutter', 'Cross-platform mobile experiences with local data integration.': 'Experiencias móviles multiplataforma con integración de datos locales.', 'API Development & Integration': 'Desarrollo e integración de APIs', 'REST API connections and application-to-service integrations.': 'Conexiones REST API e integraciones entre aplicaciones y servicios.', 'Database Integration': 'Integración de bases de datos', 'Relational data modeling, SQLite integration, and CRUD workflows.': 'Modelado de datos relacionales, integración SQLite y flujos CRUD.', 'Bug Fixing & Maintenance': 'Corrección de errores y mantenimiento', 'Targeted troubleshooting, fixes, and improvements to existing software.': 'Diagnóstico dirigido, correcciones y mejoras en software existente.', 'Automation & Arduino Programming': 'Automatización y programación Arduino', 'Embedded logic, sensor integration, and practical automation prototypes.': 'Lógica embebida, integración de sensores y prototipos prácticos de automatización.',
			'HAVE A PROJECT IN MIND?': '¿TIENES UN PROYECTO EN MENTE?', "Let's build something useful.": 'Construyamos algo útil.', "Tell me what you're working on. I'm open to freelance projects, collaborations, and professional opportunities.": 'Cuéntame en qué estás trabajando. Estoy abierto a proyectos freelance, colaboraciones y oportunidades profesionales.', 'EMAIL': 'CORREO', 'LINKEDIN': 'LINKEDIN', 'Connect with me': 'Conecta conmigo', 'Back to top': 'Volver arriba'
		}
	};

	const metaTranslations = {
		'en': { title: 'Matheus Jochem - Full-Stack Developer', description: 'Matheus Jochem is a Full-Stack Developer building web applications, mobile solutions, backend systems, and connected hardware.' },
		'pt-BR': { title: 'Matheus Jochem - Desenvolvedor Full-Stack', description: 'Matheus Jochem é Desenvolvedor Full-Stack criando aplicações web, soluções mobile, sistemas backend e projetos com hardware.' },
		'es': { title: 'Matheus Jochem - Desarrollador Full-Stack', description: 'Matheus Jochem es Desarrollador Full-Stack creando aplicaciones web, soluciones móviles, sistemas backend y proyectos con hardware.' }
	};

	const originalText = new WeakMap();

	function applyLanguage(language) {
		const dictionary = translations[language] || translations.en;
		const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
		const textNodes = [];
		while (walker.nextNode()) textNodes.push(walker.currentNode);
		textNodes.forEach((node) => {
			if (!originalText.has(node)) {
				originalText.set(node, node.textContent);
			}
			const source = originalText.get(node).trim();
			const translated = dictionary[source] || source;
			const leading = originalText.get(node).match(/^\s*/)?.[0] || '';
			const trailing = originalText.get(node).match(/\s*$/)?.[0] || '';
			node.textContent = leading + translated + trailing;
		});

		document.documentElement.lang = language;
		const meta = metaTranslations[language];
		document.title = meta.title;
		document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
		document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title);
		document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description);
		languageSelect.value = language;
		localStorage.setItem('portfolio-language', language);

		if (language === 'pt-BR') {
			menuToggle?.setAttribute('aria-label', menuToggle.getAttribute('aria-expanded') === 'true' ? 'Fechar navegação' : 'Abrir navegação');
			document.querySelector('.dev-language-label').textContent = 'Idioma';
		} else if (language === 'es') {
			menuToggle?.setAttribute('aria-label', menuToggle.getAttribute('aria-expanded') === 'true' ? 'Cerrar navegación' : 'Abrir navegación');
			document.querySelector('.dev-language-label').textContent = 'Idioma';
		} else {
			menuToggle?.setAttribute('aria-label', menuToggle.getAttribute('aria-expanded') === 'true' ? 'Close navigation' : 'Open navigation');
			document.querySelector('.dev-language-label').textContent = 'Language';
		}
	}

	languageSelect?.addEventListener('change', (event) => applyLanguage(event.target.value));

	menuToggle?.addEventListener('click', () => {
		const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
		const language = languageSelect?.value || 'en';
		menuToggle.setAttribute('aria-expanded', String(!isExpanded));
		menuToggle.setAttribute('aria-label', language === 'pt-BR' ? (isExpanded ? 'Abrir navegação' : 'Fechar navegação') : language === 'es' ? (isExpanded ? 'Abrir navegación' : 'Cerrar navegación') : (isExpanded ? 'Open navigation' : 'Close navigation'));
		mainNav?.classList.toggle('is-open', !isExpanded);
	});

	mainNav?.querySelectorAll('a').forEach((link) => {
		link.addEventListener('click', () => {
			menuToggle?.setAttribute('aria-expanded', 'false');
			const language = languageSelect?.value || 'en';
			menuToggle?.setAttribute('aria-label', language === 'pt-BR' ? 'Abrir navegação' : language === 'es' ? 'Abrir navegación' : 'Open navigation');
			mainNav.classList.remove('is-open');
		});
	});

	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
			menuToggle.setAttribute('aria-expanded', 'false');
			menuToggle.setAttribute('aria-label', 'Open navigation');
			mainNav?.classList.remove('is-open');
			menuToggle.focus();
		}
	});

	const currentYear = document.querySelector('[data-current-year]');
	if (currentYear) currentYear.textContent = String(new Date().getFullYear());

	const savedLanguage = localStorage.getItem('portfolio-language');
	const browserLanguage = navigator.language?.toLowerCase() || 'en';
	const initialLanguage = savedLanguage || (browserLanguage.startsWith('pt') ? 'pt-BR' : browserLanguage.startsWith('es') ? 'es' : 'en');
	applyLanguage(initialLanguage);
});
