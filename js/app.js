/* ============================================================
   OFICINA FUMAÇA — i18n + router + renderers
   Pages mirror the Automech kit: home, about, services,
   service-details, projects, project-details, pricing,
   help-center, contact-us, 404
   ============================================================ */

/* ---------- image map (real demo imagery, hot-linked) ---------- */
const U = "https://automech.tokotema.xyz/wp-content/uploads/2025/02/";
const IMG = {
  heroMain:  U+"Untitled-design.jpg",
  heroSec:   U+"image-9.jpg",
  brands:    [U+"image_3-removebg-preview.png", U+"image-8.jpg", U+"image-9-1.jpg", U+"image-9-2.jpg"],
  line:      U+"Line.png",
  servicesBg:U+"image-4-1024x431.jpg",
  icons:     [U+"Garage-Car.png", U+"Diagnosis.png", U+"Group.png",
              U+"Car-Maintenance.png", U+"Gas-Station.png", U+"Balancing.png"],
  testBg:    U+"image-6-924x1024.jpg",
  test1:     U+"image-8-1.jpg",
  test2:     U+"image-8-2.jpg",
  vector:    U+"Vector-2.png",
  confidence:U+"image-7-946x1024.jpg",
  aboutT:[U+"image-10-1024x711.jpg", U+"image-12-1024x711.jpg", U+"image-11-1024x711.jpg"],
  vision:    U+"image-13-865x1024.jpg",
  team:[U+"image-13-1-970x1024.jpg", U+"image-14-970x1024.jpg", U+"image-15-970x1024.jpg"],
  proj:[U+"image-16-1024x547.jpg", U+"image-17-1024x547.jpg", U+"image-18-1024x547.jpg"],
  bookImg:   U+"image-20-1024x745.jpg",
  help:[U+"image-81.jpg", U+"image-82.jpg"],
};
const PH = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='100%25' height='100%25' fill='%230e1c2b'/%3E%3Ctext x='50%25' y='50%25' fill='%23f78b1e' font-family='sans-serif' font-size='20' text-anchor='middle' dominant-baseline='middle'%3EOFICINA FUMA%C3%87A%3C/text%3E%3C/svg%3E";

/* ============================================================
   I18N  —  headings verbatim from demo; body = meaningful copy
   ============================================================ */
