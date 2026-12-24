// Guides in English. The format is described in src/guides/index.mjs.
// Figures were checked in December 2026 against the sources listed in each guide (`sources`).

export default {
  'study-abroad': {
    slug: 'study-abroad',
    label: 'Study abroad',
    teaser: 'Levels, countries, costs and timeline: where to start.',
    title: 'Study abroad: where to start and how to choose',
    description:
      'A plain guide to studying abroad: which level to choose, how to compare countries and costs, how to pay for it and what to do month by month before you leave.',
    h1: 'Study abroad: where to start',
    lead: [
      'Studying abroad comes down to four decisions: what you want to study, in which language, what it costs and who pays for it. This guide puts those decisions in order and links to the detailed guides: [how to apply to a university](guide:admission), [how to study for free](guide:free) and [how to get a scholarship](guide:how-to-scholarship).',
    ],
    sections: [
      {
        id: 'options',
        title: 'What you can study abroad',
        body: [
          'It does not have to mean four years away. These are the usual ways to study abroad, from the longest to the shortest:',
          {
            list: [
              ['A full bachelor’s degree', 'Three or four years. It is the level with the fewest scholarships: they come mostly from governments such as those of Japan, South Korea, Türkiye, Hungary and China, and from a few universities. [See bachelor’s scholarships](catalogue?level=pregrado).'],
              ['A master’s degree', 'One or two years. This is where most full scholarships are, such as Chevening, Erasmus Mundus or Fulbright. [See master’s scholarships](catalogue?level=magister).'],
              ['A PhD', 'Three to five years. In many countries it comes with a salary or a scholarship, so you pay no tuition. [See PhD scholarships](catalogue?level=doctorado).'],
              ['An exchange', 'One or two semesters at a university that has an agreement with yours. You stay enrolled at home and the courses count towards your degree.'],
              ['Internships and research stays', 'A few weeks to six months in a lab or research group. Some programmes pay for travel and living costs: see the guide to [university internships](guide:internships).'],
              ['Language courses', 'They rarely have scholarships of their own, but several government scholarships include a year of language training before the degree.'],
            ],
          },
        ],
      },
      {
        id: 'country',
        title: 'How to choose a country and a university',
        body: [
          'Compare two or three countries on the same criteria before you look at universities:',
          {
            list: [
              ['Language of instruction', 'It decides which certificate you need (IELTS or TOEFL for English, DELF or DALF for French, TestDaF for German) and how long you need to prepare.'],
              ['Total cost', 'Add tuition and living costs. A country with no tuition can cost more than one where you hold a full scholarship if the city is expensive.'],
              ['Entry requirements', 'Check whether your school certificate or degree gives direct access. In some countries, such as Germany, you may need a preparatory year first.'],
              ['Visa and work', 'Each country sets how much money you must show and how many hours you may work while studying. Always check the official immigration or embassy site.'],
              ['What comes next', 'Some countries give graduates a permit to look for work. Several scholarships, on the other hand, require you to return home for a period.'],
              ['The programme, not just the ranking', 'Look at the curriculum, the teaching staff and the department’s research areas. An overall ranking says little about one specific course.'],
            ],
          },
        ],
      },
      {
        id: 'cost',
        title: 'How much it costs to study abroad',
        body: [
          'Tuition depends on the country more than on the university. Broadly there are three groups (2026/27 figures for students from outside the European Union):',
          {
            list: [
              ['No tuition or low tuition', 'Germany charges no tuition at most of its public universities, Austria charges €726.72 per semester and Czechia is free if you study in Czech. The details are in the guide to [studying abroad for free](guide:free).'],
              ['Tuition set by the state', 'At public universities in France a year costs €2,902 for a licence (bachelor) and €3,950 for a master.'],
              ['High tuition set by each university', 'The United Kingdom, the United States, Canada and Australia. Here the realistic route is a [full scholarship](catalogue?funding=completa) or the university’s own financial aid.'],
            ],
          },
          'Living costs come on top and usually weigh more than tuition. As a reference, Germany asks you to show €992 a month (€11,904 a year, 2026 figure) before it issues a student visa.',
        ],
      },
      {
        id: 'funding',
        title: 'How to pay for it',
        body: [
          {
            list: [
              ['Full scholarships', 'They cover tuition and living costs. The [catalogue](catalogue?funding=completa) lists the ones open to applicants from Chile, with the months each call is usually open.'],
              ['Public universities without tuition', 'You only pay your living costs. See [where to study for free](guide:free).'],
              ['The university’s own scholarships', 'Tuition reductions and merit awards you request when you apply. They are explained in [university scholarships](guide:scholarships).'],
              ['A salaried PhD', 'In much of Europe a PhD is an employment contract, and in the United States it usually comes with a tuition waiver and a stipend.'],
              ['Savings and part-time work', 'Useful as a top-up. Student visas limit working hours, so do not build your budget on that income.'],
            ],
          },
        ],
      },
      {
        id: 'timeline',
        title: 'Timeline: what to do and when',
        body: [
          'In the northern hemisphere the academic year starts in September or October, and applications close many months earlier. Count back from the date you want to leave:',
          {
            steps: [
              ['18 months before', 'Decide on the level, the field and two or three countries. Start working on the language.'],
              ['12 to 15 months before', 'Sit the language exam. List programmes and scholarships with their dates, and warn the people who will write your references.'],
              ['9 to 12 months before', 'Apply to universities and scholarships. Many calls close between October and January. [Applications open](open) shows which ones accept applications this month.'],
              ['4 to 8 months before', 'Results arrive. Accept an offer and ask for the final admission letter.'],
              ['2 to 4 months before', 'Apply for the visa, take out health insurance, find housing and book your flights.'],
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'How much does it cost to study abroad?',
        a: [
          'It depends on the country. Some public universities charge no tuition, as most German ones do, while others charge tens of thousands of dollars a year, as many do in the United States and the United Kingdom. In every case you must add living costs: Germany, for example, asks you to show €11,904 a year for the visa.',
        ],
      },
      {
        q: 'Can I study abroad without speaking English?',
        a: [
          'Yes. You can study in Spanish in Spain and Latin America, for instance with Fundación Carolina scholarships. In addition, the government scholarships of Japan, South Korea and Türkiye include training in the local language before the studies begin.',
        ],
      },
      {
        q: 'Which is the best country to study abroad?',
        a: [
          'There is no single answer. The best country for you is the one that combines a good programme in your field, a language you speak or can learn in time, and a cost you can cover with a scholarship or your own resources.',
        ],
      },
      {
        q: 'How far ahead should I start?',
        a: [
          'Between 12 and 18 months before your departure date. Language exams, recommendation letters and the legalisation of documents take longer than the application form itself.',
        ],
      },
    ],
    sources: [
      ['DAAD: costs of education and living in Germany', 'https://www.daad.de/en/studying-in-germany/living-in-germany/finances/'],
      ['Campus France: cost of studying in France (in French)', 'https://www.campusfrance.org/fr/cout-etudes-superieures-france-frais-inscription'],
      ['Government of Austria: tuition fees', 'https://www.bmfwf.gv.at/en/science/studying/tuition-fees.html'],
      ['European Commission: Study in Europe', 'https://education.ec.europa.eu/study-in-europe'],
    ],
  },

  admission: {
    slug: 'how-to-apply-to-university-abroad',
    label: 'How to apply to a university',
    teaser: 'Requirements, documents, platforms and deadlines, step by step.',
    title: 'How to apply to a university abroad, step by step',
    description:
      'University admission abroad, step by step: entry requirements, language exams, documents, application platforms, deadlines and the student visa.',
    h1: 'How to apply to a university abroad, step by step',
    lead: [
      'Applying to a university abroad takes time, but it is predictable: almost every university asks for the same things in the same order. Here are the entry requirements by level, the steps, the platforms used in each country and the deadlines you cannot miss.',
    ],
    sections: [
      {
        id: 'requirements',
        title: 'Entry requirements by level',
        body: [
          {
            list: [
              ['Bachelor', 'A secondary school leaving certificate and your grades. Some countries also ask for a test (SAT or ACT in the United States, though many universities make it optional) or a preparatory year if your certificate does not give direct access, such as the Studienkolleg in Germany.'],
              ['Master', 'A university degree in a related field, with grades above a minimum that each programme sets. Business schools and some universities in the United States ask for the GMAT or GRE.'],
              ['PhD', 'A master’s degree or equivalent, a research proposal and, in many cases, a professor who has agreed to supervise you before you apply.'],
            ],
          },
          'At every level you must prove the language of instruction with a valid certificate.',
        ],
      },
      {
        id: 'steps',
        title: 'How to apply, step by step',
        body: [
          {
            steps: [
              ['Draw up a shortlist', 'Five to eight programmes: some ambitious, others where you comfortably meet the requirements.'],
              ['Read the requirements on each programme’s official page', 'Note minimum grades, language scores, documents, the application fee and the deadline. Do not rely on third-party summaries.'],
              ['Sit the language exam', 'IELTS or TOEFL for English; DELF or DALF for French; TestDaF or DSH for German. IELTS and TOEFL results are valid for two years.'],
              ['Gather and legalise your documents', 'Degree certificate and transcript with an apostille, plus an official translation if the university asks for one.'],
              ['Write the motivation letter and update your CV', 'Explain what you want to study, why this programme and what you will do afterwards. Adapt the letter to each university.'],
              ['Ask for recommendation letters', 'At least a month ahead, from teachers or managers who know your work.'],
              ['Submit the application', 'On the national platform or the university’s own, and pay the fee if there is one. Do it a few days before the deadline: systems slow down on the last day.'],
              ['Apply for scholarships in parallel', 'Many scholarships close before admission does, or require that you have already applied to the programme. See [how to get a scholarship](guide:how-to-scholarship).'],
              ['Accept the offer and apply for the visa', 'With the admission letter you confirm your place, pay the deposit if there is one and apply for a student visa.'],
            ],
          },
        ],
      },
      {
        id: 'platforms',
        title: 'Where to apply in each country',
        body: [
          'Bachelor’s applications usually go through a national platform. For a master or a PhD you almost always apply directly to the university.',
          {
            table: {
              head: ['Country', 'Where to apply', 'Usual dates'],
              rows: [
                ['United Kingdom', 'UCAS, with up to five choices on one form.', '15 October for Oxford, Cambridge and medicine; mid-January for the rest (13 January 2027 for 2027 entry).'],
                ['United States', 'Common App or each university’s own portal.', 'Opens on 1 August. Early rounds close in November and the regular round in early January.'],
                ['Germany', 'uni-assist or the university directly, depending on the case.', 'As a rule, by 15 July for the winter semester and by 15 January for the summer semester.'],
                ['France', 'Études en France, the Campus France platform, if you live in one of the 75 countries it covers (Chile among them).', 'From October: until mid-December for the first year of a licence, later for other levels.'],
                ['Netherlands', 'Studielink, plus the university’s portal.', 'Varies by programme; those with limited places close on 15 January.'],
                ['Sweden', 'University Admissions, one application for the whole country.', 'Mid-January to start in the autumn semester.'],
              ],
            },
          },
          'Dates change every year: confirm them on the official site before you plan.',
        ],
      },
      {
        id: 'documents',
        title: 'Documents almost everyone asks for',
        body: [
          {
            list: [
              'A passport valid for the whole period of study.',
              'Degree or school certificate and transcript, with an apostille and an official translation if required.',
              'A valid language certificate.',
              'A motivation letter or essays.',
              'Two or three recommendation letters.',
              'A CV of one or two pages.',
              'A portfolio, for art, design and architecture.',
              'A research proposal, for a PhD.',
            ],
          },
          'The full list, with advice on each document, is in [before you apply](prep).',
        ],
      },
      {
        id: 'visa',
        title: 'After admission: visa, funds and housing',
        body: [
          'You apply for a student visa once you hold the admission letter. Almost every country also asks you to prove you can support yourself: Germany, for example, requires €11,904 for the first year (2026 figure), which you can show with a blocked account or a recognised scholarship, among other ways.',
          'Book the consulate appointment as soon as you have the letter: in high season the wait runs to weeks. In parallel, take out the health insurance the country requires and look for housing; university residences fill up first.',
        ],
      },
      {
        id: 'mistakes',
        title: 'Common mistakes',
        body: [
          {
            list: [
              'Starting late and finding that the language exam has no slots before the deadline.',
              'Applying to a single university.',
              'Not checking whether your degree or school certificate gives direct access to the programme.',
              'Sending the same motivation letter to every programme.',
              'Leaving recommendation letters for the last week.',
              'Paying an intermediary who promises to “secure” a place: admission is decided by the university alone.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'What do I need to apply to a university abroad?',
        a: [
          'A degree or school certificate that gives access to the level you are applying for, grades above the programme’s minimum, a certificate in the language of instruction and the application documents: motivation letter, recommendation letters and CV. Some programmes add a test such as the SAT, GRE or GMAT.',
        ],
      },
      {
        q: 'When should I apply?',
        a: [
          'Between 9 and 12 months before classes start. For a September start most deadlines fall between October and January; in Germany the usual deadline for the winter semester is 15 July.',
        ],
      },
      {
        q: 'Can I apply before I finish my degree or get my language certificate?',
        a: [
          'Many universities allow it: they make a conditional offer, which is confirmed once you send the degree or the required score. Check with each programme how long you have to complete your documents.',
        ],
      },
      {
        q: 'How much does it cost to apply?',
        a: [
          'It depends on the country. Many European public universities do not charge to apply; UCAS, uni-assist and Campus France charge a fee, and universities in the United States usually charge for each application. Several offer a fee waiver on financial grounds.',
        ],
      },
    ],
    sources: [
      ['UCAS: dates and deadlines', 'https://www.ucas.com/applying/applying-to-university/dates-and-deadlines-for-uni-applications'],
      ['Common App', 'https://www.commonapp.org/'],
      ['uni-assist', 'https://www.uni-assist.de/en/'],
      ['Campus France: the “Études en France” procedure', 'https://www.campusfrance.org/en/application-etudes-en-france-procedure'],
      ['Studielink', 'https://www.studielink.nl/'],
      ['University Admissions (Sweden)', 'https://www.universityadmissions.se/intl/start'],
    ],
  },

  free: {
    slug: 'study-abroad-for-free',
    label: 'Study for free',
    teaser: 'Tuition-free countries, full scholarships and salaried PhDs.',
    title: 'Study abroad for free: countries and scholarships',
    description:
      'Where you can study abroad for free: countries whose public universities charge no tuition, what the rest charge, and full scholarships that cover living costs.',
    h1: 'Study abroad for free: tuition-free countries and full scholarships',
    lead: [
      'There are three ways to study abroad for free: a public university that charges no tuition, a full scholarship or a salaried PhD. None of them removes living costs, so it pays to understand what each one covers. The figures in this guide are for the 2026/27 academic year and for students from outside the European Union.',
    ],
    sections: [
      {
        id: 'routes',
        title: 'Three ways to study for free',
        body: [
          {
            list: [
              ['A tuition-free public university', 'You do not pay for teaching, but you do pay your living costs. This works mainly in Germany, Czechia and Brazil.'],
              ['A full scholarship', 'It pays tuition and a monthly allowance to live on. It is the only realistic route in high-tuition countries such as the United Kingdom or the United States.'],
              ['A salaried PhD', 'In many countries a PhD is a job, or comes with funding included.'],
            ],
          },
        ],
      },
      {
        id: 'countries',
        title: 'Countries where public universities charge little or nothing',
        body: [
          {
            table: {
              head: ['Country', 'Tuition at public universities', 'Keep in mind'],
              rows: [
                ['Germany', 'No tuition in most states. You pay a semester contribution of €70 to €430.', 'Baden-Württemberg charges €1,500 per semester, and some Bavarian universities, such as TUM, charge €2,000 to €6,000 per semester.'],
                ['Czechia', 'Free if the programme is taught in Czech, whatever your nationality.', 'Programmes in English charge fees. Studying in Czech usually requires level B2.'],
                ['Brazil', 'No tuition for bachelor’s, master’s and doctoral degrees, for foreigners too.', 'Teaching is in Portuguese, and entry is by exam or through agreement programmes.'],
                ['Austria', '€726.72 per semester.', 'Universities of applied sciences and private universities set their own fees.'],
                ['Italy', 'Based on family income: generally between €0 and €4,000 a year.', 'Regional scholarships (DSU) are open to international students as well.'],
                ['France', '€2,902 a year for a licence, €3,950 for a master and €398 for a doctorate.', 'Since 2026 universities can exempt fewer students from these fees. Holders of a French government scholarship do not pay them.'],
                ['Argentina', 'Undergraduate study is free for Argentinians and for foreigners with permanent residence.', 'Since 2025 each university may charge foreigners without permanent residence: confirm before you apply.'],
              ],
            },
          },
          'Two countries that used to be free no longer are for students from outside the European Union: **Norway** has charged tuition since 2023, and **Finland** charges €9,000 to €20,000 a year for programmes taught in English, plus €100 to apply. In both, doctoral study remains tuition-free.',
        ],
      },
      {
        id: 'living',
        title: 'Free does not mean without cost',
        body: [
          'Even with no tuition you must cover housing, food, transport and health insurance, and prove it to get the visa. Germany asks you to show €992 a month, that is, €11,904 for the first year (2026 figure).',
          'Student visas allow a limited number of working hours. That income is a supplement, not a way to fund everything: build your budget without counting on it.',
        ],
      },
      {
        id: 'scholarships',
        title: 'Full scholarships: tuition and living costs',
        body: [
          'A full scholarship covers tuition and pays an allowance to live on; many add flights, insurance and the visa. These are the ones in the StudyCompass catalogue, which lists programmes open to applicants from Chile. Most of them also accept other nationalities: check the list of countries on each official site.',
          { programs: 'full' },
          'To build a competitive application, follow the guide on [how to get a scholarship](guide:how-to-scholarship).',
        ],
      },
      {
        id: 'phd',
        title: 'A PhD with a salary or funding',
        body: [
          'In Germany, the Netherlands, the Nordic countries and Switzerland, many doctoral candidates hold an employment contract with the university or a research institute. In the United States, PhD programmes usually include a tuition waiver and a stipend in exchange for teaching or research assistantships.',
          'These positions are advertised as job vacancies on each university’s site. If you prefer a scholarship, the catalogue gathers [PhD scholarships](catalogue?level=doctorado) open to Chile, including Becas Chile, DAAD and the Swiss Government Excellence Scholarships.',
        ],
      },
      {
        id: 'choose',
        title: 'How to choose your route',
        body: [
          {
            steps: [
              ['Decide on the language', 'If you are willing to learn German, Czech or Portuguese, the tuition-free universities open up. If you only want to study in English, aim for full scholarships or for the English-taught master’s programmes at German public universities.'],
              ['Work out living costs', 'Compare cities, not just countries: rent differs a great deal between a capital and a small university town.'],
              ['Apply for admission and scholarships at the same time', 'Deadlines overlap and many scholarships ask for the admission letter. See [how to apply to a university](guide:admission).'],
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'In which countries can you study for free?',
        a: [
          'Public universities charge no tuition in Germany (in most states), in Czechia if you study in Czech, and in Brazil. Austria charges €726.72 per semester, and Italy and France have low fees compared with English-speaking countries.',
        ],
      },
      {
        q: 'Can I study for free in English?',
        a: [
          'Yes, in two ways. Germany offers many English-taught master’s programmes at public universities that charge no tuition. The other way is a full scholarship for a programme in English, such as Chevening, Erasmus Mundus or Gates Cambridge.',
        ],
      },
      {
        q: 'What does a “full” scholarship mean?',
        a: [
          'That it covers tuition and living costs. Flights, the visa, insurance or settling-in costs may still be left out: check the details in the rules of each call.',
        ],
      },
      {
        q: 'Can I work while I study?',
        a: [
          'In most countries yes, up to a number of hours set by the student visa. Some scholarships restrict it further. Confirm the rules on the country’s official immigration site.',
        ],
      },
    ],
    sources: [
      ['DAAD: costs of education and living in Germany', 'https://www.daad.de/en/studying-in-germany/living-in-germany/finances/'],
      ['TUM: tuition fees for students from non-EU countries', 'https://www.tum.de/en/studies/fees/tuition'],
      ['Study in Czechia: learn Czech, study tuition-free', 'https://studyin.gov.cz/en/plan-your-studies/learn-czech-study-tuition-free/'],
      ['Study in Brazil: frequently asked questions', 'https://www.gov.br/studyinbrazil/en/institutional/faq'],
      ['Government of Austria: tuition fees', 'https://www.bmfwf.gv.at/en/science/studying/tuition-fees.html'],
      ['Universitaly: scholarships and benefits in Italy', 'https://www.universitaly.it/en/borse-studio'],
      ['Campus France: cost of studying in France (in French)', 'https://www.campusfrance.org/fr/cout-etudes-superieures-france-frais-inscription'],
      ['Government of Argentina: changes in education for foreigners (in Spanish)', 'https://www.argentina.gob.ar/noticias/cambios-en-la-educacion-para-extranjeros'],
      ['Study in Norway: tuition fees', 'https://studyinnorway.no/tuition-fees-students'],
      ['Study in Finland: fees and cost of living', 'https://www.studyinfinland.fi/funding-your-studies/fees-and-cost-living'],
    ],
  },

  scholarships: {
    slug: 'university-scholarships',
    label: 'University scholarships',
    teaser: 'Who awards them, what they cover and where to look.',
    title: 'University scholarships abroad: types and where to look',
    description:
      'University scholarships for studying abroad: from governments, from universities themselves and from foundations; what they cover and where to find them.',
    h1: 'University scholarships for studying abroad',
    lead: [
      'University scholarships for studying abroad come from four sources: governments, the universities themselves, international organisations and foundations. Knowing who awards a scholarship tells you where to apply, what you will be asked for and what is expected of you in return.',
    ],
    sections: [
      {
        id: 'who',
        title: 'Who awards scholarships',
        body: [
          {
            list: [
              ['Governments of the destination country', 'They want to attract talent and build ties with other countries. These scholarships are usually full and are handled online or through the embassy: Chevening (United Kingdom), DAAD (Germany), MEXT (Japan), the Global Korea Scholarship, Türkiye Bursları, Stipendium Hungaricum or the Chinese Government Scholarship.'],
              ['Your own country', 'Many states fund their citizens’ studies abroad. In Chile, Becas Chile, run by ANID, funds PhDs at universities in any country in exchange for returning afterwards.'],
              ['The universities themselves', 'They have flagship awards, such as Gates Cambridge, Knight-Hennessy at Stanford or Lester B. Pearson at Toronto, as well as tuition reductions and merit scholarships granted when you apply for the degree.'],
              ['International organisations', 'The European Commission funds Erasmus Mundus and the Marie Skłodowska-Curie Actions; the OAS awards scholarships for study in another member state.'],
              ['Foundations', 'Fundación Carolina (Spain), The Rotary Foundation or the Alexander von Humboldt Foundation, each with a focus of its own.'],
            ],
          },
        ],
      },
      {
        id: 'types',
        title: 'Types of scholarship by what they reward',
        body: [
          {
            list: [
              ['Academic merit', 'Grades, class rank and academic achievements carry the weight.'],
              ['Financial need', 'They take your family’s income into account. They are common at universities in the United States and in Italy’s regional scholarships.'],
              ['Leadership or track record', 'They look for people who will influence their field when they return. Chevening, for example, requires two years of work experience.'],
              ['Field or country', 'They fund disciplines or regions that are a priority for the funder.'],
              ['Research', 'Grants and fellowships for doctoral, postdoctoral or visiting research, where the project is what counts.'],
            ],
          },
        ],
      },
      {
        id: 'coverage',
        title: 'What a university scholarship covers',
        body: [
          {
            list: [
              ['Full', 'Tuition and living costs. Many add flights, health insurance and the visa.'],
              ['Partial', 'Only part: living costs without tuition, as with Eiffel, or a fixed annual amount, as with the OAS scholarships.'],
              ['Tuition waiver', 'The university does not charge you, but gives you no money to live on.'],
              ['Variable', 'The amount depends on the programme or on the university that awards it.'],
            ],
          },
          'Each entry in the [catalogue](catalogue) states what the scholarship covers and what is left out.',
        ],
      },
      {
        id: 'levels',
        title: 'Scholarships by level of study',
        body: [
          'Most of what is on offer is for postgraduate study. At bachelor’s level there are fewer scholarships and more competition; these are the ones in the catalogue:',
          { programs: 'pregrado' },
          'For postgraduate study, filter the catalogue by [master](catalogue?level=magister) or [PhD](catalogue?level=doctorado).',
        ],
      },
      {
        id: 'where',
        title: 'Where to look for university scholarships',
        body: [
          {
            list: [
              ['At the university you are applying to', 'Look for the “Scholarships”, “Funding” or “Financial aid” section. Many in-house awards do not appear in any other search tool.'],
              ['On each country’s official portal', 'For example, the [DAAD scholarship database](https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/) for Germany or Campus France for France.'],
              ['At your own country’s agencies', 'In Chile, [AGCID](https://www.agcid.gob.cl/), the Chilean international cooperation agency, publishes other governments’ scholarships for Chileans, and ANID runs Becas Chile.'],
              ['At the embassy of the destination country', 'Several government scholarships, such as Korea’s GKS or the Chinese Government Scholarship, are handled there. For MEXT, you hand in the papers at AGCID and sit the exams at the embassy.'],
              ['In the StudyCompass catalogue', 'It gathers [scholarships open to applicants from Chile](catalogue), with coverage, calendar and a link to the official source.'],
            ],
          },
        ],
      },
      {
        id: 'requirements',
        title: 'Usual requirements',
        body: [
          {
            list: [
              'Nationality of, or residence in, an eligible country.',
              'A previous degree or level of study, with grades above a minimum.',
              'A certificate in the language of instruction.',
              'An age limit in several government scholarships, such as MEXT, GKS or Türkiye Bursları.',
              'Work experience, in leadership-oriented scholarships.',
              'An admission letter, or an application to the university in progress.',
              'A commitment to return to your country, in scholarships such as Chevening, Fulbright or Becas Chile.',
            ],
          },
          'How to meet them and put the application together is covered in [how to get a scholarship](guide:how-to-scholarship).',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the difference between a university scholarship and a government scholarship?',
        a: [
          'A university scholarship is awarded by the university itself and is normally requested together with admission. A government scholarship is awarded by a state, has its own call and calendar, and often lets you choose among many universities in that country.',
        ],
      },
      {
        q: 'Are there university scholarships for bachelor’s degrees?',
        a: [
          'Yes, but fewer than for postgraduate study. They come mostly from governments, such as those of Japan, South Korea, Türkiye, Hungary and China, and from some universities, such as Toronto with the Lester B. Pearson scholarship.',
        ],
      },
      {
        q: 'Can I combine two scholarships?',
        a: [
          'It depends on the rules. Most full scholarships forbid other funding for the same purpose, but a partial scholarship can usually be combined with a tuition waiver or with aid from the university.',
        ],
      },
      {
        q: 'Do I have to pay a scholarship back?',
        a: [
          'No: a scholarship is not a loan. However, several set obligations, such as finishing the degree or returning to your country for a period, and may require repayment if you do not meet them.',
        ],
      },
    ],
    sources: [
      ['DAAD: scholarship database', 'https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/'],
      ['AGCID (in Spanish)', 'https://www.agcid.gob.cl/'],
      ['ANID: Becas Chile (in Spanish)', 'https://anid.cl/capital-humano-e-insercion/becas-en-el-extranjero-becas-chile/'],
      ['Universitaly: scholarships and benefits in Italy', 'https://www.universitaly.it/en/borse-studio'],
    ],
  },

  'how-to-scholarship': {
    slug: 'how-to-get-a-scholarship',
    label: 'How to get a scholarship',
    teaser: 'What selection panels assess and how to build a strong application.',
    title: 'How to get a scholarship to study abroad',
    description:
      'How to get a scholarship, step by step: pick programmes you qualify for, plan the calendar, write the motivation letter and avoid the mistakes that cost places.',
    h1: 'How to get a scholarship to study abroad',
    lead: [
      'Getting a scholarship depends less on having the best grades than on applying to the right programmes with a complete, well-argued application. This guide explains what selection panels assess and how to prepare each part, from 18 months ahead to the interview.',
    ],
    sections: [
      {
        id: 'criteria',
        title: 'What selection panels assess',
        body: [
          {
            list: [
              ['Academic merit', 'Grades, class rank, publications or prizes. It is the floor, not what decides.'],
              ['A coherent plan', 'What you want to study, why this programme and what for. The three answers must fit each other and your record.'],
              ['Impact', 'What you will do with what you learn. Government scholarships want to know what you will contribute to your country or your field.'],
              ['Fit with the scholarship', 'Each programme has aims of its own: leadership for Chevening, research for DAAD, peace studies for Rotary. Your application must speak to that aim.'],
              ['Feasibility', 'A language certificate, admission under way and a realistic plan.'],
            ],
          },
        ],
      },
      {
        id: 'steps',
        title: 'How to get a scholarship in nine steps',
        body: [
          {
            steps: [
              ['Start 12 to 18 months ahead', 'That is how long the language exam, the letters and the legalisations take.'],
              ['Filter by eligibility before prestige', 'Rule out at once the scholarships where you do not meet the nationality, age, degree or experience requirements. In the [catalogue](catalogue) you can filter by level, country and coverage.'],
              ['Build a calendar', 'Note the opening, closing and results dates of every scholarship and every admission. The [applications open](open) page shows what accepts applications this month.'],
              ['Sit the language exam early', 'That leaves room to retake it if you miss the score.'],
              ['Gather your documents', 'Degree, transcript, passport and legalisations. The list is in [before you apply](prep).'],
              ['Write the motivation letter', 'It weighs most when scores are similar. What to include is below.'],
              ['Choose your referees well', 'Someone who knows your work closely is better than a famous name. Give them your CV, a draft of your letter and the deadline.'],
              ['Apply to the university in parallel', 'Many scholarships require an admission letter or a submitted application. See [how to apply to a university](guide:admission).'],
              ['Prepare for the interview', 'Reread your application, have concrete examples ready and a clear answer to “why you?” and “what will you do when you return?”.'],
            ],
          },
        ],
      },
      {
        id: 'letter',
        title: 'The motivation letter: what to include',
        body: [
          {
            list: [
              'A concrete opening: the problem or question that drives you, not a line about childhood dreams.',
              'Evidence: projects, results and responsibilities, with figures where you have them.',
              'Why this programme and this university: specific courses, professors or research lines.',
              'What you will do afterwards and how it connects with the aims of the scholarship.',
              'An exact answer to what the form asks, within the word limit.',
            ],
          },
          'Write one letter per scholarship. A generic letter shows on the first read.',
        ],
      },
      {
        id: 'chances',
        title: 'How to improve your chances',
        body: [
          {
            list: [
              ['Apply for several scholarships at once', 'Three to six where you meet the requirements well.'],
              ['Look beyond the famous scholarships', 'Scholarships from universities and from less well-known governments usually receive fewer applications.'],
              ['Combine sources', 'A partial scholarship plus a tuition waiver can add up to a full one.'],
              ['Ask your university for help', 'The international office knows about agreements and internal deadlines, and sometimes has to nominate you.'],
              ['Talk to former scholars', 'They will tell you what the panel valued and what the interview was like.'],
            ],
          },
        ],
      },
      {
        id: 'mistakes',
        title: 'Mistakes that rule you out',
        body: [
          {
            list: [
              'Applying without meeting a hard requirement, such as the age limit or the years of experience.',
              'Submitting an incomplete application or documents that have not been legalised.',
              'Getting the closing time wrong: deadlines are usually in the time zone of the country that awards the scholarship.',
              'Ignoring the format or the word limit.',
              'Relying on a single scholarship.',
            ],
          },
        ],
      },
      {
        id: 'scams',
        title: 'Watch out for scams',
        body: [
          'The big government scholarships do not charge to apply: Chevening, Türkiye Bursları, Stipendium Hungaricum and the Swiss Government Excellence Scholarships are free. Nobody can “guarantee” you a scholarship in exchange for a payment.',
          'Apply only on the institution’s official site, linked from each entry in the [catalogue](catalogue), and be wary of emails that ask for bank details or a deposit to “release” funds.',
        ],
      },
    ],
    faq: [
      {
        q: 'What grades do I need to get a scholarship?',
        a: [
          'There is no universal number. Each programme sets its minimum and, above that floor, the whole application decides: plan, experience, letters and language. With average grades, a coherent application to a programme that fits you can beat a high average with a generic letter.',
        ],
      },
      {
        q: 'Can I get a scholarship without advanced English?',
        a: [
          'Yes. Fundación Carolina funds study in Spanish, and the government scholarships of Japan, South Korea and Türkiye include training in the local language before the studies begin.',
        ],
      },
      {
        q: 'How many scholarships should I apply for?',
        a: [
          'Several in parallel, between three and six, as long as you meet the requirements of each and can prepare a specific letter for every application.',
        ],
      },
      {
        q: 'Is it easier to get a scholarship for a master’s or a bachelor’s degree?',
        a: [
          'There are far more scholarships for master’s and doctoral study. At bachelor’s level there is less on offer, concentrated in government scholarships and a few universities.',
        ],
      },
    ],
    sources: [
      ['Chevening in Chile', 'https://www.chevening.org/scholarship/chile/'],
      ['Fulbright Commission Chile: scholarships (in Spanish)', 'https://fulbrightchile.cl/becas/'],
      ['ANID: Becas Chile (in Spanish)', 'https://anid.cl/capital-humano-e-insercion/becas-en-el-extranjero-becas-chile/'],
      ['European Commission: Erasmus Mundus Joint Masters', 'https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters'],
    ],
  },

  internships: {
    slug: 'university-internships-abroad',
    label: 'University internships',
    teaser: 'Funded research programmes, exchanges and short stays.',
    title: 'University internships abroad: funded programmes',
    description:
      'University internships abroad: funded research programmes, exchanges and short stays, the usual requirements and how to get a place in a research group.',
    h1: 'University internships and research stays abroad',
    lead: [
      'An internship at a university abroad lets you work for a few weeks or months in a research group without enrolling in a full degree. There are programmes that pay for travel and living costs, exchanges through your own university and stays you can arrange yourself by writing to a professor.',
    ],
    sections: [
      {
        id: 'types',
        title: 'Types of university internship',
        body: [
          {
            list: [
              ['Summer research internship', 'Eight to 13 weeks in a lab, for bachelor’s or master’s students. It takes place in the northern summer, between June and September.'],
              ['Research stay', 'Two to six months as a visiting student, usually during a master’s degree or a PhD.'],
              ['Exchange', 'A semester or a year of courses at a partner university; sometimes it includes a project or a placement.'],
              ['Postdoctoral stay', 'For people who already hold a PhD, with fellowships such as Humboldt or Marie Skłodowska-Curie.'],
            ],
          },
          'It is not the same as a work placement in a company: here the host is a university or a research centre.',
        ],
      },
      {
        id: 'programs',
        title: 'Funded programmes for international students',
        body: [
          'These programmes accept applicants of any nationality, or students of partner universities, and cover a good part of the costs. The amounts are those of the 2026 and 2027 calls:',
          {
            table: {
              head: ['Programme', 'Who it is for', 'What it covers', 'When to apply'],
              rows: [
                ['Mitacs Globalink Research Internship (Canada)', 'Undergraduates at partner universities; in Chile, the ones listed on the Mitacs site.', '12 weeks, with contributions towards flights, housing and food.', 'Usually opens between August and September.'],
                ['CERN Summer Student Programme (Switzerland)', 'Bachelor’s or master’s students of physics, engineering, computing or mathematics with at least three years completed. All nationalities.', 'Eight to 13 weeks, with CHF 94 a day, health insurance and help with travel.', 'Closes in January (21 January for 2027).'],
                ['Summer@EPFL (Switzerland)', 'Bachelor’s students from the second year, or master’s students, in computer science, telecommunications or electrical engineering.', 'Two to three months, with CHF 1,800 a month and travel costs.', 'Closes on the Sunday closest to 1 December.'],
                ['OIST Research Internship (Japan)', 'Students in the last two years of a bachelor’s degree, master’s students or graduates.', 'Four to six months, with a flight, housing and JPY 2,400 per working day. Applying costs JPY 5,000.', 'Two calls: 15 April and 15 October.'],
                ['KAUST Visiting Student Research Program (Saudi Arabia)', 'Bachelor’s students from the third year, or master’s students, in science and engineering, with a GPA of at least 3.5 out of 4.', 'Two to six months, with USD 1,000 a month, housing and flights.', 'Open all year.'],
              ],
            },
          },
          'From the StudyCompass catalogue, these programmes fund exchanges and short stays:',
          { programs: 'intercambio' },
          'And these fund postdoctoral work and research stays:',
          { programs: 'investigacion' },
        ],
      },
      {
        id: 'exchange',
        title: 'Exchange through your own university',
        body: [
          'The simplest route is often at your own university. The international office manages bilateral agreements that let you spend a semester abroad, as a rule without paying tuition at the host university.',
          'Ask about **Erasmus+** too: its International Credit Mobility strand funds stays of two to twelve months in Europe for students of partner universities outside the European Union, Chilean ones included. You apply at your own university.',
          'Canada also offers [ELAP](catalogue?level=intercambio), which funds exchanges of one term, or up to six months for postgraduates, and is arranged between the two universities.',
        ],
      },
      {
        id: 'find',
        title: 'How to arrange an internship yourself',
        body: [
          {
            steps: [
              ['Identify research groups', 'Look for labs that work on what interests you and read one or two of their recent papers.'],
              ['Write to the group leader', 'A short email: who you are, what you have done, why that group, when you could come and how you plan to fund it. Attach your CV and transcript.'],
              ['Follow up once', 'If there is no reply in two weeks, send a short reminder. Write to several groups in parallel.'],
              ['Ask about funding', 'Some groups have money for visitors; others will ask you to come with a scholarship or support from your university.'],
              ['Formalise the stay', 'Ask for an invitation letter and find out what status you will have, what insurance you need and which visa applies.'],
            ],
          },
        ],
      },
      {
        id: 'requirements',
        title: 'Usual requirements',
        body: [
          {
            list: [
              'Being an enrolled student, or a recent graduate.',
              'Good grades in the courses of your field.',
              'English at level B2 or above; not always with a certificate.',
              'One or two recommendation letters from teachers.',
              'Your university’s approval, if the stay falls during the semester.',
              'The right visa: a research stay cannot always be done on a tourist visa.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Are university internships paid?',
        a: [
          'Those in funded programmes are: they cover living costs and, as a rule, flights and housing. The ones you arrange yourself are often unpaid, so ask about funding before you commit.',
        ],
      },
      {
        q: 'Can I do an internship abroad if I study in Chile?',
        a: [
          'Yes. Programmes such as the CERN Summer Student Programme, OIST or KAUST accept students from any country, and Mitacs Globalink and ELAP work with Chilean universities.',
        ],
      },
      {
        q: 'What is the difference between an internship, an exchange and a research stay?',
        a: [
          'On an exchange you take courses that count towards your degree. On an internship or research stay you work on a project inside a group; “internship” is mostly used for bachelor’s and master’s students, and “research stay” for doctoral and postdoctoral researchers.',
        ],
      },
      {
        q: 'Does an internship help when applying for a master’s degree or a PhD later?',
        a: [
          'A great deal. It gives you research experience you can show and a recommendation letter from an academic in the country you want to return to, two things that count in admission and in scholarships.',
        ],
      },
    ],
    sources: [
      ['CERN: Summer Student Programme', 'https://home.cern/summer-student-programme/'],
      ['Summer@EPFL', 'https://summer.epfl.ch/'],
      ['OIST: Research Internship', 'https://www.oist.jp/admissions/research-internship/program-description'],
      ['KAUST: internships (VSRP)', 'https://admissions.kaust.edu.sa/study/internships'],
      ['Mitacs Globalink Research Internship', 'https://www.mitacs.ca/our-programs/globalink-research-internship-students/'],
      ['European Commission: Erasmus+', 'https://erasmus-plus.ec.europa.eu/'],
    ],
  },
};
