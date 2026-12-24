// Portfolio for financial aid. Format: src/portfolio/index.mjs.

export default {
  slug: 'financial-aid',
  label: 'Financial aid',
  teaser: 'Income documents, a letter about your circumstances and an application with no contradictions.',
  title: 'How to strengthen a financial aid application',
  description:
    'How to strengthen a university financial aid application: which income documents you need, how to explain your circumstances, what need-blind means and fee waivers.',
  h1: 'How to strengthen your financial aid application',
  lead: [
    'Financial aid is given for two reasons: for achievement, or because the family cannot cover the cost of studying. In the first case your academic portfolio decides; in the second, your documents. This page is about the second: how to show your situation honestly, fully and clearly.',
  ],
  sections: [
    {
      id: 'types',
      title: 'First, find out what kind of aid it is',
      body: [
        {
          list: [
            ['For achievement (merit)', 'Income does not matter. Work on grades, projects and letters: there is advice for a [bachelor’s](portfolio:bachelor), a [master’s](portfolio:master) and a [PhD](portfolio:phd).'],
            ['For need (need-based)', 'The university works out how much your family can pay from its income, assets, size and unusual expenses.'],
            ['Regional or state', 'Italy, for example, has scholarships based on family income. In Lazio, the limit for 2026/27 is €28,339.88 on the ISEE indicator. Each region has its own rules.'],
            ['Emergency', 'A small one-off payment for people who are already studying and face something unexpected.'],
          ],
        },
        'Programmes with full funding, which usually do not ask about income, are [in the catalogue](catalogue?funding=completa).',
      ],
    },
    {
      id: 'documents',
      title: 'Which documents to prepare',
      body: [
        {
          table: {
            head: ['What to show', 'How to prove it', 'A common mistake'],
            rows: [
              ['Family income', 'Tax returns or wage statements for the year the university asks for. MIT uses data from two years before entry.', 'Sending a document for another year.'],
              ['Income without a tax return', 'A statement that you do not file one and proof of earnings. The employer states the gross amount for the year and signs.', 'Writing “informal income” and attaching nothing.'],
              ['Assets and savings', 'Bank statements, property, investments.', 'Leaving out an account that shows up in another statement.'],
              ['Household', 'Who lives together, who is studying, whom you support.', 'Giving one number of people in the form and another in a certificate.'],
              ['Unusual expenses', 'Medical bills, care of relatives, debts after losing a job.', 'Describing them without amounts and dates.'],
            ],
          },
        },
        'Documents from your own country are accepted, usually with an English translation; in Italy they often need legalisation too. Check which currency to use: CSS Profile asks for your local one, other forms for dollars.',
      ],
    },
    {
      id: 'consistency',
      title: 'An application that raises no questions',
      body: [
        {
          steps: [
            ['Put everything in one table', 'Year, gross income of each adult, assets, household. Fill in every form from that table only.'],
            ['Compare the documents with each other', 'The same year, the same amounts, the same household. If they disagree, the university will ask for an explanation and may recalculate the aid.'],
            ['Explain a real difference', 'A short dated note: what changed and which document proves it.'],
            ['If you find a mistake, correct it yourself', 'And do it at once, before anyone asks. Wrong information can cost you the aid; a deliberate lie, your place as well.'],
            ['Do not send extras', 'NYU explicitly asks applicants not to send documents it did not request. One clear list with file names is better.'],
          ],
        },
      ],
    },
    {
      id: 'letter',
      title: 'The letter about your circumstances',
      body: [
        'If the documents do not show the whole picture, write one page. A good letter answers four questions.',
        {
          steps: [
            ['What happened and when', 'A lost job, an illness, a divorce, the death of the main earner, a sharp fall of the currency. No general words about a hard life.'],
            ['What it changed in money', 'Income before and after, a new monthly expense. Two or three figures that appear in the attached documents.'],
            ['How much the family can pay', 'Give an honest amount. It helps the decision more than asking for “as much as possible”.'],
            ['What you are asking for', 'Recalculating the family contribution, more time to pay, taking the new income into account. One clear request.'],
          ],
        },
        'Write about what has already happened: MIT, for example, does not consider future events. MIT may take a currency collapse into account, while Princeton and Drexel do not, so read your university’s rules first.',
      ],
    },
    {
      id: 'strategy',
      title: 'When asking for aid affects admission',
      body: [
        {
          list: [
            ['Need-blind', 'Asking for aid does not hurt your chances. For international applicants to the first year of a bachelor’s, this is how Yale, MIT, Dartmouth, Amherst and Bowdoin work, for example.'],
            ['Need-aware', 'The request may affect the decision. But if you hide your need, the aid may not be increased later: Lehigh says so directly. Ask for what you really need.'],
            ['Meets full need', 'The university covers all of the need, as calculated by the university and not as stated by you.'],
          ],
        },
        'To choose countries where studying costs less or nothing, see the guide [Study for free](guide:free).',
      ],
    },
    {
      id: 'fees',
      title: 'How to avoid paying just to apply',
      body: [
        {
          list: [
            ['Common App', 'More than 650 universities charge international students no application fee. The rest decide for themselves: ask for a waiver and attach a letter from your school or an adviser. At Harvard, asking does not hurt your application.'],
            ['CSS Profile', 'As of 24 December 2026 the service is closed after a security incident. It is expected to reopen by 15 January 2027, with all student fees waived until the end of this cycle. Check each university’s new deadlines and how to submit.'],
            ['If there is still a fee', 'Write to the admissions office. Some universities, such as Stanford, accept a free form for international students instead of CSS Profile.'],
          ],
        },
      ],
    },
    {
      id: 'enrolled',
      title: 'If you are already studying',
      body: [
        'Many universities have hardship funds, but you cannot plan your budget around them: payments are small, and higher living costs or tuition usually do not qualify. You need an unforeseen event after enrolment, bank statements and proof that you had enough money when you started.',
        'Start with the international student office: it knows which funds are open now and what else you can ask for, such as paying in instalments.',
      ],
    },
  ],
  faq: [
    { q: 'Should I ask for aid if I am afraid of being rejected?', a: ['Yes, if you could not study without it. Being admitted and not finding the money is worse than a rejection. Start with universities where asking does not affect the decision.'] },
    { q: 'Can I ask for more after the decision?', a: ['You can if your circumstances changed or the university misunderstood them. Attach documents. A better offer from another university does not help everywhere: MIT, for example, does not match them.'] },
    { q: 'What if my parents work informally?', a: ['Say so. Usually a statement that no tax return is filed, a letter about earnings and bank statements are enough. Ask the university for the exact list: in Italy, for example, self-declarations may be refused.'] },
  ],
  sources: [
    ['MIT: documents for international students', 'https://sfs.mit.edu/undergraduate-students/apply-for-aid/international/'],
    ['MIT: financial aid reviews', 'https://sfs.mit.edu/undergraduate-students/our-approach-to-aid/financial-aid-reviews/'],
    ['Harvard: how aid works', 'https://college.harvard.edu/financial-aid/how-aid-works'],
    ['CSS Profile: if your parents do not file US tax returns', 'https://cssprofile.collegeboard.org/help-center/what-do-i-submit-idoc-if-my-parents-do-not-file-us-tax-returns'],
    ['College Board: when CSS Profile reopens', 'https://newsroom.collegeboard.org/securityupdate'],
    ['Common App: application fee waiver', 'https://appsupport.commonapp.org/applicantsupport/s/article/What-do-I-need-to-know-about-the-Common-App-fee-waiver'],
    ['NYU: verification of documents', 'https://www.nyu.edu/admissions/financial-aid-and-scholarships/managing-your-aid/css-profile-verification.html'],
    ['Princeton: reconsideration request, 2026/27 (PDF)', 'https://finaid.princeton.edu/sites/default/files/file/2627-PU-reconsideration-request-form.pdf'],
    ['Lehigh: admission and aid for international students', 'https://www2.lehigh.edu/admissions/international-students'],
    ['DiSCo Lazio, Italy: 2026/27 call (PDF)', 'https://laziodisco.it/wp-content/uploads/2026/07/BANDO-DIRITTO-ALLO-STUDIO-ENG-26-27.pdf'],
    ['UKCISA: unexpected financial hardship', 'https://www.ukcisa.org.uk/student-advice/finances/unexpected-financial-hardship/'],
  ],
};