const I18N = {
en:{
  brand:"OFICINA FUMAÇA", phone:"+1 (333) 000-0000",
  nav:{home:"Home",about:"About",services:"Services",service:"Service",serviceDetails:"Service Details",
       pages:"Pages",projects:"Projects",projectDetails:"Project Details",pricing:"Pricing",
       helpCenter:"Help Center",notFound:"404",contactUs:"Contact us"},
  ui:{getStarted:"Get Started",bookNow:"Book Now",learnMore:"Learn More",subscribe:"Subscribe",
      backHome:"Back to Home",callUs:"Call Us",emailLabel:"Email",officeLabel:"Office",
      fullName:"Full Name",emailAddress:"Email Address*",phoneNumber:"Phone Number",
      serviceNeeded:"Service Needed",additionalNotes:"Additional Notes",
      featureBenefit:"Feature & Benefit",perService:"/service",
      carModel:"Car Model",serviceDuration:"Service Duration",customerRating:"Customer Rating",
      support24:"Support 24 Hours",emailPlaceholder:"Enter your email",
      msgSent:"Thanks! We'll be in touch shortly.",msgSub:"Subscribed! Check your inbox."},
  home:{
    hero:{title:"Fast & Reliable Auto Repair",
      text:"Keep your vehicle in top condition with certified technicians, genuine parts and transparent pricing. We get you back on the road quickly.",
      btn1:"Get Started",btn2:"Our Services",
      cardQuote:"Oficina Fumaça fixed my car quickly and at a great price! Highly recommend their service",
      cardName:"Verified Customer",cardRole:"Auto Repair Review",cardRating:"4.9/5"},
    brands:{title:"Trusted by Leading Automotive Brands"},
    mechanics:{title:"Certified & Trusted Mechanics",
      text:"Our ASE-certified technicians deliver precision work on every make and model, backed by a lifetime warranty on labour.",
      counterLabel:"Years Experience",counterSub:"Trusted auto repair specialists since 2005",
      counterTarget:20,counterSuffix:"+"},
    excellence:{tag:"Driven by Excellence",title:"Quality Auto Care, Every Mile",
      text:"From routine maintenance to complex diagnostics, every job is handled with care, honesty and skill.",
      cards:[
        {title:"Skilled Technicians",text:"Factory-trained experts who diagnose and repair accurately."},
        {title:"Fast & Reliable Service",text:"Quick turnarounds without sacrificing quality or safety."},
        {title:"Transparent Pricing",text:"Clear quotes before we start — no hidden surprises."}]},
    services:{tag:"Expert Auto Repair",title:"Reliable Solutions for Every Vehicle",
      cards:[
        {title:"General Auto Repair",text:"Full-service maintenance and repair for all makes."},
        {title:"Engine Diagnostics",text:"Computerised diagnosis to find faults fast."},
        {title:"Battery Replacement",text:"Testing, replacement and charging done right."}]},
    trust:{tag:"Quality You Can Trust",title:"Reliable Repairs, Honest Service",
      text:"Independently reviewed and rated by real customers, mile after mile.",
      counterLabel:"Customer Satisfaction",counterSub:"Based on over 1,200 verified reviews",
      counterTarget:99,counterSuffix:"%",
      features:[
        {title:"Certified Technicians",text:"ASE-certified on every repair."},
        {title:"Convenient Location",text:"Easy to reach, easy to leave your car."},
        {title:"Emergency Support",text:"Roadside help when you need it most."},
        {title:"Transparent Pricing",text:"Written quotes, always."},
        {title:"Advanced Equipment",text:"Modern diagnostic tooling."},
        {title:"Quality Assurance",text:"Lifetime warranty on labour."}]},
    testimonials:{tag:"Trusted by Drivers",title:"Top-Rated Service, Every Time",
      items:[
        {name:"Lisa C. Packer",car:"Brake issues on Toyota Camry",rating:"4.5",
         text:"Brakes were diagnosed and fixed in a day. Honest, fast and fairly priced."},
        {name:"Michael R.",car:"Unclear auto repairs on Ford F-150",rating:"4.5",
         text:"Clear communication, no guesswork. My truck drives like new again."}]},
    process:{tag:"Your Auto, Our Process",title:"Efficient Service, Every Time",
      steps:[
        {title:"Contact Us",text:"Call, message or book online to start."},
        {title:"Vehicle Assessment",text:"We inspect and quote before any work."},
        {title:"Expert Repairs",text:"Certified technicians complete the job."}]},
    confidence:{tag:"Drive with Confidence",title:"High-Quality Service for Every Vehicle",
      features:[
        {title:"Advanced Equipment",text:"State-of-the-art diagnostic tooling."},
        {title:"Quick Turnaround",text:"Most jobs done within 48 hours."},
        {title:"Expert Technicians",text:"Factory-trained, ASE-certified."},
        {title:"Exceptional Support",text:"We answer every question."}]}
  },
  about:{
    hero:{tag:"About Us",title:"Driven by Excellence",
      text:"Since 2005, Oficina Fumaça has been the neighbourhood garage trusted for honest, precise auto care."},
    timeline:{tag:"Our Journey",title:"From Garage to Greatness",
      text:"A journey of excellence in auto care.",
      cards:[{year:"2005",title:"The Beginning",text:"Opened as a two-bay independent garage."},
             {year:"2018",title:"Growth & Expansion",text:"Expanded to a full 10-bay facility."},
             {year:"2023",title:"Leading in Auto Repair",text:"Now serving 30,000+ vehicles yearly."}]},
    vision:{tag:"Our Vision",
      quote:"To be the most trusted auto repair service, delivering precision, reliability, and exceptional customer satisfaction."},
    stats:[{label:"Happy Customers",target:50,suffix:"K+"},
           {label:"Oil Changes Weekly",target:300,suffix:"+"},
           {label:"Genuine Parts Stocked",target:15,suffix:"K+"},
           {label:"Cars Repaired",target:25,suffix:"K+"}],
    integrity:{tag:"Integrity in Every Fix",title:"Committed to Your Safety and Satisfaction",
      cards:[
        {title:"Honesty & Transparency",text:"Clear quotes, no upselling."},
        {title:"Expert Craftsmanship",text:"Precision work, every time."},
        {title:"Efficiency & Speed",text:"Fast turnarounds, safely done."},
        {title:"Reliability & Trust",text:"Parts and labour that last."},
        {title:"Sustainability Commitment",text:"Recycling and eco-friendly fluids."},
        {title:"Customer-Centric Approach",text:"Your goals drive every job."}]},
    team:{tag:"Meet Our Experts",title:"A Team Committed to Quality Service",
      members:[
        {name:"Ignacio Lang",role:"Founder & Lead Mechanic"},
        {name:"David Miller",role:"Senior Technician"},
        {name:"Sarah Johnson",role:"Customer Service Manager"}],
      join:"Join Our Team"},
    newsletter:{title:"Join Our Newsletter to Keep Up To Date With Us!"}
  },
  services:{
    hero:{tag:"Services",title:"Expert Auto Repair",
      text:"Reliable solutions for every vehicle, from routine service to major repair.",
      cards:[
        {title:"General Auto Repair",text:"Full-service maintenance and repair for all makes."},
        {title:"Engine Diagnostics",text:"Computerised diagnosis to find faults fast."},
        {title:"Battery Replacement",text:"Testing, replacement and charging done right."},
        {title:"Brake & Suspension",text:"Pads, rotors, struts and alignment."},
        {title:"Oil & Fluid Change",text:"Oil, filters, coolant and more."},
        {title:"Tire & Wheel Services",text:"Rotation, balancing and tyre change."}]},
    pricing:{tag:"Choose Your Plan",title:"Reliable Auto Services at Competitive Rates"}
  },
  pricing:{
    tag:"Choose Your Plan",title:"Reliable Auto Services at Competitive Rates",
    plans:[
      {name:"Basic Care",price:"$49.99",featured:false,
       features:["Oil Change","Tire Rotation","Basic Inspection","Fluid Top-Up","Advanced Diagnostics","Engine & Brake Check"]},
      {name:"Pro Care",price:"$99.99",featured:true,
       features:["Everything in Basic","Advanced Diagnostics","Brake & Engine Check","Battery Test","Full Car Detailing","A/C System Repair"]},
      {name:"Super Care",price:"$199.99",featured:false,
       features:["Everything in Standard","Full Car Detailing","A/C System Repair","Suspension & Alignment Check","24/7 Roadside Assistance","Free Follow-Up Inspection"]}],
    perService:"/service"
  },
  projects:{
    tag:"Our Best Repairs",title:"See How We Restore & Revive Vehicles",
    items:[
      {title:"Engine Repair",sub:"Complete Engine Overhaul",model:"Toyota Camry 2018",duration:"5 Days",rating:"5.0",
       text:"Full rebuild including timing, gaskets and fluid systems."},
      {title:"Brake System",sub:"Brake Pad & Rotor Replacement",model:"Honda Accord 2020",duration:"2 Days",rating:"4.8",
       text:"New pads, resurfaced rotors and bled lines."},
      {title:"Transmission Repair",sub:"Automatic Transmission Fix",model:"Ford Explorer 2017",duration:"4 Days",
       rating:"5.0",text:"Solenoid replacement and fluid service restored smooth shifts."}],
    book:{tag:"Book Your Repair Service",title:"Schedule an appointment and let our experts take care of your car"}
  },
  help:{
    faq:{tag:"Got Questions?",title:"Frequently Asked Questions",
      items:[
        {q:"What types of vehicles do you service?",a:"All makes and models — domestic, import, EV and hybrid. If it has wheels, we can work on it."},
        {q:"How long does a general repair take?",a:"Most routine jobs finish within 48 hours. Complex diagnostics may take longer; we always give an estimate first."},
        {q:"How much does an engine overhaul cost?",a:"Typical overhauls range from $499 to $1,500 depending on engine and parts. We quote before any work."},
        {q:"Do you offer a warranty on repairs?",a:"Yes — a lifetime warranty on labour and 24 months on parts we supply."}]},
    support:{tag:"Support & Assistance",title:"Explore our resources for quick solutions.",
      cards:[{title:"Repairs & Services",text:"Find the right service for your vehicle."},
             {title:"Pricing & Estimates",text:"See our plans and typical costs."},
             {title:"Contact Support",text:"Talk to a real person, fast."}],
      people:[{name:"Maddison Down",role:"Support 24 Hours"},{name:"Hudson Godfrey",role:"Support 24 Hours"}]},
    getInTouch:{tag:"Get in Touch",title:"We're just a call or message away",
      call:"Call Us",email:"Email",office:"Office",
      phone:"+2 333 000-0000",emailAddr:"automech@mail.com",address:"Anywhere Street, NY"}
  },
  contact:{
    getInTouch:{tag:"Get in Touch",title:"We're just a call or message away",
      phone:"+2 333 000-0000",emailAddr:"automech@mail.com",address:"Anywhere Street, NY"},
    book:{tag:"Book Your Repair Service",title:"Schedule an appointment and let our experts take care of your car"},
    faqTitle:"Got Questions?"
  },
  serviceDetail:{tag:"Service Details",title:"Engine Diagnostics",
    lead:"Computerised diagnostics that find the fault fast and fix it right.",
    body:"We use factory-level scan tools and a methodical process to pinpoint the root cause — not guesswork. You receive a written quote before any repair begins.",
    features:["Live OBD-II scanning","Fault code interpretation","Repair estimate before work","All makes & models supported"],
    related:"Other Services",cta:"Book This Service"},
  projectDetail:{tag:"Project Details",title:"Engine Repair",sub:"Complete Engine Overhaul",
    model:"Toyota Camry 2018",duration:"5 Days",rating:"5.0",
    body:"A full engine rebuild: timing components, head gaskets, injectors and a complete fluid service. The vehicle left our floor running like new.",
    back:"Back to Projects"},
  notFound:{title:"Page Not Found",text:"The page you're looking for doesn't exist or has moved.",button:"Back to Home"},
  footer:{intro:"Your trusted neighbourhood garage for fast, honest, certified auto repair since 2005.",
    colServices:"Services",colCompany:"Company",colLocation:"Location",
    serviceItems:["General Auto Repair","Battery Replacement","Engine Diagnostics","Brake & Suspension","Oil & Fluid Change"],
    companyItems:["Home","About Us","Projects","Blog","Help Center"],
    terms:"Terms of Use",privacy:"Privacy Policy",design:"Design by TokoTema",
    copyright:"Copyright © 2025 OFICINA FUMAÇA"},
  breadcrumbHome:"Home"
},

/* ---------------- PORTUGUÊS ---------------- */
pt:{
  brand:"OFICINA FUMAÇA", phone:"+1 (333) 000-0000",
  nav:{home:"Início",about:"Sobre",services:"Serviços",service:"Serviço",serviceDetails:"Detalhes do Serviço",
       pages:"Páginas",projects:"Projetos",projectDetails:"Detalhes do Projeto",pricing:"Preços",
       helpCenter:"Central de Ajuda",notFound:"404",contactUs:"Contato"},
  ui:{getStarted:"Começar",bookNow:"Reserve Agora",learnMore:"Saiba Mais",subscribe:"Assinar",
      backHome:"Voltar ao Início",callUs:"Ligue-nos",emailLabel:"E-mail",officeLabel:"Escritório",
      fullName:"Nome Completo",emailAddress:"E-mail*",phoneNumber:"Telefone",
      serviceNeeded:"Serviço Necessário",additionalNotes:"Observações Adicionais",
      featureBenefit:"Recurso & Benefício",perService:"/serviço",
      carModel:"Modelo do Carro",serviceDuration:"Duração do Serviço",customerRating:"Avaliação do Cliente",
      support24:"Suporte 24 Horas",emailPlaceholder:"Digite seu e-mail",
      msgSent:"Obrigado! Entraremos em contato em breve.",msgSub:"Inscrito! Verifique sua caixa de entrada."},
  home:{
    hero:{title:"Reparo Automotivo Rápido & Confiável",
      text:"Mantenha seu veículo impecável com técnicos certificados, peças genuínas e preços transparentes. Voltamos você à estrada rapidamente.",
      btn1:"Começar",btn2:"Nossos Serviços",
      cardQuote:"A Oficina Fumaça consertou meu carro rápido e por um ótimo preço! Recomendo muito o serviço",
      cardName:"Cliente Verificado",cardRole:"Avaliação de Reparo",cardRating:"4.9/5"},
    brands:{title:"Confiado pelas Principais Marcas Automotivas"},
    mechanics:{title:"Mecânicos Certificados & Confiáveis",
      text:"Nossos técnicos certificados entregam trabalho de precisão em cada modelo, com garantia vitalícia na mão de obra.",
      counterLabel:"Anos de Experiência",counterSub:"Especialistas confiáveis desde 2005",
      counterTarget:20,counterSuffix:"+"},
    excellence:{tag:"Movidos pela Excelência",title:"Cuidado Automotivo de Qualidade, Cada Milha",
      text:"Da manutenção de rotina ao diagnóstico complexo, cada trabalho é feito com cuidado, honestidade e perícia.",
      cards:[
        {title:"Técnicos Habilitados",text:"Especialistas treinados que diagnosticam e reparam com precisão."},
        {title:"Serviço Rápido & Confiável",text:"Entregas rápidas sem sacrificar qualidade ou segurança."},
        {title:"Preços Transparentes",text:"Orçamento claro antes de começar — sem surpresas."}]},
    services:{tag:"Reparo Automotivo Especializado",title:"Soluções Confiáveis para Cada Veículo",
      cards:[
        {title:"Reparo Geral Automotivo",text:"Manutenção e reparo completos para todas as marcas."},
        {title:"Diagnóstico de Motor",text:"Diagnóstico computadorizado para achar falhas rápido."},
        {title:"Substituição de Bateria",text:"Teste, troca e recarga feitos corretamente."}]},
    trust:{tag:"Qualidade em que Você Pode Confiar",title:"Reparos Confiáveis, Serviço Honesto",
      text:"Avaliados e classificados por clientes reais, milha após milha.",
      counterLabel:"Satisfação do Cliente",counterSub:"Baseado em mais de 1.200 avaliações verificadas",
      counterTarget:99,counterSuffix:"%",
      features:[
        {title:"Técnicos Certificados",text:"Certificados em cada reparo."},
        {title:"Localização Conveniente",text:"Fácil de chegar, fácil de deixar o carro."},
        {title:"Suporte de Emergência",text:"Auxílio roadside quando você mais precisa."},
        {title:"Preços Transparentes",text:"Orçamentos por escrito, sempre."},
        {title:"Equipamentos Avançados",text:"Ferramentas de diagnóstico modernas."},
        {title:"Garantia de Qualidade",text:"Garantia vitalícia na mão de obra."}]},
    testimonials:{tag:"Confiado pelos Motoristas",title:"Serviço Avaliado no Top, Sempre",
      items:[
        {name:"Lisa C. Packer",car:"Problemas de freio no Toyota Camry",rating:"4.5",
         text:"Freios diagnosticados e corrigidos em um dia. Honesto, rápido e justo."},
        {name:"Michael R.",car:"Reparos claros no Ford F-150",rating:"4.5",
         text:"Comunicação clara, sem achismo. Minha truck voltou a rodar novo."}]},
    process:{tag:"Seu Carro, Nosso Processo",title:"Serviço Eficiente, Todas as Vezes",
      steps:[
        {title:"Fale Conosco",text:"Ligue, mande mensagem ou reserve online."},
        {title:"Avaliação do Veículo",text:"Inspecionamos e orçamentamos antes."},
        {title:"Reparos Especializados",text:"Técnicos certificados completam o serviço."}]},
    confidence:{tag:"Dirija com Confiança",title:"Serviço de Alta Qualidade para Cada Veículo",
      features:[
        {title:"Equipamentos Avançados",text:"Ferramentas de diagnóstico de última geração."},
        {title:"Agilidade na Entrega",text:"A maioria dos serviços em 48 horas."},
        {title:"Técnicos Especialistas",text:"Treinados e certificados."},
        {title:"Suporte Excepcional",text:"Respondemos a todas as dúvidas."}]}
  },
  about:{
    hero:{tag:"Sobre Nós",title:"Movidos pela Excelência",
      text:"Desde 2005, a Oficina Fumaça é a garagem do bairro confiável pelo cuidado automotivo honesto e preciso."},
    timeline:{tag:"Nossa Jornada",title:"Da Garagem à Grandeza",
      text:"Uma jornada de excelência em cuidado automotivo.",
      cards:[{year:"2005",title:"O Começo",text:"Aberta como uma garagem independente de duas vagas."},
             {year:"2018",title:"Crescimento & Expansão",text:"Expandida para uma instalação com 10 vagas."},
             {year:"2023",title:"Liderança em Reparo Automotivo",text:"Atendendo 30.000+ veículos por ano."}]},
    vision:{tag:"Nossa Visão",
      quote:"Ser o serviço de reparo automotivo mais confiável, entregando precisão, confiabilidade e satisfação excepcional do cliente."},
    stats:[{label:"Clientes Satisfeitos",target:50,suffix:"K+"},
           {label:"Trocas de Óleo Semanais",target:300,suffix:"+"},
           {label:"Peças Genuínas em Estoque",target:15,suffix:"K+"},
           {label:"Carros Reparados",target:25,suffix:"K+"}],
    integrity:{tag:"Integridade em Cada Reparo",title:"Comprometidos com Sua Segurança e Satisfação",
      cards:[
        {title:"Honestidade & Transparência",text:"Orçamentos claros, sem venda extra."},
        {title:"Artesanato Especializado",text:"Trabalho de precisão, sempre."},
        {title:"Eficiência & Velocidade",text:"Agilidade com segurança."},
        {title:"Confiabilidade & Confiança",text:"Peças e mão de obra duráveis."},
        {title:"Compromisso de Sustentabilidade",text:"Reciclagem e fluidos ecológicos."},
        {title:"Abordagem Centrada no Cliente",text:"Seus objetivos guiam cada serviço."}]},
    team:{tag:"Conheça Nossos Especialistas",title:"Uma Equipe Comprometida com Serviço de Qualidade",
      members:[
        {name:"Ignacio Lang",role:"Fundador & Mecânico Líder"},
        {name:"David Miller",role:"Técnico Sênior"},
        {name:"Sarah Johnson",role:"Gerente de Atendimento ao Cliente"}],
      join:"Junte-se à Equipe"},
    newsletter:{title:"Assine Nossa Newsletter para se Manter Atualizado!"}
  },
  services:{
    hero:{tag:"Serviços",title:"Reparo Automotivo Especializado",
      text:"Soluções confiáveis para cada veículo, do serviço de rotina ao reparo majoritário.",
      cards:[
        {title:"Reparo Geral Automotivo",text:"Manutenção e reparo completos para todas as marcas."},
        {title:"Diagnóstico de Motor",text:"Diagnóstico computadorizado para achar falhas rápido."},
        {title:"Substituição de Bateria",text:"Teste, troca e recarga feitos corretamente."},
        {title:"Freios & Suspensão",text:"Pastilhas, discos, amortecedores e alinhamento."},
        {title:"Troca de Óleo & Fluidos",text:"Óleo, filtros, aditivo e mais."},
        {title:"Serviços de Pneus & Rodas",text:"Rodízio, balanceamento e troca de pneus."}]},
    pricing:{tag:"Escolha Seu Plano",title:"Serviços Automotivos Confiáveis a Preços Competitivos"}
  },
  pricing:{
    tag:"Escolha Seu Plano",title:"Serviços Automotivos Confiáveis a Preços Competitivos",
    plans:[
      {name:"Cuidado Básico",price:"$49.99",featured:false,
       features:["Troca de Óleo","Rodízio de Pneus","Inspeção Básica","Reposição de Fluidos","Diagnóstico Avançado","Verificação de Motor & Freio"]},
      {name:"Cuidado Pro",price:"$99.99",featured:true,
       features:["Tudo do Básico","Diagnóstico Avançado","Verificação de Freio & Motor","Teste de Bateria","Detalhamento Completo","Reparo do Ar-Condicionado"]},
      {name:"Cuidado Super",price:"$199.99",featured:false,
       features:["Tudo do Padrão","Detalhamento Completo","Reparo do Ar-Condicionado","Verificação de Suspensão & Alinhamento","Assistência 24/7","Inspeção de Acompanhamento Grátis"]}],
    perService:"/serviço"
  },
  projects:{
    tag:"Nossos Melhores Reparos",title:"Veja Como Restauramos & Revitalizamos Veículos",
    items:[
      {title:"Reparo de Motor",sub:"Revisão Completa de Motor",model:"Toyota Camry 2018",duration:"5 Dias",rating:"5.0",
       text:"Reconstrução completa incluindo temporizador, juntas e sistemas de fluido."},
      {title:"Sistema de Freio",sub:"Substituição de Pastilhas & Discos",model:"Honda Accord 2020",duration:"2 Dias",rating:"4.8",
       text:"Pastilhas novas, discos retificados e linhas purgadas."},
      {title:"Reparo de Transmissão",sub:"Reparo de Transmissão Automática",model:"Ford Explorer 2017",duration:"4 Dias",
       rating:"5.0",text:"Troca de solenoide e serviço de fluido restauraram trocas suaves."}],
    book:{tag:"Reserve Seu Serviço de Reparo",title:"Agende um compromisso e deixe nossos especialistas cuidarem do seu carro"}
  },
  help:{
    faq:{tag:"Tem Dúvidas?",title:"Perguntas Frequentes",
      items:[
        {q:"Que tipos de veículos você atende?",a:"Todas as marcas e modelos — nacionais, importados, EV e híbridos. Se tem rodas, sabemos trabalhar."},
        {q:"Quanto tempo leva um reparo geral?",a:"A maioria dos serviços de rotina termina em 48 horas. Diagnósticos complexos podem demorar mais; sempre damos estimativa antes."},
        {q:"Quanto custa uma revisão completa de motor?",a:"Revisões típicas variam de $499 a $1.500 conforme motor e peças. Orçamentamos antes de qualquer serviço."},
        {q:"Você oferece garantia nos reparos?",a:"Sim — garantia vitalícia na mão de obra e 24 meses nas peças que fornecemos."}]},
    support:{tag:"Suporte & Assistência",title:"Explore nossos recursos para soluções rápidas.",
      cards:[{title:"Reparos & Serviços",text:"Encontre o serviço certo para seu veículo."},
             {title:"Preços & Orçamentos",text:"Veja nossos planos e custos típicos."},
             {title:"Contatar Suporte",text:"Fale com uma pessoa de verdade, rápido."}],
      people:[{name:"Maddison Down",role:"Suporte 24 Horas"},{name:"Hudson Godfrey",role:"Suporte 24 Horas"}]},
    getInTouch:{tag:"Entre em Contato",title:"Estamos a uma chamada ou mensagem",
      call:"Ligue-nos",email:"E-mail",office:"Escritório",
      phone:"+2 333 000-0000",emailAddr:"automech@mail.com",address:"Anywhere Street, NY"}
  },
  contact:{
    getInTouch:{tag:"Entre em Contato",title:"Estamos a uma chamada ou mensagem",
      phone:"+2 333 000-0000",emailAddr:"automech@mail.com",address:"Anywhere Street, NY"},
    book:{tag:"Reserve Seu Serviço de Reparo",title:"Agende um compromisso e deixe nossos especialistas cuidarem do seu carro"},
    faqTitle:"Tem Dúvidas?"
  },
  serviceDetail:{tag:"Detalhes do Serviço",title:"Diagnóstico de Motor",
    lead:"Diagnósticos computadorizados que acham a falha rápido e corrigem certo.",
    body:"Usamos ferramentas de nível de fábrica e um processo metódico para localizar a causa raiz — não achismo. Você recebe um orçamento por escrito antes de qualquer reparo.",
    features:["Leitura OBD-II ao vivo","Interpretação de códigos de falha","Estimativa de reparo antes do serviço","Todas as marcas & modelos atendidos"],
    related:"Outros Serviços",cta:"Reserve Este Serviço"},
  projectDetail:{tag:"Detalhes do Projeto",title:"Reparo de Motor",sub:"Revisão Completa de Motor",
    model:"Toyota Camry 2018",duration:"5 Dias",rating:"5.0",
    body:"Reconstrução completa do motor: componentes de temporizador, juntas do cabeçote, bicos injetores e serviço completo de fluidos. O veículo saiu do nosso piso rodando como novo.",
    back:"Voltar aos Projetos"},
  notFound:{title:"Página Não Encontrada",text:"A página que você procura não existe ou foi movida.",button:"Voltar ao Início"},
  footer:{intro:"Sua garagem de bairro confiável para reparo automotivo rápido, honesto e certificado desde 2005.",
    colServices:"Serviços",colCompany:"Empresa",colLocation:"Localização",
    serviceItems:["Reparo Geral Automotivo","Substituição de Bateria","Diagnóstico de Motor","Freios & Suspensão","Troca de Óleo & Fluidos"],
    companyItems:["Início","Sobre Nós","Projetos","Blog","Central de Ajuda"],
    terms:"Termos de Uso",privacy:"Política de Privacidade",design:"Design by TokoTema",
    copyright:"Copyright © 2025 OFICINA FUMAÇA"},
  breadcrumbHome:"Início"
},

/* ---------------- 日本語 ---------------- */
ja:{
  brand:"OFICINA FUMAÇA", phone:"+1 (333) 000-0000",
  nav:{home:"ホーム",about:"会社概要",services:"サービス",service:"サービス",serviceDetails:"サービス詳細",
       pages:"ページ",projects:"プロジェクト",projectDetails:"プロジェクト詳細",pricing:"料金",
       helpCenter:"ヘルプセンター",notFound:"404",contactUs:"お問い合わせ"},
  ui:{getStarted:"はじめる",bookNow:"今すぐ予約",learnMore:"詳しく見る",subscribe:"登録",
      backHome:"ホームへ戻る",callUs:"電話する",emailLabel:"メール",officeLabel:"事务所",
      fullName:"氏名",emailAddress:"メール*",phoneNumber:"電話番号",
      serviceNeeded:"必要なサービス",additionalNotes:"補足事項",
      featureBenefit:"機能 & 利点",perService:"/サービス",
      carModel:"車種",serviceDuration:"作業日数",customerRating:"顧客評価",
      support24:"24時間サポート",emailPlaceholder:"メールアドレスを入力",
      msgSent:"ありがとうございます！追ってご連絡します。",msgSub:"登録完了！受信ボックスをご確認ください。"},
  home:{
    hero:{title:"迅速で信頼できる自動車修理",
      text:"認定技術者・純正部品・明朗な価格で、お車を常に最良の状態に。すぐにご愛車をお返します。",
      btn1:"はじめる",btn2:"サービス一覧",
      cardQuote:"Oficina Fumaçaは車を迅速に、良心的に修理してくれました！ぜひおすすめです",
      cardName:"認証済み顧客",cardRole:"自動車修理レビュー",cardRating:"4.9/5"},
    brands:{title:"主要自動車ブランドに信頼される"},
    mechanics:{title:"認証済みの信頼できるメカニック",
      text:"認定技術者が全車種で正確な作業を完了。作業には终身保証付。",
      counterLabel:"年の経験",counterSub:"2005年から信頼される自動車修理の専門家",
      counterTarget:20,counterSuffix:"+"},
    excellence:{tag:"卓越性に突き動かされて",title:"每キロメートル、高品質の自動車ケア",
      text:"定期点検から複雑な診断まで、すべての作業を丁寧・誠実・熟練で対応します。",
      cards:[
        {title:"熟練した技術者",text:"メーカー訓練を受けた専門家が正確に診断・修理。"},
        {title:"迅速で信頼できるサービス",text:"品質と安全性を犠牲にしない短納期。"},
        {title:"明朗な価格設定",text:"作業前の見積明記 — 隠れた費用なし。"}]},
    services:{tag:"専門的な自動車修理",title:"すべての車両に対応する信頼できるソリューション",
      cards:[
        {title:"一般的な自動車修理",text:"全車種対応のフルメンテナンスと修理。"},
        {title:"エンジン診断",text:"コンピュータ診断で故障を迅速発見。"},
        {title:"バッテリー交換",text:"テスト・交換・充電をproperに実施。"}]},
    trust:{tag:"信頼できる品質",title:"信頼できる修理、誠実なサービス",
      text:"実際の顧客による評価・高評価。于一枚ずつ。",
      counterLabel:"顧客満足度",counterSub:"1,200件超の認証レビューに基づく",
      counterTarget:99,counterSuffix:"%",
      features:[
        {title:"認証技術者",text:"全修理で認証取得。"},
        {title:"便利な立地",text:"アクセス良好、車の預かりも簡単。"},
        {title:"緊急サポート",text:"必要な時にロードサービス対応。"},
        {title:"明朗な価格設定",text:"書面見積を常に提示。"},
        {title:"先進設備",text:"最新の診断ツール。"},
        {title:"品質保証",text:"作業に终身保証。"}]},
    testimonials:{tag:"ドライバーに信頼される",title:"毎回最高評価のサービス",
      items:[
        {name:"Lisa C. Packer",car:"トヨタ・カムリのブレーキトラブル",rating:"4.5",
         text:"ブレーキを1日で診断・修正。誠実で迅速、適正価格。"},
        {name:"Michael R.",car:"フォード・F-150の明確な修理",rating:"4.5",
         text:"明確な連絡、推測なし。トラックは新品同様に復活。"}]},
    process:{tag:"あなたの車、私たちのプロセス",title:"毎回効率的なサービス",
      steps:[
        {title:"お問い合わせ",text:"電話・メッセージ・オンライン予約で開始。"},
        {title:"車両評価",text:"作業前に点検と見積り。"},
        {title:"専門修理",text:"認定技術者が作業を完了。"}]},
    confidence:{tag:"自信を持って運転",title:"すべての車両への高品質サービス",
      features:[
        {title:"先進設備",text:"最先端の診断ツール。"},
        {title:"迅速な対応",text:"多くの作業を48時間以内に完了。"},
        {title:"専門の技術者",text:"メーカー訓練・認証取得。"},
        {title:"卓越したサポート",text:"あらゆる質問に回答。"}]}
  },
  about:{
    hero:{tag:"会社概要",title:"卓越性に突き動かされて",
      text:"2005年以来、Oficina Fumaçaは誠実で正確な自動車ケアで地域に信頼されるガレージです。"},
    timeline:{tag:"私たちの歩み",title:"ガレージから偉大さへ",
      text:"自動車ケアにおける卓越への旅。",
      cards:[{year:"2005",title:"はじまり",text:"2ベイの独立ガレージとして開業。"},
             {year:"2018",title:"成長 & 拡大",text:"10ベイのフル施設へ拡大。"},
             {year:"2023",title:"自動車修理のリーダー",text:"年間30,000台超に対応中。"}]},
    vision:{tag:"ビジョン",
      quote:"精密性・信頼性・例外的な顧客満足を提供する、最も信頼される自動車修理サービスになること。"},
    stats:[{label:"満足顧客",target:50,suffix:"K+"},
           {label:"週次オイル交換",target:300,suffix:"+"},
           {label:"純正部品在庫",target:15,suffix:"K+"},
           {label:"修理完了車",target:25,suffix:"K+"}],
    integrity:{tag:"すべての修理に誠実さを",title:"安全と満足をコミット",
      cards:[
        {title:"誠実 & 透明",text:"見積明記、押し売りなし。"},
        {title:"熟練の技",text:"正確な作業、毎回。"},
        {title:"効率 & 速さ",text:"安全な短納期。"},
        {title:"信頼 & 安心",text:"長持ちする部品と作業。"},
        {title:"持続可能性へのコミット",text:"リサイクルと環境配慮液。"},
        {title:"顧客中心",text:"お客様の目標がすべての作業を導く。"}]},
    team:{tag:"専門家たちを紹介",title:"品質あるサービスに尽力するチーム",
      members:[
        {name:"Ignacio Lang",role:"創業者 & リードメカニック"},
        {name:"David Miller",role:"シニア技術者"},
        {name:"Sarah Johnson",role:"カスタマーサービス.manager"}],
      join:"チームに参加する"},
    newsletter:{title:"ニュースレター登録で最新情報を受け取る！"}
  },
  services:{
    hero:{tag:"サービス",title:"専門的な自動車修理",
      text:"定期点検から大型修理まで、すべての車両に対応する信頼できるソリューション。",
      cards:[
        {title:"一般的な自動車修理",text:"全車種対応のフルメンテナンスと修理。"},
        {title:"エンジン診断",text:"コンピュータ診断で故障を迅速発見。"},
        {title:"バッテリー交換",text:"テスト・交換・充電をproperに実施。"},
        {title:"ブレーキ & サスペンション",text:"パッド・ローター・ストラット・アライメント。"},
        {title:"オイル & 液交換",text:"オイル・フィルター・クーラントほか。"},
        {title:"タイヤ & ホイールサービス",text:"ローテーション・バランス・タイヤ交換。"}]},
    pricing:{tag:"プランを選ぶ",title:"競争力のある価格で信頼できる自動車サービス"}
  },
  pricing:{
    tag:"プランを選ぶ",title:"競争力のある価格で信頼できる自動車サービス",
    plans:[
      {name:"ベーシックケア",price:"$49.99",featured:false,
       features:["オイル交換","タイヤローテーション","基本点検","液補給","高度診断","エンジン&ブレーキ点検"]},
      {name:"プロケア",price:"$99.99",featured:true,
       features:["ベーシック全内容","高度診断","ブレーキ&エンジン点検","バッテリーテスト","フルカーディテール","ACシステム修理"]},
      {name:"スーパーケア",price:"$199.99",featured:false,
       features:["標準全内容","フルカーディテール","ACシステム修理","サスペンション&アライメント点検","24/7ロードサービス","無料フォロー点検"]}],
    perService:"/サービス"
  },
  projects:{
    tag:"最高の修理実績",title:"車両を修復・復活させる様子を見る",
    items:[
      {title:"エンジン修理",sub:"フルエンジンオーバーホール",model:"トヨタ・カムリ 2018",duration:"5日",rating:"5.0",
       text:"タイミング・ガスケット・液系统の完全再構築。"},
      {title:"ブレーキシステム",sub:"パッド&ローター交換",model:"ホンダ・アコード 2020",duration:"2日",rating:"4.8",
       text:"新パッド、ローター研磨、ラインブリード。"},
      {title:"ミッション修理",sub:"AT修復",model:"フォード・エクスプローラー 2017",duration:"4日",
       rating:"5.0",text:"ソレノイド交換と液交換でスムーズな変速を回復。"}],
    book:{tag:"修理サービスを予約",title:"予約を入れて、専門家があなたの車を担当します"}
  },
  help:{
    faq:{tag:"疑問はありますか？",title:"よくある質問",
      items:[
        {q:"対応可能な車種は？",a:"全車種・全メーカー — 国産・輸入・EV・ハイブリッド。車輪があれば対応可能。"},
        {q:"一般的な修理の所要時間は？",a:"多くの作業は48時間以内。複雑な診断は更长くなることも、必ず事前に見積り。"},
        {q:"エンジンオーバーホールの費用は？",a:"一般的なオーバーホールは$499〜$1,500。エンジンと部品次第。作業前見積り。"},
        {q:"修理に保証は付く？",a:"はい — 作業に终身保証、供給部品は24ヶ月保証。"}]},
    support:{tag:"サポート & 支援",title:"迅速な解決のためのリソースをご利用ください。",
      cards:[{title:"修理 & サービス",text:"お車に最適なサービスを探す。"},
             {title:"料金 & 見積り",text:"プランと typical 費用を見る。"},
             {title:"サポート contacted",text:".real な人と迅速に会話。"}],
      people:[{name:"Maddison Down",role:"24時間サポート"},{name:"Hudson Godfrey",role:"24時間サポート"}]},
    getInTouch:{tag:"お問い合わせ",title:"電話やメッセージでいつでもご連絡ください",
      call:"電話する",email:"メール",office:"事务所",
      phone:"+2 333 000-0000",emailAddr:"automech@mail.com",address:"Anywhere Street, NY"}
  },
  contact:{
    getInTouch:{tag:"お問い合わせ",title:"電話やメッセージでいつでもご連絡ください",
      phone:"+2 333 000-0000",emailAddr:"automech@mail.com",address:"Anywhere Street, NY"},
    book:{tag:"修理サービスを予約",title:"予約を入れて、専門家があなたの車を担当します"},
    faqTitle:"疑問はありますか？"
  },
  serviceDetail:{tag:"サービス詳細",title:"エンジン診断",
    lead:"コンピュータ診断で故障を迅速発見、正確に修正。",
    body:"メーカーレベルのツールと体系的なプロセスで根本原因を特定 — 推測なし。修理前に書面見積りを提示。",
    features:["OBD-II ライブスキャン","故障コード解釈","作業前の見積り","全車種・全メーカー対応"],
    related:"他のサービス",cta:"このサービスを予約"},
  projectDetail:{tag:"プロジェクト詳細",title:"エンジン修理",sub:"フルエンジンオーバーホール",
    model:"トヨタ・カムリ 2018",duration:"5日",rating:"5.0",
    body:"完全なエンジン再構築：タイミング部品、ヘッドガスケット、インジェクター、フル液交換。車両は新品同様に走って帰りました。",
    back:"プロジェクトへ戻る"},
  notFound:{title:"ページが見つかりません",text:"お探しのページは存在しないか移動しました。",button:"ホームへ戻る"},
  footer:{intro:"2005年から、迅速・誠実・認定の自動車修理をお手伝いする、地域に信頼されるガレージ。",
    colServices:"サービス",colCompany:"会社",colLocation:"所在地",
    serviceItems:["一般的な自動車修理","バッテリー交換","エンジン診断","ブレーキ&サスペンション","オイル&液交換"],
    companyItems:["ホーム","会社概要","プロジェクト","ブログ","ヘルプセンター"],
    terms:"利用規約",privacy:"プライバシーポリシー",design:"Design by TokoTema",
    copyright:"Copyright © 2025 OFICINA FUMAÇA"},
  breadcrumbHome:"ホーム"
}
};

