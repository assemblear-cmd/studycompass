// Portfolio: texts in English. The format is described in src/portfolio/index.mjs.

import exchange from './en/exchange.mjs';
import language from './en/language.mjs';
import aid from './en/aid.mjs';

export default {
  root: '/en/portfolio/',
  label: 'Portfolio',
  title: 'How to strengthen your portfolio to study abroad',
  description:
    'How to strengthen your portfolio for a bachelor’s, a master’s, a PhD, an exchange, a language programme or financial aid: what selections reward and what to do.',
  h1: 'How to strengthen your portfolio',
  lead: [
    'Your portfolio is everything a committee judges you by: grades, projects, experience, references, letters and languages. Every programme values something different. Choose a direction and then a programme: you will see what that selection assesses and what to do before the deadline.',
  ],
  ui: {
    tracksTitle: 'Where you want to go',
    otherTracks: 'Other directions',
    homeIntro: 'What selections reward and what to do before the deadline. For a bachelor’s, a master’s, a PhD or an exchange, programme by programme.',
    programsTitle: 'Choose a programme',
    programsIntro: 'Open the one you want: inside are the criteria of its selection and what you can do to meet them.',
    hidden: 'Programmes hidden: {n}. The country in your profile is {country}, and they are closed to it.',
    showAll: 'Show all',
    values: 'What the selection assesses',
    do: 'What to do',
    only: '{track}: what to add',
    basis: 'From official sources:',
    summaryTitle: 'How to strengthen your application',
    general: 'General advice:',
  },
  sections: [
    {
      id: 'start',
      title: 'Where to start',
      body: [
        {
          steps: [
            ['Choose two or three programmes', 'Preparing for a specific selection is easier than improving everything at once. Start with the ones whose [requirements](catalogue) you meet.'],
            ['Compare yourself with the criteria', 'Write down the selection criteria. Next to each one, put a fact about you and the document that proves it. The empty lines are your plan.'],
            ['Start with what takes months', 'Languages, experience and projects cannot be rushed at the end. Leave the texts and the layout for last.'],
            ['Collect the evidence as you go', 'Keep certificates, letters, links and figures while the people who can confirm them still remember.'],
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'What counts as evidence',
      body: [
        {
          table: {
            head: ['What to show', 'How to prove it', 'What does not convince'],
            rows: [
              ['Academic preparation', 'Transcript, class rank, subjects in your field, exam results.', 'A list of online courses with nothing to show for them.'],
              ['Initiative and leadership', 'What you started, who took part, what changed. A letter from a partner or an organisation.', 'A job title without saying what you did.'],
              ['Research skills', 'A paper, code or data with a link, the opinion of a supervisor.', 'The phrase “I am interested in science”.'],
              ['Service to others', 'Dates, hours, results, a contact at the organisation.', 'A one-off event done for a line on the CV.'],
              ['Languages', 'A valid certificate, studies or work in that language.', 'Calling yourself “fluent”.'],
            ],
          },
        },
      ],
    },
    {
      id: 'time',
      title: 'What fits in the time you have left',
      body: [
        {
          list: [
            ['More than a year', 'Improve your languages, start a project or a piece of research, gain the experience the programme asks for.'],
            ['Six months', 'Take one project to a result, sit the exams and agree on references with the people who will write them.'],
            ['One month', 'Do not start something new for a line on the CV. Describe better what you have already done: the problem, your part, the result. Rewrite your letters around the criteria.'],
          ],
        },
      ],
    },
    {
      id: 'honesty',
      title: 'Nothing but the truth',
      body: [
        'Strengthening a portfolio means doing more and showing it more clearly, not claiming what you did not do. Documents are checked, referees are contacted, and interviewers ask for the details.',
        'Check what the programme says about artificial intelligence: Chevening, for example, forbids using it to write the answers in the form.',
      ],
    },
  ],
  tracks: {
    bachelor: {
      slug: 'bachelors',
      label: 'Bachelor’s degree',
      teaser: 'Grades, exams, projects and references from teachers.',
      title: 'Portfolio for a bachelor’s degree abroad',
      description:
        'How to strengthen your portfolio for a bachelor’s degree abroad: the criteria of specific programmes, a two-year plan, projects, references and how to fill gaps.',
      h1: 'How to strengthen your portfolio for a bachelor’s degree',
      lead: [
        'For a bachelor’s, committees look at your school years: grades, exams, languages and what you did besides lessons. First choose a programme and read its criteria; below is the advice that helps with any of them.',
      ],
      sections: [
        {
          id: 'build',
          title: 'What a strong portfolio is made of',
          body: [
            {
              list: [
                ['The subjects of your field', 'Find out which subjects matter for the degree you want and look after those first. Grades that improve from year to year are an argument too.'],
                ['The right exam', 'National, entrance or international: check which one your programme accepts and leave time to retake it.'],
                ['One or two serious activities', 'Staying with one thing for a long time says more about you than ten clubs for a month each.'],
                ['A taste of the field', 'An app, an experiment, a school research project, an exhibition, an olympiad: show that you have already tried what you want to study.'],
                ['A teacher’s reference', 'Ask someone who has seen your work and can give an example, not just quote a grade.'],
              ],
            },
          ],
        },
        {
          id: 'plan',
          title: 'A plan by time',
          body: [
            {
              steps: [
                ['Two years before', 'Choose a field and countries, check the compulsory subjects and start preparing for the language exam.'],
                ['One year before', 'Take a mock language test, bring your project to a result you can show and talk to your teachers about references.'],
                ['Six months before', 'Sit the exams, order the translations of your documents and draft your letters.'],
                ['One month before', 'Give your letters to someone who knows you: do they recognise you? Check the list of documents on the requirements page of the programme.'],
              ],
            },
          ],
        },
        {
          id: 'gaps',
          title: 'If something is missing',
          body: [
            {
              list: [
                ['Average grades', 'Look for programmes that do not stop at the average and show your strengths: the subjects of your field, your progress, a project.'],
                ['No olympiads', 'If the programme does not require them, any finished result works: a piece of research, a website, an article, a course with a final project.'],
                ['No clubs or contests nearby', 'A part-time job, helping your family or looking after younger siblings is experience too. Say what you were responsible for and what you learnt.'],
                ['A creative degree', 'The work itself is what counts. Choose your best pieces, show the process and follow the university’s rules on number and format.'],
              ],
            },
            'The admission process itself is explained in the guide [How to apply to a university abroad](guide:admission).',
          ],
        },
      ],
      faq: [
        { q: 'Do I need olympiads?', a: ['Not unless the programme says so. They are one way to show interest in a subject, and a project or a piece of research can do the same.'] },
        { q: 'What do I write if I have no experience yet?', a: ['Describe what you did at school and at home: the task, your part and the outcome. The committee knows you are 17 and expects curiosity and responsibility, not a career.'] },
        { q: 'Can I apply a year after finishing school?', a: ['It depends on the programme: many have a limit on age or on the year you finished school. Check it in the requirements and explain in your letter what you did that year.'] },
      ],
    },
    master: {
      slug: 'masters',
      label: 'Master’s degree',
      teaser: 'A coherent story, experience, a thesis and letters that answer the criteria.',
      title: 'Portfolio for a master’s degree abroad',
      description:
        'How to strengthen your portfolio for a master’s abroad: what Chevening, Erasmus Mundus and other programmes assess, how to show experience and how to fill gaps.',
      h1: 'How to strengthen your portfolio for a master’s degree',
      lead: [
        'For a master’s, committees look at where you are heading: what you studied, what you have already done and why you need this programme. Criteria differ a lot: some put grades first, others experience and leadership. Open your programme, then come back to the general advice.',
      ],
      sections: [
        {
          id: 'build',
          title: 'What a strong portfolio is made of',
          body: [
            {
              list: [
                ['A coherent story', 'Your degree, your experience and the programme should explain each other. Test yourself: can your application be told in one sentence?'],
                ['Courses in the field', 'Highlight in your CV the courses the programme builds on. If you know your class rank, include it and ask for a certificate.'],
                ['A thesis or a large project', 'Prepare half a page about it: the question, the method, the conclusion, your part. You will use it in the letter and the interview.'],
                ['Experience with results', 'Instead of duties, write about results: how things were, what you did, what changed.'],
                ['Different references', 'If the rules allow it, let one person speak about your studies and another about your work. Two identical letters add little.'],
              ],
            },
          ],
        },
        {
          id: 'plan',
          title: 'A plan by time',
          body: [
            {
              steps: [
                ['A year before or earlier', 'Gain the experience the programme requires and choose the subject your story is built around.'],
                ['Six months before', 'Sit the language exam, agree on references and write one or two pages on why you want this programme.'],
                ['Three months before', 'Choose your own examples for each programme: one example for each criterion.'],
                ['One month before', 'Check word limits and formats, and ask a colleague to put awkward questions to you about the application.'],
              ],
            },
          ],
        },
        {
          id: 'gaps',
          title: 'If something is missing',
          body: [
            {
              list: [
                ['You are changing fields', 'Show the bridge: a course with a final project, work between the two fields, an internship. And say what you bring from your previous degree.'],
                ['A modest average', 'Check the minimum of the programme. If you meet it, highlight the courses in the field, your progress and your thesis; explain a bad patch in one sentence, without excuses.'],
                ['Little experience', 'Paid jobs are not the only thing that counts: there are internships, volunteering and your own projects. But check what your programme accepts.'],
                ['Design, architecture, IT', 'Attach a portfolio of work: fewer projects, each with the problem, your part and the result. For code, an open repository with a clear description.'],
              ],
            },
          ],
        },
      ],
      faq: [
        { q: 'What matters more, grades or experience?', a: ['It depends on the programme. Chevening requires work experience, while many university scholarships start with grades. So read the criteria first and then decide where to spend your time.'] },
        { q: 'Do online courses help?', a: ['Yes, if they fill a specific gap and end in work you can show. A long list of certificates with no result adds almost nothing.'] },
        { q: 'Can I use one letter for every programme?', a: ['The facts, yes; the letter, no. Programmes have different aims and criteria, and your answer should be about them. Build a set of your own examples and choose the right ones each time.'] },
      ],
    },
    phd: {
      slug: 'phd',
      label: 'PhD and research',
      teaser: 'A research proposal, a supervisor and traces of your work.',
      title: 'Portfolio for a PhD: how to strengthen it',
      description:
        'How to strengthen your portfolio for a PhD or a postdoc: the criteria of specific programmes, the research proposal, writing to a supervisor and having no papers.',
      h1: 'How to strengthen your portfolio for a PhD',
      lead: [
        'PhD and postdoc selections look for a future researcher: what matters is the question you ask and the evidence that you can answer it. Open your programme to see its criteria; below is what helps with any of them.',
      ],
      sections: [
        {
          id: 'build',
          title: 'What a strong portfolio is made of',
          body: [
            {
              list: [
                ['A research proposal', 'A clear question, what is known, what is missing, the method, a plan by year and the risks. Check that a researcher from a neighbouring field understands it.'],
                ['Traces of your work', 'A thesis, a preprint, a talk, a data set, code. Next to each, write what you did yourself.'],
                ['Command of the method', 'Show that you have already worked with the method your project depends on, or plan when and where you will learn it.'],
                ['The right group', 'Explain why this supervisor and this laboratory: data, equipment, recent papers.'],
                ['References from researchers', 'Someone who worked on a problem with you and can describe how you think is better than a famous name with no details.'],
              ],
            },
          ],
        },
        {
          id: 'supervisor',
          title: 'How to write to a future supervisor',
          body: [
            {
              steps: [
                ['Read two or three recent papers', 'And find the place where your question takes them further.'],
                ['Keep it short', 'Who you are, what your question is, how it connects to their work and what you are asking for: a conversation, their agreement, an acceptance letter.'],
                ['Attach your CV and a one-page proposal', 'If the proposal is longer, send it when they ask for it.'],
                ['Send one reminder', 'Wait about two weeks. If there is no answer, write to the next person: silence usually says more about their workload than about you.'],
              ],
            },
            'Do not send the same message to dozens of people: it shows in the first lines.',
          ],
        },
        {
          id: 'gaps',
          title: 'If something is missing',
          body: [
            {
              list: [
                ['No publications', 'Not every PhD requires them. Post your thesis or a preprint, speak at a student conference, help in someone else’s project.'],
                ['A thesis on another topic', 'Show what they have in common: the method, the data, the way of asking. And say what you have already read and done on the new topic.'],
                ['A career break', 'Give the reason and the dates. Some programmes take breaks into account when they count years of experience: check the rules.'],
                ['A missing method', 'A summer school, an internship or a joint project six months before you apply is more convincing than a promise to learn.'],
              ],
            },
          ],
        },
      ],
      faq: [
        { q: 'Do I need publications for a PhD?', a: ['Often not: the thesis, the proposal and the references matter more. For a postdoc, the list of papers is already one of the main arguments. The exact answer is in the criteria of the programme.'] },
        { q: 'Can I change my topic after admission?', a: ['The proposal is usually refined with the supervisor, but a scholarship may ask for approval of major changes. Check its rules before you apply.'] },
        { q: 'What if no supervisor has agreed yet?', a: ['Check whether you need their agreement when you apply. If you do, write to several researchers a few months in advance. If you do not, name the groups that suit you and explain why.'] },
      ],
    },
    exchange,
    language,
    aid,
  },
};
