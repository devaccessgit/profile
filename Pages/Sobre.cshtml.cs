using Microsoft.AspNetCore.Mvc.RazorPages;

public class SobreModel : PageModel
{
    public string Nome { get; set; } = "Gustavo Scotton Gonçalves";
    public string CidadeAtual { get; set; } = "São Paulo, Brasil";
    public string BioResumo { get; set; } =
        "Desenvolvedor full stack e engenheiro de automação conectando .NET, Python, Angular e IA para operações industriais e produtos digitais.";

    public string HeroLanguagesKey => "aboutHero.languagesValue";
    public string HeroLanguagesPt { get; } =
        "Português (nativo) · Espanhol (avançado) · Inglês (intermediário) · Italiano (iniciante)";

    public List<string> Tecnologias { get; } = new()
    {
        ".NET 8", "C#", "Python", "Angular", "React", "TypeScript", "SQL Server", "MySQL", "Ignition SCADA", "MQTT", "OPC-UA", "Power BI"
    };

    public List<TimelineItem> Trajetoria { get; } = new()
    {
        new("aboutTimeline.item1.period", "2024 · Atual",
            "aboutTimeline.item1.role", "Plataformas digitais para manufatura pesada",
            "aboutTimeline.item1.desc", "Integro APIs .NET/Python, front-ends Angular e dados SCADA/PLC com IA para gerar insights em tempo real."),
        new("aboutTimeline.item2.period", "2023 · 2024",
            "aboutTimeline.item2.role", "Automação e comissionamento em campo",
            "aboutTimeline.item2.desc", "Programei PLCs, robôs e ajustei lógica durante startups industriais para garantir ramp-up seguro."),
        new("aboutTimeline.item3.period", "2022 · 2023",
            "aboutTimeline.item3.role", "Projetos IoT & visão computacional",
            "aboutTimeline.item3.desc", "Construí soluções Python/Java com MQTT/HTTP, visão inteligente e automação descentralizada via CodeSys."),
        new("aboutTimeline.item4.period", "2020 · 2022",
            "aboutTimeline.item4.role", "Integração robótica e visão para manufatura",
            "aboutTimeline.item4.desc", "Combinei PLCs, sistemas de visão Keyence e robôs cartesianos para células de montagem automotivas."),
        new("aboutTimeline.item5.period", "2015 · 2020",
            "aboutTimeline.item5.role", "Software industrial & documentação técnica",
            "aboutTimeline.item5.desc", "Desenvolvi lógicas Ladder/STL, robôs ABB/KUKA e visão Cognex, liderando FATs e treinamentos."),
        new("aboutTimeline.item6.period", "2013 · 2014",
            "aboutTimeline.item6.role", "Pesquisa e desenvolvimento eletroeletrônico",
            "aboutTimeline.item6.desc", "Projetei e analisei circuitos para soluções de monitoramento energético.")
    };

    public List<ValueStatement> Valores { get; } = new()
    {
        new("aboutValues.card1.title", "Tecnologia aplicada",
            "aboutValues.card1.desc", "Traduzo dores operacionais em software com métricas claras de impacto."),
        new("aboutValues.card2.title", "IA com responsabilidade",
            "aboutValues.card2.desc", "Uso dados e modelos para acelerar pessoas mantendo governança e segurança."),
        new("aboutValues.card3.title", "Entrega colaborativa",
            "aboutValues.card3.desc", "Trabalho junto à operação, co-criando soluções com squads multidisciplinares.")
    };

    public List<Certification> Certificacoes { get; } = new()
    {
        new("aboutCerts.item1.code", "Engenharia de Controle e Automação",
            "aboutCerts.item1.desc", "Formação concluída em 2017 com foco em sistemas industriais."),
        new("aboutCerts.item2.code", "MBA em Gestão de Projetos",
            "aboutCerts.item2.desc", "Especialização concluída em 2020 voltada a liderança e planejamento."),
        new("aboutCerts.item3.code", "Técnico em Manutenção Elétrica",
            "aboutCerts.item3.desc", "Base técnica construída entre 2009 e 2011.")
    };

    public List<TopicItem> TopicosPalestra { get; } = new()
    {
        new("aboutTalks.item1", "IA aplicada a ambientes industriais"),
        new("aboutTalks.item2", "Angular + .NET conectando SCADA e APIs"),
        new("aboutTalks.item3", "Automação inteligente com MQTT, OPC-UA e Teams")
    };

    public void OnGet() { }

    public record TimelineItem(
        string PeriodKey, string PeriodPt,
        string RoleKey, string RolePt,
        string DescKey, string DescPt);

    public record ValueStatement(
        string TitleKey, string TitlePt,
        string DescKey, string DescPt);

    public record Certification(
        string CodeKey, string CodePt,
        string DescKey, string DescPt);

    public record TopicItem(string Key, string TextPt);
}