/* ============================================================
   state + helpers
   ============================================================ */
let lang = localStorage.getItem('of_lang') || 'en';
const T = () => I18N[lang];
const $  = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function img(url,alt){return `<img src="${url}" alt="${esc(alt)}" loading="lazy" onerror="this.src='${PH}'">`;}

/* ============================================================
   section renderers (read from T())
   ============================================================ */
function secHead(tag,title,text,align){
  return `<div class="sec-head ${align==='left'?'left':''}">
    ${tag?`<span class="sec-tag">${esc(tag)}</span>`:''}
    <h2 class="sec-title">${esc(title)}</h2>
    ${text?`<p class="sec-text">${esc(text)}</p>`:''}
  </div>`;
}
function counter(label,target,suffix,sub){
  return `<div class="counter-box">
    <div class="counter-num" data-counter="${target}" data-suffix="${esc(suffix)}">0${suffix}</div>
    <div class="counter-label">${esc(label)}</div>
    ${sub?`<div class="counter-sub">${esc(sub)}</div>`:''}
  </div>`;
}
function cardGrid(cards,withIcon){
  return `<div class="grid-3">${cards.map((c,i)=>`
    <div class="card">
      ${withIcon?`<div class="icon"><img src="${IMG.icons[i%IMG.icons.length]}" alt="" onerror="this.src='${PH}'"></div>`:''}
      <h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>
    </div>`).join('')}</div>`;
}
function featureRow(features){
  return `<div class="feature-row">${features.map((f,i)=>`
    <div class="feature"><div class="dot">${i+1}</div><div><h4>${esc(f.title)}</h4><p>${esc(f.text)}</p></div></div>`).join('')}</div>`;
}
function testimonials(items){
  const imgs=[IMG.test1,IMG.test2];
  return `<div class="testi-grid">${items.map((t,i)=>`
    <div class="testi">${img(imgs[i],t.name)}
      <div><h4>${esc(t.name)}</h4>
      <div class="stars">${esc(t.rating)} / 5</div>
      <div class="car">${esc(t.car)}</div>
      <p>${esc(t.text)}</p></div></div>`).join('')}</div>`;
}
function processSteps(steps){
  return `<div class="steps">${steps.map((s,i)=>`
    <div class="step"><div class="num">${i+1}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join('')}</div>`;
}
function pricingPlans(plans,perService){
  return `<div class="price-grid">${plans.map(p=>`
    <div class="price-card ${p.featured?'featured':''}">
      <h3>${esc(p.name)}</h3>
      <div class="price">${esc(p.price)} <span>${esc(perService)}</span></div>
      <p class="price-desc">Reliable service at a fair, fixed price.</p>
      <ul>${p.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>
      <a href="#/contact-us" class="btn btn-accent">${esc(T().ui.bookNow)}</a>
    </div>`).join('')}</div>`;
}
function projectCards(items){
  return `<div class="proj-grid">${items.map((p,i)=>`
    <a class="proj-card" href="#/project-details">
      ${img(IMG.proj[i],p.title)}
      <div class="proj-body">
        <span class="proj-cat">${esc(p.sub)}</span>
        <h3>${esc(p.title)}</h3>
        <div class="proj-meta">
          <div><b>${esc(T().ui.carModel)}:</b> ${esc(p.model)}</div>
          <div><b>${esc(T().ui.serviceDuration)}:</b> ${esc(p.duration)}</div>
          <div><b>${esc(T().ui.customerRating)}:</b> <span class="proj-rating">${esc(p.rating)}</span></div>
        </div>
        <p>${esc(p.text)}</p>
      </div>
    </a>`).join('')}</div>`;
}
function teamGrid(members){
  const socials=['facebook','twitter','linkedin','instagram'];
  return `<div class="team-grid">${members.map((m,i)=>`
    <div class="team-card">${img(IMG.team[i],m.name)}
      <div class="team-body">
        <h3>${esc(m.name)}</h3>
        <div class="team-role">${esc(m.role)}</div>
        <div class="socials">${socials.map(s=>`<a href="#" aria-label="${s}">${s[0].toUpperCase()}</a>`).join('')}</div>
      </div></div>`).join('')}</div>`;
}
function faqList(items){
  return `<div class="faq">${items.map((f,i)=>`
    <div class="faq-item ${i===0?'open':''}">
      <button class="faq-q" type="button">${esc(f.q)}<span class="chev">▾</span></button>
      <div class="faq-a"><p>${esc(f.a)}</p></div>
    </div>`).join('')}</div>`;
}
function bookForm(){
  const u=T().ui;
  return `<form class="form-card" id="bookForm">
    <div class="form-row">
      <div class="field"><label>${esc(u.fullName)}</label><input name="name" required></div>
      <div class="field"><label>${esc(u.emailAddress)}</label><input type="email" name="email" required></div>
      <div class="field"><label>${esc(u.phoneNumber)}</label><input name="phone"></div>
      <div class="field"><label>${esc(u.serviceNeeded)}</label>
        <select name="service">${T().home.services.cards.map(c=>`<option>${esc(c.title)}</option>`).join('')}
        <option>Other</option></select></div>
      <div class="field"><label>${esc(u.additionalNotes)}</label><textarea name="notes"></textarea></div>
      <button class="btn btn-accent" type="submit">${esc(u.bookNow)}</button>
      <div class="form-msg" data-msg></div>
    </div>
  </form>`;
}
function newsletter(){
  const u=T().ui;
  return `<section class="newsletter"><div class="container news-inner">
    <h2>${esc(T().about.newsletter.title)}</h2>
    <form class="news-form" id="newsForm">
      <input type="email" placeholder="${esc(u.emailPlaceholder)}" required>
      <button class="btn btn-accent" type="submit">${esc(u.subscribe)}</button>
    </form>
    <div class="form-msg" data-msg style="display:none;color:#f78b1e"></div>
  </div></section>`;
}
function contactInfo(){
  const h=T().help.getInTouch, u=T().ui;
  const rows=[
    {dot:"☎",title:h.call,text:h.phone},
    {dot:"✉",title:h.email,text:h.emailAddr},
    {dot:"⌖",title:h.office,text:h.address}];
  return `<div class="contact-info">${rows.map(r=>`
    <div class="info-card"><div class="dot">${r.dot}</div><div><h4>${esc(r.title)}</h4><p>${esc(r.text)}</p></div></div>`).join('')}</div>`;
}
function breadcrumb(items){
  const t=T();
  return `<div class="breadcrumb"><div class="container crumbs">
    <a href="#/home">${esc(t.breadcrumbHome)}</a>
    ${items.map(i=>`<span class="sep">/</span><a href="${i[0]}">${esc(i[1])}</a>`).join('')}
  </div></div>`;
}

/* ============================================================
   pages
   ============================================================ */
const PAGES = {
  home(){
    const t=T();
    return `
    <section class="hero"><div class="container hero-grid">
      <div class="hero-copy">
        ${secHead(null,t.home.hero.title,t.home.hero.text,'left')}
        <div class="hero-btns">
          <a href="#/contact-us" class="btn btn-accent">${esc(t.home.hero.btn1)}</a>
          <a href="#/services" class="btn btn-outline">${esc(t.home.hero.btn2)}</a>
        </div>
      </div>
      <div class="hero-media">
        ${img(IMG.heroMain,'Auto repair')}
        <div class="hero-card">
          <div class="stars">★ ${esc(t.home.hero.cardRating)}</div>
          <p>${esc(t.home.hero.cardQuote)}</p>
          <div class="who">${esc(t.home.hero.cardName)} · ${esc(t.home.hero.cardRole)}</div>
        </div>
      </div>
    </div></section>

    <section class="brands"><div class="container">
      <h2>${esc(t.home.brands.title)}</h2>
      <div class="brand-row">${IMG.brands.map(b=>img(b,'Brand')).join('')}</div>
    </div></section>

    <section class="section"><div class="container mech-grid">
      <div class="mech-media">${img(IMG.line,'Mechanics')}${img(IMG.heroSec,'Mechanics')}</div>
      <div>
        ${secHead(t.home.mechanics.title,null,t.home.mechanics.text,'left')}
        ${counter(t.home.mechanics.counterLabel,t.home.mechanics.counterTarget,t.home.mechanics.counterSuffix,t.home.mechanics.counterSub)}
      </div>
    </div></section>

    <section class="section soft"><div class="container">
      ${secHead(t.home.excellence.tag,t.home.excellence.title,t.home.excellence.text)}
      ${cardGrid(t.home.excellence.cards,false)}
    </div></section>

    <section class="section"><div class="container">
      ${secHead(t.home.services.tag,t.home.services.title,null)}
      ${cardGrid(t.home.services.cards,true)}
    </div></section>

    <section class="section dark"><div class="container">
      ${secHead(t.home.trust.tag,t.home.trust.title,t.home.trust.text)}
      ${counter(t.home.trust.counterLabel,t.home.trust.counterTarget,t.home.trust.counterSuffix,t.home.trust.counterSub)}
      <div style="margin-top:40px">${featureRow(t.home.trust.features)}</div>
    </div></section>

    <section class="section soft"><div class="container">
      ${secHead(t.home.testimonials.tag,t.home.testimonials.title,null)}
      ${testimonials(t.home.testimonials.items)}
    </div></section>

    <section class="section"><div class="container">
      ${secHead(t.home.process.tag,t.home.process.title,null)}
      ${processSteps(t.home.process.steps)}
    </div></section>

    <section class="section soft"><div class="container">
      ${secHead(t.home.confidence.tag,t.home.confidence.title,null)}
      <div class="detail-grid">
        <div>${img(IMG.confidence,'Confidence')}</div>
        <div>${featureRow(t.home.confidence.features)}</div>
      </div>
    </div></section>
    ${newsletter()}`;
  },

  about(){
    const t=T();
    return `
    ${breadcrumb([['#/about',t.about.hero.tag]])}
    <section class="hero"><div class="container">
      ${secHead(t.about.hero.tag,t.about.hero.title,t.about.hero.text)}
    </div></section>

    <section class="section soft"><div class="container">
      ${secHead(t.home.excellence.tag,t.home.excellence.title,t.home.excellence.text)}
      ${cardGrid(t.home.excellence.cards,false)}
    </div></section>

    <section class="section"><div class="container">
      ${secHead(t.about.timeline.tag,t.about.timeline.title,t.about.timeline.text)}
      <div class="timeline">${t.about.timeline.cards.map((c,i)=>`
        <div class="card">${img(IMG.aboutT[i],c.title)}
        <div class="year">${esc(c.year)}</div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join('')}</div>
    </div></section>

    <section class="section dark"><div class="container">
      ${secHead(t.about.vision.tag,null,null)}
      <p class="sec-title" style="text-align:center;max-width:640px;margin:0 auto">“${esc(t.about.vision.quote)}”</p>
    </div></section>

    <section class="section"><div class="container">
      ${secHead(null,'Trusted Numbers',null)}
      <div class="grid-4">${t.about.stats.map(s=>counter(s.label,s.target,s.suffix)).join('')}</div>
    </div></section>

    <section class="section soft"><div class="container">
      ${secHead(t.about.integrity.tag,t.about.integrity.title,null)}
      ${cardGrid(t.about.integrity.cards,false)}
    </div></section>

    <section class="section"><div class="container">
      ${secHead(t.about.team.tag,t.about.team.title,null)}
      ${teamGrid(t.about.team.members)}
    </div></section>
    ${newsletter()}`;
  },

  services(){
    const t=T();
    return `
    ${breadcrumb([['#/services',t.services.hero.tag]])}
    <section class="hero"><div class="container">
      ${secHead(t.services.hero.tag,t.services.hero.title,t.services.hero.text)}
    </div></section>
    <section class="section soft"><div class="container">
      ${cardGrid(t.services.hero.cards,true)}
    </div></section>
    <section class="section"><div class="container">
      ${secHead(t.pricing.tag,t.pricing.title,null)}
      ${pricingPlans(t.pricing.plans,t.pricing.perService)}
    </div></section>
    <section class="section soft"><div class="container">
      ${secHead(t.projects.tag,t.projects.title,null)}
      ${projectCards(t.projects.items)}
    </div></section>
    <section class="section"><div class="container">
      ${secHead(t.home.testimonials.tag,t.home.testimonials.title,null)}
      ${testimonials(t.home.testimonials.items)}
    </div></section>
    ${newsletter()}`;
  },

  'service-details'(){
    const t=T(), s=t.serviceDetail;
    return `
    ${breadcrumb([['#/services',t.nav.services],['#/service-details',s.title]])}
    <section class="detail-hero"><div class="container">
      ${secHead(s.tag,s.title,s.lead)}
      <div class="detail-grid">
        <div>
          <p>${esc(s.body)}</p>
          <div class="feature-row" style="grid-template-columns:1fr 1fr;margin-top:24px">
            ${s.features.map(f=>`<div class="feature"><div class="dot">✓</div><div><h4>${esc(f)}</h4></div></div>`).join('')}
          </div>
        </div>
        <div class="detail-side">
          <div class="card"><h3>${esc(s.related)}</h3>
            ${t.services.hero.cards.slice(0,3).map(c=>`<a href="#/service-details"><p style="margin:8px 0"><b>${esc(c.title)}</b></p></a>`).join('')}
            <a href="#/contact-us" class="btn btn-accent" style="margin-top:14px">${esc(s.cta)}</a>
          </div>
        </div>
      </div>
    </div></section>`;
  },

  projects(){
    const t=T();
    return `
    ${breadcrumb([['#/projects',t.nav.projects]])}
    <section class="hero"><div class="container">
      ${secHead(t.projects.tag,t.projects.title,null)}
      ${projectCards(t.projects.items)}
    </div></section>
    <section class="section soft"><div class="container">
      ${secHead(t.projects.book.tag,t.projects.book.title,null)}
      <div class="contact-grid">
        <div>${img(IMG.bookImg,'Book')}</div>
        <div>${bookForm()}</div>
      </div>
    </div></section>
    <section class="section"><div class="container">
      ${secHead(t.pricing.tag,t.pricing.title,null)}
      ${pricingPlans(t.pricing.plans,t.pricing.perService)}
    </div></section>
    <section class="section soft"><div class="container">
      ${secHead(t.home.process.tag,t.home.process.title,null)}
      ${processSteps(t.home.process.steps)}
    </div></section>
    ${newsletter()}`;
  },

  'project-details'(){
    const t=T(), p=t.projectDetail;
    return `
    ${breadcrumb([['#/projects',t.nav.projects],['#/project-details',p.title]])}
    <section class="detail-hero"><div class="container">
      ${secHead(p.tag,p.title,p.sub)}
      <div class="detail-grid">
        <div>${img(IMG.proj[0],p.title)}</div>
        <div class="detail-side">
          <div class="card">
            <div class="proj-meta">
              <div><b>${esc(t.ui.carModel)}:</b> ${esc(p.model)}</div>
              <div><b>${esc(t.ui.serviceDuration)}:</b> ${esc(p.duration)}</div>
              <div><b>${esc(t.ui.customerRating)}:</b> <span class="proj-rating">${esc(p.rating)}</span></div>
            </div>
            <p style="margin-top:14px">${esc(p.body)}</p>
            <a href="#/projects" class="btn btn-outline" style="margin-top:16px">${esc(p.back)}</a>
          </div>
        </div>
      </div>
    </div></section>`;
  },

  pricing(){
    const t=T();
    return `
    ${breadcrumb([['#/pricing',t.pricing.tag]])}
    <section class="hero"><div class="container">
      ${secHead(t.pricing.tag,t.pricing.title,null)}
      ${pricingPlans(t.pricing.plans,t.pricing.perService)}
    </div></section>
    <section class="section dark"><div class="container">
      ${secHead(t.home.trust.tag,t.home.trust.title,t.home.trust.text)}
      ${counter(t.home.trust.counterLabel,t.home.trust.counterTarget,t.home.trust.counterSuffix,t.home.trust.counterSub)}
      <div style="margin-top:40px">${featureRow(t.home.trust.features)}</div>
    </div></section>
    <section class="section soft"><div class="container">
      ${secHead(t.home.testimonials.tag,t.home.testimonials.title,null)}
      ${testimonials(t.home.testimonials.items)}
    </div></section>
    <section class="section"><div class="container">
      ${secHead(t.about.team.tag,t.about.team.title,null)}
      ${teamGrid(t.about.team.members)}
    </div></section>
    ${newsletter()}`;
  },

  'help-center'(){
    const t=T();
    return `
    ${breadcrumb([['#/help-center',t.nav.helpCenter]])}
    <section class="hero"><div class="container">
      ${secHead(t.help.faq.tag,t.help.faq.title,null)}
    </div></section>
    <section class="section soft"><div class="container">
      ${faqList(t.help.faq.items)}
    </div></section>
    <section class="section"><div class="container">
      ${secHead(t.help.support.tag,t.help.support.title,null)}
      <div class="grid-3">${t.help.support.cards.map(c=>`
        <div class="card"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>
        <a href="#/contact-us" class="btn btn-outline" style="margin-top:14px">${esc(T().ui.learnMore)}</a></div>`).join('')}</div>
    </div></section>
    <section class="section soft"><div class="container">
      ${secHead(t.help.getInTouch.tag,t.help.getInTouch.title,null)}
      <div class="contact-grid">
        <div>${contactInfo()}</div>
        <div>${img(IMG.vision,'Support')}</div>
      </div>
    </div></section>
    ${newsletter()}`;
  },

  'contact-us'(){
    const t=T();
    return `
    ${breadcrumb([['#/contact-us',t.nav.contactUs]])}
    <section class="hero"><div class="container">
      ${secHead(t.contact.getInTouch.tag,t.contact.getInTouch.title,null)}
      <div class="contact-grid">
        <div>${contactInfo()}</div>
        <div>${img(IMG.bookImg,'Contact')}</div>
      </div>
    </div></section>
    <section class="section soft"><div class="container">
      ${secHead(t.contact.book.tag,t.contact.book.title,null)}
      <div class="contact-grid">
        <div>${img(IMG.bookImg,'Book')}</div>
        <div>${bookForm()}</div>
      </div>
    </div></section>
    <section class="section"><div class="container">
      ${secHead(null,t.contact.faqTitle,null)}
      ${faqList(t.help.faq.items)}
    </div></section>
    ${newsletter()}`;
  },

  '404'(){
    const t=T();
    return `<div class="notfound container">
      <div class="code">404</div>
      <h1 style="margin:10px 0">${esc(t.notFound.title)}</h1>
      <p>${esc(t.notFound.text)}</p>
      <a href="#/home" class="btn btn-accent" style="margin-top:18px">${esc(t.notFound.button)}</a>
    </div>`;
  }
};

