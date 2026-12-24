// Portfolio for an exchange. Format: src/portfolio/index.mjs.

export default {
  slug: 'exchange',
  label: 'Exchange programme',
  teaser: 'The criteria of your university, a list of courses and a nomination on time.',
  title: 'Portfolio for an exchange programme',
  description:
    'How to strengthen your portfolio for an exchange: the criteria of Erasmus+ and universities, what to write in the letter, how to plan your courses and when to start.',
  h1: 'How to strengthen your portfolio for an exchange',
  lead: [
    'For an exchange, it is almost always your own university that puts you forward, and the host confirms. So the first step is to find out how your university scores. Below are the programmes in our catalogue, real examples of criteria and what helps under any of them.',
  ],
  sections: [
    {
      id: 'who',
      title: 'Who selects and how',
      body: [
        {
          list: [
            ['Erasmus+', 'There is no central application: your university takes the applications and selects. If you study outside the EU, your university needs an agreement with one in Europe.'],
            ['Exchange under an agreement', 'Your university nominates you and the host has the last word. Without a nomination, applications are usually not considered.'],
            ['The criteria are public', 'Under the Erasmus+ rules for students from outside the EU, the call and the selection criteria have to be published. If you cannot find them, ask the international office.'],
            ['Applying is free', 'Charging Erasmus+ applicants for organising the stay is not allowed.'],
          ],
        },
      ],
    },
    {
      id: 'criteria',
      title: 'What earns points: examples',
      body: [
        'Every university has its own scale. These examples show how much they differ.',
        {
          table: {
            head: ['University and call', 'What earns points', 'What to notice'],
            rows: [
              ['[University of Barcelona, Spain](https://www.ub.edu/mobilitat-internacional/sites/default/files/content/file/2026/03/20/6/call-for-applications-ka171-2026-2027.pdf), Erasmus+ for students from outside the EU, 2026/27', 'Academic record, up to 5; fit of the chosen courses with your degree, up to 3; interest of your university, up to 2; fewer opportunities, up to 1.', 'Your course plan is scored at the selection stage.'],
              ['[University of Florence, Italy](https://www.unifi.it/sites/default/files/2026-02/call_for_non_eu_international_mobility_26_27_0.pdf), stays outside the EU, 2026/27', 'Regular progress, up to 35; grades, up to 35; language, up to 15; motivation, up to 15.', 'Fewer than 8 points for motivation means rejection.'],
              ['[University of Chile](https://saludpublica.uchile.cl/dam/jcr:58d1f5ba-da73-4b96-a722-1d9266f69283/Oto%C3%B1o%202027.pdf), exchange under agreements, autumn 2027', 'Grade average, up to 7; activities, up to 4; letter, up to 4.', 'Activities need certificates, and the letter is rewarded for a clear, well-founded plan.'],
              ['[National Taiwan University](https://studyabroad.ntu.edu.tw/wp-content/uploads/2026/01/115-2-Selection-Guidelines_EN.pdf), 2026/27', 'Undergraduates: academic performance, 40%; CV, 30%; exchange plan, 30%.', 'The plan has to explain the impact on you and on the university.'],
              ['[NUS Business School, Singapore](https://bba.nus.edu.sg/wp-content/uploads/sites/51/2025/10/SEP_Allocation-Grading-Criteria.pdf), from October 2025', 'Grade average, 60%; co-curricular activities, 40%.', 'Only what you did since enrolling, with proof, counts.'],
            ],
          },
        },
        'Grades count in every one of these examples. The weight of the letter, the language and the activities varies a lot, so find your scale first and then decide what to improve.',
      ],
    },
    {
      id: 'build',
      title: 'What strengthens an application',
      body: [
        {
          steps: [
            ['Draft your course list before applying', 'Look in the host’s catalogue for courses that can replace yours and discuss them with your department. Compare what they teach, not their names: Erasmus+ does not require a one-to-one match.'],
            ['Take the language test early', 'Find out which certificate is accepted and whether a higher level earns more points. A certificate of attendance usually does not prove a level.'],
            ['Collect proof of what you have done', 'Organisation, dates, role, signature. Where activities earn points, an activity without a document does not count.'],
            ['Write about one specific university', 'Which courses and why, why you cannot get the same at home and what you will do for your university when you return.'],
            ['Choose your alternatives', 'See where there are more places and fewer applicants. A less popular university with the right courses is often better than the queue for the most famous one.'],
          ],
        },
      ],
    },
    {
      id: 'time',
      title: 'When to start',
      body: [
        {
          list: [
            ['A year before', 'Find out the dates of your university’s call. The University of Chile, for example, advises planning an exchange a year ahead.'],
            ['6 to 12 months before', 'This is when most universities select their own students.'],
            ['3 to 6 months before', 'Hosts close nominations. At the universities we checked, that is early October for the spring and March to May for the autumn.'],
          ],
        },
        'If this year’s call has already closed, use the time for the language and for the courses you will need for the exchange.',
      ],
    },
    {
      id: 'money',
      title: 'Money: what to ask from the start',
      body: [
        {
          list: [
            ['Tuition', 'On an exchange under an agreement you usually pay none to the host. Without a nomination you go on your own and may be charged.'],
            ['Erasmus+ grant', 'Under the 2027 guide, students from most countries outside the EU receive €800–900 a month there, depending on the country.'],
            ['Top-up', 'Students with fewer opportunities get €250 a month more on long stays. Each country decides who qualifies: disability, illness, children, low income. Ask before you leave.'],
          ],
        },
      ],
    },
  ],
  faq: [
    { q: 'Can I go on an exchange if my university has no agreements?', a: ['Usually not under an exchange programme. You can still go as a paying visiting student, attend a summer school or apply for a separate internship call such as [Mitacs Globalink](summary:mitacs-globalink).'] },
    { q: 'Can I appeal a rejection?', a: ['In Erasmus+ for students from outside the EU, the university should have an appeal procedure. Ask for your score on each criterion first, then decide.'] },
    { q: 'What if my grades are not high?', a: ['Check the minimum and find the scale. If there are points for language, the course plan or activities, work on those. And consider universities with less competition.'] },
  ],
  sources: [
    ['Erasmus+: studying abroad', 'https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/studying-abroad'],
    ['Erasmus+: Programme Guide 2027 (PDF)', 'https://erasmus-plus.ec.europa.eu/sites/default/files/2026-11/programme-guide-erasmus-27_en.pdf'],
    ['Erasmus+: handbook on mobility with countries outside the EU (PDF)', 'https://ec.europa.eu/assets/eac/erasmus-plus/international-credit-mobility-Handbook%20-Call-2026.pdf'],
    ['Erasmus+: how to prepare a learning agreement', 'https://erasmus-plus.ec.europa.eu/resources-and-tools/mobility-and-learning-agreements/learning-agreements/studies-agreement-guidelines-ka131'],
    ['University of Chile: student mobility programme (Spanish)', 'https://uchile.cl/presentacion/relaciones-internacionales/programa-de-movilidad-estudiantil---pme/estudios-parciales-en-el-extranjero/intercambio-internacional-presencial'],
    ['Maynooth University, Ireland: nomination deadlines 2027/28 (PDF)', 'https://www.maynoothuniversity.ie/sites/default/files/assets/document/INCOMING%20EXCHANGE%2027-28%20FACTSHEET.pdf'],
  ],
};
