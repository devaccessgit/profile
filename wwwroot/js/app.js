(() => {
    const root = document.documentElement;
    const themeToggle = document.querySelector("[data-theme-toggle]");
    const langButtons = document.querySelectorAll(".lang-btn");

    const translations = {
        "brand.title": {
            "pt-BR": "Dev Gustavo",
            "en-US": "Dev Gustavo",
            "es-ES": "Dev Gustavo"
        },
        "brand.subtitle": {
            "pt-BR": "Engenheiro de Software",
            "en-US": "Software Engineer",
            "es-ES": "Ingeniero de Software"
        },
        "nav.about": {
            "pt-BR": "Sobre",
            "en-US": "About",
            "es-ES": "Sobre mí"
        },
        "nav.experience": {
            "pt-BR": "Experiência",
            "en-US": "Experience",
            "es-ES": "Experiencia"
        },
        "nav.skills": {
            "pt-BR": "Skills",
            "en-US": "Skills",
            "es-ES": "Skills"
        },
        "nav.contact": {
            "pt-BR": "Contato",
            "en-US": "Contact",
            "es-ES": "Contacto"
        },
        "actions.theme": {
            "pt-BR": "Tema",
            "en-US": "Theme",
            "es-ES": "Tema"
        },
        "footer.credit": {
            "pt-BR": "Construído com .NET e muito café.",
            "en-US": "Built with .NET and lots of coffee.",
            "es-ES": "Construido con .NET y mucho café."
        },
        "hero.eyebrow": {
            "pt-BR": "Olá, eu sou",
            "en-US": "Hi, I'm",
            "es-ES": "Hola, soy"
        },
        "hero.title": {
            "pt-BR": "Gustavo Scotton Gonçalves",
            "en-US": "Gustavo Scotton Gonçalves",
            "es-ES": "Gustavo Scotton Gonçalves"
        },
        "hero.lead": {
            "pt-BR": "Desenvolvedor full stack e engenheiro de automação com mais de 10 anos unindo .NET, Python, Angular e IA aplicada para integrar operações industriais e experiências digitais.",
            "en-US": "Full-stack developer and automation engineer with 10+ years combining .NET, Python, Angular, and applied AI to bridge industrial operations and digital experiences.",
            "es-ES": "Desarrollador full stack e ingeniero de automatización con más de 10 años uniendo .NET, Python, Angular e IA aplicada para conectar operaciones industriales y experiencias digitales."
        },
        "hero.primaryCta": {
            "pt-BR": "Vamos conversar",
            "en-US": "Let's talk",
            "es-ES": "Conversemos"
        },
        "hero.secondaryCta": {
            "pt-BR": "Ver GitHub",
            "en-US": "View GitHub",
            "es-ES": "Ver GitHub"
        },
        "stats.experience": {
            "pt-BR": "anos de experiência",
            "en-US": "years experience",
            "es-ES": "años de experiencia"
        },
        "stats.projects": {
            "pt-BR": "projetos entregues",
            "en-US": "projects shipped",
            "es-ES": "proyectos entregados"
        },
        "stats.stacks": {
            "pt-BR": "idiomas em operação",
            "en-US": "languages in operation",
            "es-ES": "idiomas en operación"
        },
        "panel.title": {
            "pt-BR": "Mapa de atuação",
            "en-US": "Value map",
            "es-ES": "Mapa de actuación"
        },
        "panel.item1.title": {
            "pt-BR": "Soluções híbridas",
            "en-US": "Hybrid solutions",
            "es-ES": "Soluciones híbridas"
        },
        "panel.item1.caption": {
            "pt-BR": "Back-end .NET/Python ligados ao chão de fábrica",
            "en-US": ".NET/Python back-ends wired to the shop floor",
            "es-ES": "Back-end .NET/Python conectado al piso fabril"
        },
        "panel.item2.title": {
            "pt-BR": "Experiências web",
            "en-US": "Web experiences",
            "es-ES": "Experiencias web"
        },
        "panel.item2.caption": {
            "pt-BR": "Angular, React e interfaces orientadas a dados",
            "en-US": "Angular, React, and data-driven interfaces",
            "es-ES": "Angular, React e interfaces orientadas a datos"
        },
        "panel.item3.title": {
            "pt-BR": "IA & dados",
            "en-US": "AI & data",
            "es-ES": "IA y datos"
        },
        "panel.item3.caption": {
            "pt-BR": "Bots, visão computacional e analytics operacionais",
            "en-US": "Bots, computer vision, and operational analytics",
            "es-ES": "Bots, visión computacional y analytics operativos"
        },
        "about.eyebrow": {
            "pt-BR": "Background",
            "en-US": "Background",
            "es-ES": "Trayectoria"
        },
        "about.title": {
            "pt-BR": "Da fábrica ao produto digital",
            "en-US": "From shop floor to digital product",
            "es-ES": "De la fábrica al producto digital"
        },
        "about.paragraph1": {
            "pt-BR": "Minha carreira conecta desenvolvimento de software e automação industrial: desenho APIs em .NET e Python, crio frentes Angular/React e integro SCADA, PLCs e dados industriais para gerar insights em tempo real.",
            "en-US": "My career connects software development and industrial automation: I design .NET/Python APIs, build Angular/React fronts, and integrate SCADA, PLCs, and industrial data for real-time insight.",
            "es-ES": "Mi carrera conecta desarrollo de software y automatización industrial: diseño APIs .NET/Python, creo frentes Angular/React e integro SCADA, PLCs y datos industriales para insights en tiempo real."
        },
        "about.paragraph2": {
            "pt-BR": "Hoje na Scania Brasil lidero iniciativas que combinam IA, analytics e aplicações web corporativas, mantendo operações críticas em múltiplas plantas e habilitando decisões rápidas.",
            "en-US": "Today at Scania Brazil I lead initiatives blending AI, analytics, and corporate web apps, keeping critical operations running across plants and enabling fast decisions.",
            "es-ES": "Hoy en Scania Brasil lidero iniciativas que combinan IA, analytics y aplicaciones web corporativas, manteniendo operaciones críticas y habilitando decisiones rápidas."
        },
        "experience.eyebrow": {
            "pt-BR": "Experiência",
            "en-US": "Experience",
            "es-ES": "Experiencia"
        },
        "experience.title": {
            "pt-BR": "Projetando soluções ponta a ponta",
            "en-US": "Designing end-to-end solutions",
            "es-ES": "Diseñando soluciones de punta a punta"
        },
        "experience.item1.role": {
            "pt-BR": "Desenvolvimento full stack industrial",
            "en-US": "Industrial full-stack development",
            "es-ES": "Desarrollo full stack industrial"
        },
        "experience.item1.desc": {
            "pt-BR": "APIs .NET/Python, Angular e integrações SCADA/PLC com IA aplicada para visibilidade em múltiplas plantas.",
            "en-US": ".NET/Python APIs, Angular, and SCADA/PLC integrations with applied AI for multi-plant visibility.",
            "es-ES": "APIs .NET/Python, Angular e integraciones SCADA/PLC con IA aplicada para visibilidad en múltiples plantas."
        },
        "experience.item2.role": {
            "pt-BR": "Automação e comissionamento avançado",
            "en-US": "Advanced automation & commissioning",
            "es-ES": "Automatización y puesta en marcha avanzada"
        },
        "experience.item2.desc": {
            "pt-BR": "Programação de PLCs, robôs e ajustes em campo assegurando ramp-up seguro em startups industriais.",
            "en-US": "PLC and robotics programming plus on-site tuning to secure ramp-up during industrial startups.",
            "es-ES": "Programación de PLCs y robótica con ajustes en campo para garantizar ramp-up seguro en startups industriales."
        },
        "experience.item3.role": {
            "pt-BR": "Projetos IoT & visão computacional",
            "en-US": "IoT & computer vision projects",
            "es-ES": "Proyectos IoT y visión computacional"
        },
        "experience.item3.desc": {
            "pt-BR": "Soluções Python/Java, visão inteligente e automação descentralizada com MQTT/HTTP e CodeSys.",
            "en-US": "Python/Java solutions, smart vision, and decentralized automation with MQTT/HTTP and CodeSys.",
            "es-ES": "Soluciones Python/Java, visión inteligente y automatización descentralizada con MQTT/HTTP y CodeSys."
        },
        "experience.item4.role": {
            "pt-BR": "Integração de automação & software",
            "en-US": "Automation & software integration",
            "es-ES": "Integración de automatización y software"
        },
        "experience.item4.desc": {
            "pt-BR": "PLCs, robótica, visão industrial e soluções IoT para manufatura automotiva do FAT à documentação.",
            "en-US": "PLCs, robotics, industrial vision, and IoT solutions for automotive manufacturing from FAT to documentation.",
            "es-ES": "PLCs, robótica, visión industrial y soluciones IoT para manufactura automotriz desde FAT hasta documentación."
        },
        "skills.eyebrow": {
            "pt-BR": "Expertise",
            "en-US": "Expertise",
            "es-ES": "Expertise"
        },
        "skills.title": {
            "pt-BR": "Onde gero mais impacto",
            "en-US": "Where I create the most impact",
            "es-ES": "Donde genero más impacto"
        },
        "skills.card1.title": {
            "pt-BR": "Arquitetura & Backend",
            "en-US": "Architecture & Backend",
            "es-ES": "Arquitectura y Backend"
        },
        "skills.card1.desc": {
            "pt-BR": "ASP.NET Core, Python FastAPI, integrações com SCADA/PLC, APIs REST e automação de dados industriais.",
            "en-US": "ASP.NET Core, Python FastAPI, SCADA/PLC integrations, REST APIs, and industrial data automation.",
            "es-ES": "ASP.NET Core, Python FastAPI, integraciones SCADA/PLC, APIs REST y automatización de datos industriales."
        },
        "skills.card2.title": {
            "pt-BR": "Experiência do usuário",
            "en-US": "User Experience",
            "es-ES": "Experiencia de usuario"
        },
        "skills.card2.desc": {
            "pt-BR": "Angular, React e TypeScript para painéis operacionais, handovers digitais e automações com notificações Teams.",
            "en-US": "Angular, React, and TypeScript for operational dashboards, digital handovers, and automations with Teams notifications.",
            "es-ES": "Angular, React y TypeScript para paneles operativos, handovers digitales y automatizaciones con notificaciones de Teams."
        },
        "skills.card3.title": {
            "pt-BR": "IA & Automação",
            "en-US": "AI & Automation",
            "es-ES": "IA y Automatización"
        },
        "skills.card3.desc": {
            "pt-BR": "Machine Learning, visão computacional, bots para Teams, Ignition, PLC Siemens/Allen-Bradley e integrações OPC-UA.",
            "en-US": "Machine learning, computer vision, Teams bots, Ignition, Siemens/Allen-Bradley PLCs, and OPC-UA integrations.",
            "es-ES": "Machine Learning, visión computacional, bots para Teams, Ignition, PLC Siemens/Allen-Bradley e integraciones OPC-UA."
        },
        "stack.eyebrow": {
            "pt-BR": "Stack central",
            "en-US": "Core stack",
            "es-ES": "Stack central"
        },
        "stack.title": {
            "pt-BR": "Ferramentas que domino no dia a dia",
            "en-US": "Tools I master every day",
            "es-ES": "Herramientas que domino a diario"
        },
        "stack.backend": {
            "pt-BR": "ASP.NET Core, Python (FastAPI), serviços REST, integrações Ignition/SCADA, SQL Server e MySQL.",
            "en-US": "ASP.NET Core, Python (FastAPI), REST services, Ignition/SCADA integrations, SQL Server, and MySQL.",
            "es-ES": "ASP.NET Core, Python (FastAPI), servicios REST, integraciones Ignition/SCADA, SQL Server y MySQL."
        },
        "stack.frontend": {
            "pt-BR": "Angular, React, TypeScript e componentes web para visualizações operacionais e workflows corporativos.",
            "en-US": "Angular, React, TypeScript, and web components for operational visualizations and corporate workflows.",
            "es-ES": "Angular, React, TypeScript y componentes web para visualizaciones operativas y flujos corporativos."
        },
        "stack.devops": {
            "pt-BR": "GitHub Actions, contêineres, monitoramento com Grafana/Power BI e integrações com Microsoft Teams.",
            "en-US": "GitHub Actions, containers, monitoring with Grafana/Power BI, and Microsoft Teams integrations.",
            "es-ES": "GitHub Actions, contenedores, monitoreo con Grafana/Power BI e integraciones con Microsoft Teams."
        },
        "projects.eyebrow": {
            "pt-BR": "Projetos pessoais",
            "en-US": "Side projects",
            "es-ES": "Proyectos personales"
        },
        "projects.title": {
            "pt-BR": "IA e automação voltadas a problemas reais",
            "en-US": "AI and automation built for real problems",
            "es-ES": "IA y automatización enfocadas en problemas reales"
        },
        "projects.item1.title": {
            "pt-BR": "Monitoramento inteligente",
            "en-US": "Intelligent monitoring",
            "es-ES": "Monitoreo inteligente"
        },
        "projects.item1.desc": {
            "pt-BR": "Pipeline em Python que valida 16 sistemas corporativos, gera logs, aplica checagens funcionais e dispara alertas via Microsoft Teams automaticamente.",
            "en-US": "Python pipeline validating 16 corporate systems, generating logs, running functional checks, and alerting via Microsoft Teams.",
            "es-ES": "Pipeline en Python que valida 16 sistemas corporativos, genera logs, ejecuta chequeos funcionales y envía alertas por Microsoft Teams."
        },
        "projects.item2.title": {
            "pt-BR": "Central de handover",
            "en-US": "Handover hub",
            "es-ES": "Central de handover"
        },
        "projects.item2.desc": {
            "pt-BR": "Aplicação Angular/TypeScript para registrar turnos, anexar evidências e publicar cards estruturados no Microsoft Teams.",
            "en-US": "Angular/TypeScript app to log shifts, attach evidence, and publish structured cards to Microsoft Teams.",
            "es-ES": "Aplicación Angular/TypeScript para registrar turnos, adjuntar evidencias y publicar tarjetas estructuradas en Microsoft Teams."
        },
        "projects.item3.title": {
            "pt-BR": "Bot de conhecimento",
            "en-US": "Knowledge bot",
            "es-ES": "Bot de conocimiento"
        },
        "projects.item3.desc": {
            "pt-BR": "Assistente integrado ao Teams que consulta bases internas e responde dúvidas sobre processos, sistemas e requisições.",
            "en-US": "Teams assistant that queries internal knowledge bases and answers questions about processes, systems, and requests.",
            "es-ES": "Asistente integrado a Teams que consulta bases internas y responde dudas sobre procesos, sistemas y solicitudes."
        },
        "info.eyebrow": {
            "pt-BR": "Formação & idiomas",
            "en-US": "Education & languages",
            "es-ES": "Formación e idiomas"
        },
        "info.title": {
            "pt-BR": "Base acadêmica e atuação global",
            "en-US": "Academic foundation and global work",
            "es-ES": "Base académica y actuación global"
        },
        "info.education": {
            "pt-BR": "Formação",
            "en-US": "Education",
            "es-ES": "Formación"
        },
        "info.education.item1": {
            "pt-BR": "Engenharia de Controle e Automação (2013–2017)",
            "en-US": "Control and Automation Engineering (2013–2017)",
            "es-ES": "Ingeniería de Control y Automatización (2013–2017)"
        },
        "info.education.item2": {
            "pt-BR": "MBA em Gestão de Projetos (2019–2020)",
            "en-US": "MBA in Project Management (2019–2020)",
            "es-ES": "MBA en Gestión de Proyectos (2019–2020)"
        },
        "info.education.item3": {
            "pt-BR": "Técnico Eletricista de Manutenção (2009–2011)",
            "en-US": "Maintenance Electrician Technician (2009–2011)",
            "es-ES": "Técnico Electricista de Mantenimiento (2009–2011)"
        },
        "info.languages": {
            "pt-BR": "Idiomas",
            "en-US": "Languages",
            "es-ES": "Idiomas"
        },
        "info.languages.item1": {
            "pt-BR": "Português · nativo",
            "en-US": "Portuguese · native",
            "es-ES": "Portugués · nativo"
        },
        "info.languages.item2": {
            "pt-BR": "Espanhol · avançado",
            "en-US": "Spanish · advanced",
            "es-ES": "Español · avanzado"
        },
        "info.languages.item3": {
            "pt-BR": "Inglês · intermediário",
            "en-US": "English · intermediate",
            "es-ES": "Inglés · intermedio"
        },
        "info.languages.item4": {
            "pt-BR": "Italiano · iniciante",
            "en-US": "Italian · beginner",
            "es-ES": "Italiano · principiante"
        },
        "info.global": {
            "pt-BR": "Experiência internacional",
            "en-US": "International experience",
            "es-ES": "Experiencia internacional"
        },
        "info.global.desc": {
            "pt-BR": "Projetos e comissionamentos no Chile, conectando sistemas industriais e treinando times locais.",
            "en-US": "Projects and commissioning in Chile, connecting industrial systems and training local teams.",
            "es-ES": "Proyectos y comisionamientos en Chile, conectando sistemas industriales y capacitando equipos locales."
        },
        "contact.eyebrow": {
            "pt-BR": "Parcerias",
            "en-US": "Partnerships",
            "es-ES": "Colaboraciones"
        },
        "contact.title": {
            "pt-BR": "Disponível para novos desafios",
            "en-US": "Open to new challenges",
            "es-ES": "Disponible para nuevos retos"
        },
        "contact.subtitle": {
            "pt-BR": "Vamos desenhar a próxima solução juntos? Apoio como full stack, engenheiro de automação ou consultor em IA aplicada à indústria.",
            "en-US": "Let's design the next solution together. I support as full stack, automation engineer, or consultant in applied AI for industry.",
            "es-ES": "Diseñemos juntos la próxima solución. Apoyo como full stack, ingeniero de automatización o consultor en IA aplicada a la industria."
        },
        "contact.primaryCta": {
            "pt-BR": "Enviar email",
            "en-US": "Send email",
            "es-ES": "Enviar correo"
        },
        "contact.secondaryCta": {
            "pt-BR": "Agendar call",
            "en-US": "Book a call",
            "es-ES": "Agendar llamada"
        },
        "contact.location": {
            "pt-BR": "São Paulo · +55 11 94237-8509",
            "en-US": "São Paulo · +55 11 94237-8509",
            "es-ES": "São Paulo · +55 11 94237-8509"
        },
        "contact.response": {
            "pt-BR": "Tempo médio de resposta: 24h",
            "en-US": "Average response time: 24h",
            "es-ES": "Tiempo medio de respuesta: 24h"
        },
        "aboutHero.eyebrow": {
            "pt-BR": "Quem sou",
            "en-US": "About me",
            "es-ES": "Quién soy"
        },
        "aboutHero.title": {
            "pt-BR": "Muito além do código",
            "en-US": "Beyond the code",
            "es-ES": "Más allá del código"
        },
        "aboutHero.lead": {
            "pt-BR": "Desenvolvedor full stack e engenheiro de automação conectando .NET, Python, Angular e IA aplicada para acelerar operações industriais.",
            "en-US": "Full-stack developer and automation engineer connecting .NET, Python, Angular, and applied AI to accelerate industrial operations.",
            "es-ES": "Desarrollador full stack e ingeniero de automatización que conecta .NET, Python, Angular e IA aplicada para acelerar operaciones industriales."
        },
        "aboutHero.locationLabel": {
            "pt-BR": "Base",
            "en-US": "Base",
            "es-ES": "Base"
        },
        "aboutHero.languagesLabel": {
            "pt-BR": "Idiomas",
            "en-US": "Languages",
            "es-ES": "Idiomas"
        },
        "aboutHero.focusLabel": {
            "pt-BR": "Foco atual",
            "en-US": "Current focus",
            "es-ES": "Enfoque actual"
        },
        "aboutHero.focusValue": {
            "pt-BR": "Full stack industrial & IA aplicada",
            "en-US": "Industrial full stack & applied AI",
            "es-ES": "Full stack industrial e IA aplicada"
        },
        "aboutHero.languagesValue": {
            "pt-BR": "Português (nativo) · Espanhol (avançado) · Inglês (intermediário) · Italiano (iniciante)",
            "en-US": "Portuguese (native) · Spanish (advanced) · English (intermediate) · Italian (beginner)",
            "es-ES": "Portugués (nativo) · Español (avanzado) · Inglés (intermedio) · Italiano (principiante)"
        },
        "aboutTimeline.item1.period": {
            "pt-BR": "2024 · Atual",
            "en-US": "2024 · Present",
            "es-ES": "2024 · Actual"
        },
        "aboutTimeline.item1.role": {
            "pt-BR": "Plataformas digitais para manufatura pesada",
            "en-US": "Digital platforms for heavy manufacturing",
            "es-ES": "Plataformas digitales para manufactura pesada"
        },
        "aboutTimeline.item1.desc": {
            "pt-BR": "Integro APIs .NET/Python, front-ends Angular e dados SCADA/PLC com IA para gerar insights em tempo real.",
            "en-US": "I integrate .NET/Python APIs, Angular fronts, and SCADA/PLC data with applied AI to deliver real-time insights.",
            "es-ES": "Integro APIs .NET/Python, frentes Angular y datos SCADA/PLC con IA aplicada para generar insights en tiempo real."
        },
        "aboutTimeline.item2.period": {
            "pt-BR": "2023 · 2024",
            "en-US": "2023 · 2024",
            "es-ES": "2023 · 2024"
        },
        "aboutTimeline.item2.role": {
            "pt-BR": "Automação e comissionamento em campo",
            "en-US": "Automation and on-site commissioning",
            "es-ES": "Automatización y puesta en marcha en campo"
        },
        "aboutTimeline.item2.desc": {
            "pt-BR": "Programei PLCs, robôs e ajustei lógica durante startups industriais para garantir ramp-up seguro.",
            "en-US": "I programmed PLCs, robots, and tuned logic during industrial startups to ensure safe ramp-up.",
            "es-ES": "Programé PLCs, robots y ajusté lógica durante startups industriales para garantizar un ramp-up seguro."
        },
        "aboutTimeline.item3.period": {
            "pt-BR": "2022 · 2023",
            "en-US": "2022 · 2023",
            "es-ES": "2022 · 2023"
        },
        "aboutTimeline.item3.role": {
            "pt-BR": "Projetos IoT & visão computacional",
            "en-US": "IoT & computer vision projects",
            "es-ES": "Proyectos IoT y visión computacional"
        },
        "aboutTimeline.item3.desc": {
            "pt-BR": "Construí soluções Python/Java com MQTT/HTTP, visão inteligente e automação descentralizada via CodeSys.",
            "en-US": "I built Python/Java solutions with MQTT/HTTP, smart vision, and decentralized automation via CodeSys.",
            "es-ES": "Construí soluciones Python/Java con MQTT/HTTP, visión inteligente y automatización descentralizada con CodeSys."
        },
        "aboutTimeline.item4.period": {
            "pt-BR": "2020 · 2022",
            "en-US": "2020 · 2022",
            "es-ES": "2020 · 2022"
        },
        "aboutTimeline.item4.role": {
            "pt-BR": "Integração robótica e visão para manufatura",
            "en-US": "Robotics and vision integration for manufacturing",
            "es-ES": "Integración de robótica y visión para manufactura"
        },
        "aboutTimeline.item4.desc": {
            "pt-BR": "Combinei PLCs, sistemas de visão e robôs cartesianos para células de montagem automotivas.",
            "en-US": "I combined PLCs, vision systems, and cartesian robots for automotive assembly cells.",
            "es-ES": "Combiné PLCs, sistemas de visión y robots cartesianos para celdas de ensamblaje automotriz."
        },
        "aboutTimeline.item5.period": {
            "pt-BR": "2015 · 2020",
            "en-US": "2015 · 2020",
            "es-ES": "2015 · 2020"
        },
        "aboutTimeline.item5.role": {
            "pt-BR": "Software industrial & documentação técnica",
            "en-US": "Industrial software & technical documentation",
            "es-ES": "Software industrial y documentación técnica"
        },
        "aboutTimeline.item5.desc": {
            "pt-BR": "Desenvolvi lógicas Ladder/STL, robôs ABB/KUKA e visão Cognex, liderando FATs e treinamentos.",
            "en-US": "I built Ladder/STL logic, ABB/KUKA robots, and Cognex vision while leading FATs and trainings.",
            "es-ES": "Desarrollé lógicas Ladder/STL, robots ABB/KUKA y visión Cognex liderando FATs y entrenamientos."
        },
        "aboutTimeline.item6.period": {
            "pt-BR": "2013 · 2014",
            "en-US": "2013 · 2014",
            "es-ES": "2013 · 2014"
        },
        "aboutTimeline.item6.role": {
            "pt-BR": "Pesquisa e desenvolvimento eletroeletrônico",
            "en-US": "Electro-electronic R&D",
            "es-ES": "I+D electroelectrónico"
        },
        "aboutTimeline.item6.desc": {
            "pt-BR": "Projetei e analisei circuitos para soluções de monitoramento energético.",
            "en-US": "I designed and analyzed circuits for energy-monitoring solutions.",
            "es-ES": "Diseñé y analicé circuitos para soluciones de monitoreo energético."
        },
        "aboutValues.card1.title": {
            "pt-BR": "Tecnologia aplicada",
            "en-US": "Applied technology",
            "es-ES": "Tecnología aplicada"
        },
        "aboutValues.card1.desc": {
            "pt-BR": "Traduzo dores operacionais em software com métricas claras de impacto.",
            "en-US": "I translate operational pains into software with clear impact metrics.",
            "es-ES": "Traduzco dolores operativos en software con métricas claras de impacto."
        },
        "aboutValues.card2.title": {
            "pt-BR": "IA com responsabilidade",
            "en-US": "Responsible AI",
            "es-ES": "IA con responsabilidad"
        },
        "aboutValues.card2.desc": {
            "pt-BR": "Uso dados e modelos para acelerar pessoas mantendo governança e segurança.",
            "en-US": "I use data and models to accelerate teams while keeping governance and safety.",
            "es-ES": "Uso datos y modelos para acelerar equipos manteniendo gobernanza y seguridad."
        },
        "aboutValues.card3.title": {
            "pt-BR": "Entrega colaborativa",
            "en-US": "Collaborative delivery",
            "es-ES": "Entrega colaborativa"
        },
        "aboutValues.card3.desc": {
            "pt-BR": "Trabalho junto à operação, co-criando soluções com squads multidisciplinares.",
            "en-US": "I work alongside operations, co-creating solutions with multidisciplinary squads.",
            "es-ES": "Trabajo junto a la operación, co-creando soluciones con squads multidisciplinarios."
        },
        "aboutCerts.item1.code": {
            "pt-BR": "Engenharia de Controle e Automação",
            "en-US": "Control and Automation Engineering",
            "es-ES": "Ingeniería de Control y Automatización"
        },
        "aboutCerts.item1.desc": {
            "pt-BR": "Formação concluída em 2017 com foco em sistemas industriais.",
            "en-US": "Completed in 2017 with a focus on industrial systems.",
            "es-ES": "Finalizada en 2017 con foco en sistemas industriales."
        },
        "aboutCerts.item2.code": {
            "pt-BR": "MBA em Gestão de Projetos",
            "en-US": "MBA in Project Management",
            "es-ES": "MBA en Gestión de Proyectos"
        },
        "aboutCerts.item2.desc": {
            "pt-BR": "Especialização concluída em 2020 voltada a liderança e planejamento.",
            "en-US": "Specialization completed in 2020 focused on leadership and planning.",
            "es-ES": "Especialización finalizada en 2020 enfocada en liderazgo y planificación."
        },
        "aboutCerts.item3.code": {
            "pt-BR": "Técnico em Manutenção Elétrica",
            "en-US": "Maintenance Electrical Technician",
            "es-ES": "Técnico en Mantenimiento Eléctrico"
        },
        "aboutCerts.item3.desc": {
            "pt-BR": "Base técnica construída entre 2009 e 2011.",
            "en-US": "Technical foundation built between 2009 and 2011.",
            "es-ES": "Base técnica construida entre 2009 y 2011."
        },
        "aboutTalks.item1": {
            "pt-BR": "IA aplicada a ambientes industriais",
            "en-US": "Applied AI for industrial environments",
            "es-ES": "IA aplicada a entornos industriales"
        },
        "aboutTalks.item2": {
            "pt-BR": "Angular + .NET conectando SCADA e APIs",
            "en-US": "Angular + .NET connecting SCADA and APIs",
            "es-ES": "Angular + .NET conectando SCADA y APIs"
        },
        "aboutTalks.item3": {
            "pt-BR": "Automação inteligente com MQTT, OPC-UA e Teams",
            "en-US": "Intelligent automation with MQTT, OPC-UA, and Teams",
            "es-ES": "Automatización inteligente con MQTT, OPC-UA y Teams"
        },
        "aboutHero.panelTitle": {
            "pt-BR": "Manifesto de atuação",
            "en-US": "Operating manifesto",
            "es-ES": "Manifiesto de actuación"
        },
        "aboutHero.panelItem1": {
            "pt-BR": "Projetos com propósito claro e métricas acompanháveis.",
            "en-US": "Projects with clear purpose and measurable metrics.",
            "es-ES": "Proyectos con propósito claro y métricas medibles."
        },
        "aboutHero.panelItem2": {
            "pt-BR": "Time alinhado e autonomia para entregar com confiança.",
            "en-US": "Aligned teams with autonomy to deliver confidently.",
            "es-ES": "Equipos alineados y con autonomía para entregar con confianza."
        },
        "aboutHero.panelItem3": {
            "pt-BR": "Ciclos de feedback curtos e aprendizado contínuo.",
            "en-US": "Short feedback loops and continuous learning.",
            "es-ES": "Bucles cortos de feedback y aprendizaje continuo."
        },
        "aboutJourney.eyebrow": {
            "pt-BR": "Trajetória",
            "en-US": "Journey",
            "es-ES": "Trayectoria"
        },
        "aboutJourney.title": {
            "pt-BR": "Experiências que moldaram minha visão",
            "en-US": "Experiences that shaped my vision",
            "es-ES": "Experiencias que moldearon mi visión"
        },
        "aboutValues.eyebrow": {
            "pt-BR": "Valores",
            "en-US": "Values",
            "es-ES": "Valores"
        },
        "aboutValues.title": {
            "pt-BR": "Como lidero times e produtos",
            "en-US": "How I lead teams and products",
            "es-ES": "Cómo lidero equipos y productos"
        },
        "aboutCerts.eyebrow": {
            "pt-BR": "Evolução contínua",
            "en-US": "Continuous growth",
            "es-ES": "Evolución continua"
        },
        "aboutCerts.title": {
            "pt-BR": "Certificações e estudos",
            "en-US": "Certifications and studies",
            "es-ES": "Certificaciones y estudios"
        },
        "aboutSkills.eyebrow": {
            "pt-BR": "Ferramentas",
            "en-US": "Toolkit",
            "es-ES": "Herramientas"
        },
        "aboutSkills.title": {
            "pt-BR": "Tecnologias que uso no dia a dia",
            "en-US": "Technologies I use daily",
            "es-ES": "Tecnologías que uso a diario"
        },
        "aboutTalks.eyebrow": {
            "pt-BR": "Conteúdo",
            "en-US": "Content",
            "es-ES": "Contenido"
        },
        "aboutTalks.title": {
            "pt-BR": "Tópicos que levo para talks e mentorias",
            "en-US": "Topics I share in talks and mentoring",
            "es-ES": "Temas que llevo a charlas y mentorías"
        }
    };

    const applyTheme = theme => {
        const next = theme === "dark" ? "dark" : "light";
        root.dataset.theme = next;
        localStorage.setItem("preferred-theme", next);

        if (themeToggle) {
            const icon = next === "dark" ? "☾" : "☀";
            const iconSpan = themeToggle.querySelector(".theme-icon");
            if (iconSpan) {
                iconSpan.textContent = icon;
            }
        }
    };

    const translatePage = lang => {
        const nextLang = ["pt-BR", "en-US", "es-ES"].includes(lang) ? lang : "pt-BR";
        root.dataset.language = nextLang;
        root.setAttribute("lang", nextLang);
        localStorage.setItem("preferred-language", nextLang);

        document.querySelectorAll("[data-i18n]").forEach(node => {
            const key = node.dataset.i18n;
            const dictionary = translations[key];
            if (dictionary) {
                node.textContent = dictionary[nextLang] ?? dictionary["pt-BR"];
            }
        });

        langButtons.forEach(btn => {
            btn.classList.toggle("is-active", btn.dataset.lang === nextLang);
        });
    };

    const init = () => {
        const storedTheme = localStorage.getItem("preferred-theme") ?? "light";
        applyTheme(storedTheme);

        const storedLang = localStorage.getItem("preferred-language") ?? "pt-BR";
        translatePage(storedLang);

        themeToggle?.addEventListener("click", () => {
            const next = root.dataset.theme === "dark" ? "light" : "dark";
            applyTheme(next);
        });
        langButtons.forEach(btn => {
            btn.addEventListener("click", () => translatePage(btn.dataset.lang));
        });

        document.querySelectorAll('.primary-nav a[data-scroll-target]').forEach(link => {
            link.addEventListener("click", evt => {
                const targetId = link.dataset.scrollTarget;
                if (!targetId) {
                    return;
                }

                const path = window.location.pathname.replace(/\/+$/, "").toLowerCase();
                const onHome = path === "" || path === "/" || path === "/index";
                if (!onHome) {
                    return;
                }

                const section = document.getElementById(targetId);
                if (!section) {
                    return;
                }

                evt.preventDefault();
                section.scrollIntoView({ behavior: "smooth", block: "start" });
            });
        });
    };

    if (document.readyState !== "loading") {
        init();
    } else {
        document.addEventListener("DOMContentLoaded", init);
    }
})();