/* ============================================================
   footer
   ============================================================ */
function renderFooter(){
  const t=T(), f=t.footer;
  $('#siteFooter').innerHTML=`
  <div class="container footer-grid">
    <div>
      <div class="footer-brand">OFICINA <span class="brand-accent">FUMAÇA</span></div>
      <p>${esc(f.intro)}</p>
      <div class="socials" style="margin-top:16px">${['facebook','twitter','linkedin','instagram'].map(s=>`<a href="#" aria-label="${s}">${s[0].toUpperCase()}</a>`).join('')}</div>
    </div>
    <div><h3>${esc(f.colServices)}</h3>
      <ul>${f.serviceItems.map((s,i)=>`<li><a href="#/service-details">${esc(s)}</a></li>`).join('')}</ul></div>
    <div><h3>${esc(f.colCompany)}</h3>
      <ul>${f.companyItems.map((c,i)=>`<li><a href="${['#/home','#/about','#/projects','#/projects','#/help-center'][i]||'#'}">${esc(c)}</a></li>`).join('')}</ul></div>
    <div><h3>${esc(f.colLocation)}</h3>
      <ul><li>${esc(t.help.getInTouch.address)}</li><li>${esc(t.help.getInTouch.phone)}</li><li>${esc(t.help.getInTouch.emailAddr)}</li></ul></div>
  </div>
  <div class="container footer-bottom">
    <span>${esc(f.copyright)}</span>
    <span>${esc(f.design)}</span>
    <span><a href="#">${esc(f.terms)}</a> · <a href="#">${esc(f.privacy)}</a></span>
  </div>`;
}

/* ============================================================
   language switcher
   ============================================================ */
function applyLang(l){
  lang=l; localStorage.setItem('of_lang',l);
  document.documentElement.lang=l;
  $('#langCurrent').textContent=l.toUpperCase();
  // update static chrome strings
  $$('[data-i18n]').forEach(el=>{ const k=el.dataset.i18n.split('.'); const v=k.reduce((o,c)=>o&&o[c],T()); if(v)el.textContent=v; });
  $('#phone')?.textContent && ($('#phone').textContent=T().phone);
  render();
}
function initLang(){
  $('#langCurrent').textContent=lang.toUpperCase();
  $('#langBtn').addEventListener('click',()=>{ const sw=$('#langSwitch'); sw.classList.toggle('open'); $('#langBtn').setAttribute('aria-expanded',sw.classList.contains('open')); });
  $$('#langMenu button').forEach(b=>b.addEventListener('click',()=>{ $('#langSwitch').classList.remove('open'); applyLang(b.dataset.lang); }));
  document.addEventListener('click',e=>{ if(!e.target.closest('#langSwitch')) $('#langSwitch').classList.remove('open'); });
}

/* ============================================================
   interactions: counters, faq, forms, mobile nav, active route
   ============================================================ */
function animateCounters(){
  $$('[data-counter]').forEach(el=>{
    const target=+el.dataset.counter, suffix=el.dataset.suffix||'';
    if(el.dataset.done) return;
    const io=new IntersectionObserver((es)=>{
      es.forEach(e=>{ if(!e.isIntersecting||el.dataset.done) return; el.dataset.done='1';
        let n=0; const step=Math.max(1,Math.round(target/40));
        const tick=setInterval(()=>{ n+=step; if(n>=target){n=target;clearInterval(tick);} el.textContent=n+suffix; },28);
      });
    },{threshold:.4});
    io.observe(el);
  });
}
function initFAQ(){
  $$('.faq-q').forEach(btn=>btn.addEventListener('click',()=>{
    const item=btn.parentElement; item.classList.toggle('open');
  }));
}
function initForms(){
  ['bookForm','newsForm'].forEach(id=>{
    const f=$('#'+id); if(!f) return;
    f.addEventListener('submit',e=>{ e.preventDefault();
      const msg=f.querySelector('[data-msg]'); if(msg){msg.style.display='block';msg.textContent=T().ui.msgSent;}
      f.reset();
    });
  });
}
function initMobileNav(){
  const t=$('#navToggle'), nav=$('#mainNav');
  t.addEventListener('click',()=>{ nav.classList.toggle('open'); t.setAttribute('aria-expanded',nav.classList.contains('open')); });
}
function setActiveRoute(){
  const route=location.hash.replace('#/','')||'home';
  $$('.main-nav a[data-route]').forEach(a=>a.classList.toggle('active',a.dataset.route===route));
}

/* ============================================================
   router + render
   ============================================================ */
function render(){
  const route=location.hash.replace('#/','')||'home';
  const page=PAGES[route]||PAGES['404'];
  $('#app').innerHTML=page();
  renderFooter();
  setActiveRoute();
  animateCounters(); initFAQ(); initForms();
  window.scrollTo({top:0});
}
function init(){
  initLang(); initMobileNav();
  window.addEventListener('hashchange',render);
  document.documentElement.lang=lang;
  $('#langCurrent').textContent=lang.toUpperCase();
  $$('[data-i18n]').forEach(el=>{ const k=el.dataset.i18n.split('.'); const v=k.reduce((o,c)=>o&&o[c],T()); if(v)el.textContent=v; });
  render();
}
document.addEventListener('DOMContentLoaded',init);
