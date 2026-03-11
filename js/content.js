/* ============================================================
   WHAT NEXT: TBD — THE GAME
   Game Content — All 5 Days, Scenes, Choices, Endings
   ============================================================ */

'use strict';

const GAME_CONTENT = {

  meta: {
    title: 'WHAT NEXT: TBD',
    subtitle: 'THE GAME',
    tagline: 'A week in the life of a podcast producer.'
  },

  /* ── DAYS ───────────────────────────────────────────────── */
  days: [

    /* ══ DAY 1 — MONDAY ══════════════════════════════════════ */
    {
      id: 1,
      title: 'MONDAY',
      subtitle: 'The Story Arrives',
      dayIntroText: "Monday. The week opens like a blank Google Doc.\n\nYou're a producer at **What Next: TBD**, the Slate podcast about technology and society. You produce the Friday show — the long-form, reported episode. The host is Lizzie O'Leary. Your co-producer Patrick Fort handles the Sunday show.\n\nEvery Monday at 12:30, Paige Osburn runs the pitch meeting.",
      dayEndText: "You close your laptop at 7 PM.\n\nThe story is real. The source is nervous. Tuesday is going to be interesting.",
      scenes: [

        {
          id: 'd1_s1',
          location: 'Slack call, 12:30 PM',
          speaker: null,
          text: "The Monday 12:30 all-hands. Paige shares her screen and opens the weekly board.\n\nTwo shows need to go out this week. Patrick takes the Sunday slot — he's locked in a pre-interview with **Senator Cantwell's office** about data center regulation. He gives you a thumbs-up over Slack.\n\nYou get Friday.\n\n'We've got a tip about **Axiom AI**,' Paige says. 'Their hiring algorithm. A source is claiming there's documented bias. We have one week. How do you want to approach it?'",
          choices: [
            {
              id: 'd1_s1_a',
              label: "Go investigative — chase the documents",
              preview: "High ambition. High risk. This is the story.",
              statDeltas: { episodeQuality: 5, audienceTrust: 5, stress: 10 },
              setFlags: { boldApproach: true, investigatingAxiom: true },
              result: "Paige nods once. 'Okay. One week. Find the documents.'\n\nPatrick gives you a thumbs-up in the Slack chat. You open a new Google Doc titled **Axiom AI — Friday** and start a research outline. The source tip is thin — a name, a Signal number, a claim of 'internal documentation.' You're going to need more."
            },
            {
              id: 'd1_s1_b',
              label: "Go explainer — educate listeners on how hiring algorithms work",
              preview: "Safer. Broader audience. Less confrontational.",
              statDeltas: { episodeQuality: -5, audienceTrust: 5, sponsorSat: 10, stress: -5 },
              setFlags: { carefulApproach: true, investigatingAxiom: true },
              result: "Paige's expression is neutral. 'It's a topic.'\n\nShe moves on. Patrick texts you: **'Bold.'** You're not sure if it's a compliment.\n\nYou open a research doc and start with the Wikipedia article on automated hiring systems. It's fine. It's safe. Something nags at you."
            },
            {
              id: 'd1_s1_c',
              label: "Do both — explainer that builds to the investigation",
              preview: "Best of both worlds. Harder to execute in five days.",
              statDeltas: { episodeQuality: 8, stress: 8 },
              setFlags: { hybridApproach: true, investigatingAxiom: true },
              result: "Paige raises an eyebrow. 'Can you actually do both in one episode?'\n\nYou say yes before you're sure. Patrick types in the Slack chat: **'😬'**\n\nThe ambitiousness either makes it brilliant or a mess. You have until Friday to figure out which."
            }
          ]
        },

        {
          id: 'd1_s2',
          location: 'Signal app, 3:47 PM',
          speaker: null,
          text: "Your phone buzzes. Signal notification. Unknown number.\n\n**'I saw your episode on facial recognition last year. I have something about Axiom. It's documented. Real. Are you interested?'**\n\nYou are. But you need to decide how to respond.",
          choices: [
            {
              id: 'd1_s2_a',
              label: "Say yes immediately — send everything",
              preview: "Fast. Shows commitment. May overwhelm a cautious source.",
              statDeltas: { episodeQuality: 5, audienceTrust: -3, stress: 8 },
              setFlags: { fastResponse: true },
              result: "Three minutes later: a PDF. 47 pages.\n\n_Internal Axiom AI audit data. Bias testing results broken down by zip code. Internal emails where managers dismiss the bias team's concerns._\n\nYou stare at your screen. **This is real.**"
            },
            {
              id: 'd1_s2_b',
              label: "Slow down — ask who they are first",
              preview: "Source protection starts here. Takes more time.",
              statDeltas: { audienceTrust: 8, stress: 3 },
              setFlags: { carefulSourceIntro: true },
              result: "**Jordan Chu.** 18 months at Axiom as a machine learning engineer.\n\nHe pauses for a long time before typing: _'I tried to fix it from inside. It didn't work.'_\n\nYou spend 20 minutes establishing ground rules before he sends anything. The care you take now matters."
            },
            {
              id: 'd1_s2_c',
              label: "Lead with source protection — here's how we'd protect you",
              preview: "Builds immediate trust. Shows you've done this before.",
              statDeltas: { audienceTrust: 12, episodeQuality: 3, stress: 5 },
              setFlags: { protectedJordan: true },
              result: "**Jordan:** _'That's... the right thing to say.'_\n\nHe sends the document. At the bottom of the message he adds: _'I've been thinking about this for six months. I'm ready.'_\n\n47 pages. The data is damning. You text Paige: **'This is real.'**"
            }
          ]
        },

        {
          id: 'd1_s3',
          location: 'Slack DM, 5:15 PM',
          speaker: 'PATRICK FORT',
          text: "Patrick DMs you.\n\n_'Hey. I'm trying to figure out how to pitch the Senator show. She's talking about energy, jobs, national security — feels like three different shows in one interview. What would you do?'_\n\nYou could spend 20 minutes helping him. Or you have a 47-page document to get through.",
          choices: [
            {
              id: 'd1_s3_a',
              label: "Help him — pitch the energy angle",
              preview: "Energy + AI is the connective tissue to your own story.",
              statDeltas: { stress: 5 },
              setFlags: { helpedPatrickDay1: true, patrickEnergyAngle: true },
              result: "You type out a quick framework: _lead with energy costs, then jobs, use national security as context not the center._\n\n**Patrick:** _'Oh that's good. THAT'S the show.'_\n\nHe starts typing furiously. You return to the Axiom audit document."
            },
            {
              id: 'd1_s3_b',
              label: "Help him — pitch the jobs angle",
              preview: "More human. More listener-friendly.",
              statDeltas: { stress: 5 },
              setFlags: { helpedPatrickDay1: true, patrickJobsAngle: true },
              result: "**Patrick:** _'Yes. Jobs are the hook. Why didn't I see that?'_\n\nHe thanks you and disappears. You have a positive feeling that fades quickly as you open the audit document and read the first paragraph. There's a lot of work ahead."
            },
            {
              id: 'd1_s3_c',
              label: "Tell him you're buried — can't help today",
              preview: "Honest. Focused. Patrick understands.",
              statDeltas: { stress: -3 },
              setFlags: { focusedOwnStoryD1: true },
              result: "**Patrick:** _'No worries, good luck with yours.'_\n\nYou spend the next two hours annotating the Axiom audit. The geographic bias is systematic — zip codes correlating almost perfectly with race in three major cities. You text Paige: **'We need to talk tomorrow morning.'**"
            }
          ]
        },

        {
          id: 'd1_s4',
          location: 'Phone call, 6:30 PM',
          speaker: 'MARCUS WEBB — VANTA',
          text: "Your phone rings. Marcus Webb. Vanta. You've been taking their sponsorship for three months — $18,000 a quarter. He's warm, friendly.\n\n_'Hey Evan! Just touching base. Heard you're doing something on AI this week. Just wanted to make sure everything's good on your end. Vanta is deeply invested in the AI space — anything we should know about?'_\n\nHe sounds casual. He isn't.",
          choices: [
            {
              id: 'd1_s4_a',
              label: "Be direct — it's a story about hiring algorithms",
              preview: "Transparent, but gives information.",
              statDeltas: { audienceTrust: 5, sponsorSat: -5, stress: 5 },
              setFlags: { toldMarcusEarly: true },
              result: "_'Hiring algorithms... okay.'_ He's processing.\n\n_'We're not in that space directly. Good to know.'_\n\nHe hangs up quickly. You note the length of that pause. Eighteen seconds."
            },
            {
              id: 'd1_s4_b',
              label: "Deflect — 'still developing, details soon'",
              preview: "Buys time. Slightly evasive.",
              statDeltas: { sponsorSat: 5, stress: -3 },
              setFlags: { deflectedMarcus: true },
              result: "**Marcus:** _'Of course! Looking forward to it.'_\n\nHe's pleasant. You both know you haven't said anything. You go back to your desk and to the audit document, and the vague worry about the sponsor sits somewhere in the back of your mind."
            },
            {
              id: 'd1_s4_c',
              label: "Invite dialogue — 'let's talk more when the editorial develops'",
              preview: "Opens a door you may not want open.",
              statDeltas: { sponsorSat: 8, audienceTrust: -5, stress: 3 },
              setFlags: { openedDoorWithMarcus: true },
              result: "**Marcus:** _'Great, let's touch base Thursday.'_\n\nYou put it in your calendar and immediately wonder if that was a mistake. Thursday is when you'll need to commit to your reporting angle."
            }
          ]
        }
      ]
    },

    /* ══ DAY 2 — TUESDAY ═════════════════════════════════════ */
    {
      id: 2,
      title: 'TUESDAY',
      subtitle: 'Source Work',
      dayIntroText: "Tuesday. 8:15 AM.\n\nJordan Chu is the key to this story. But sources have lives, fears, and limits.\n\nSo do you.",
      dayEndText: "Tuesday ends late.\n\nYou have a source, an academic, and a PR statement from Axiom. The story has a skeleton. The week isn't half over.",
      scenes: [

        {
          id: 'd2_s1',
          location: 'Signal call, 8:30 AM',
          speaker: 'JORDAN CHU — SOURCE',
          text: "Jordan calls before you've had coffee. He's been up since 5 AM thinking.\n\n_'I need two things,'_ he says. _'One: you don't use my name. Two: I see the episode before it goes live. Not to change anything — just to make sure I'm not misrepresented.'_\n\nCondition one is easy. Condition two is the problem.",
          choices: [
            {
              id: 'd2_s1_a',
              label: "Agree to both — identity protection and script review",
              preview: "Gives Jordan control. May cost you editorial independence.",
              statDeltas: { audienceTrust: -5, episodeQuality: -5, stress: -5 },
              setFlags: { agreedToScriptReview: true, protectedJordan: true },
              result: "Jordan exhales. _'Thank you.'_\n\nOver the next two hours he walks you through everything — the internal testing framework, the bias reports, the managers who dismissed them. You fill four pages of notes.\n\nWhen you later share the relevant script section, he asks to soften one line. You do."
            },
            {
              id: 'd2_s1_b',
              label: "Agree to identity protection only — no script review",
              preview: "Standard journalistic practice. Jordan may not like it.",
              statDeltas: { audienceTrust: 8, episodeQuality: 5, stress: 8 },
              setFlags: { keptEditorialControl: true, protectedJordan: true },
              result: "Jordan is quiet for five seconds.\n\n_'That's... fair,'_ he says slowly. _'Okay. No script review. But you have to get it right.'_\n\nHe opens up. The details are specific, documented, and damning. You record everything."
            },
            {
              id: 'd2_s1_c',
              label: "Be fully transparent — tell him exactly what you can and can't promise",
              preview: "Maximum honesty. Minimum control over what he hears.",
              statDeltas: { audienceTrust: 12, episodeQuality: 3, stress: 10 },
              setFlags: { fullyTransparentWithSource: true, protectedJordan: true },
              result: "**Jordan:** _'That's not what most journalists say.'_\n\nHe thinks about it for a moment. _'Yeah. Okay. I can work with that.'_\n\nHe sends a follow-up message: _'I already scrubbed the metadata from the document.'_ He's been preparing for this for a while."
            }
          ]
        },

        {
          id: 'd2_s2',
          location: 'Email → phone call, afternoon',
          speaker: 'DR. LENA OKAFOR — RESEARCHER',
          text: "Dr. Lena Okafor has published three papers on algorithmic bias in hiring systems. You've emailed before. She responds within 20 minutes:\n\n_'Happy to talk. What angle are you taking?'_\n\nHow you answer this shapes what she shares — and what she holds back.",
          choices: [
            {
              id: 'd2_s2_a',
              label: "Critical investigation — you have internal documentation",
              preview: "Shows your hand. Gets you stronger expert support.",
              statDeltas: { episodeQuality: 12, audienceTrust: 5, stress: 8 },
              setFlags: { expertOnRecord: true, lenaKnowsFullAngle: true },
              result: "Lena is immediately engaged.\n\n_'Geographic proxies for race. We've documented this pattern in three other systems.'_\n\nShe offers to go on record. You schedule a Wednesday interview with Lizzie. This is exactly what the episode needed."
            },
            {
              id: 'd2_s2_b',
              label: "Explainer framing — help me understand how these systems work",
              preview: "Educational approach. Lena may hold back the sharper material.",
              statDeltas: { episodeQuality: 5, audienceTrust: 8, sponsorSat: 5, stress: 3 },
              setFlags: { expertOnRecord: true, educationalFrame: true },
              result: "Lena is helpful but measured. Near the end she says:\n\n_'If you find specific documentation of disparate impact, I'd be glad to speak to that specifically.'_\n\nShe knows more than she's saying."
            },
            {
              id: 'd2_s2_c',
              label: "Say nothing specific — just 'doing research at this stage'",
              preview: "Keeps the story close to your chest. Limits what Lena shares.",
              statDeltas: { audienceTrust: 5, episodeQuality: -3, stress: -3 },
              setFlags: { closeHoldOnStory: true },
              result: "Lena gives you a solid background interview. Useful, but general.\n\nWhen you hang up, you suspect she's been a source for bigger stories than yours and knows exactly when a journalist is being evasive. She didn't push back. That's almost worse."
            }
          ]
        },

        {
          id: 'd2_s3',
          location: 'Slack DM, 4 PM',
          speaker: 'PATRICK FORT',
          text: "Patrick's calendar invite pops up in Slack: _'Pre-call with Sen. Cantwell's office — 9 AM tomorrow.'_\n\nHe messages you:\n\n_'Do you have 30 mins to look at my question list? I have 12 questions and I know that's too many but I don't know which ones to cut.'_\n\nYou have a lot on your plate. But so does Patrick.",
          choices: [
            {
              id: 'd2_s3_a',
              label: "Take 30 minutes — review his full question list",
              preview: "Costs you time. You might catch something important.",
              statDeltas: { stress: 5 },
              setFlags: { reviewedPatrickQuestions: true },
              result: "You read through. Most are solid. But Question 8 — _'How many jobs has data center expansion created?'_ — is too easy to answer with favorable numbers.\n\nYou suggest he reframe it: **net jobs, accounting for automation.**\n\n**Patrick:** _'Oh that's good, why didn't I think of that.'_"
            },
            {
              id: 'd2_s3_b',
              label: "Send a quick 5-minute voice note instead",
              preview: "Faster. Less thorough. Shows you care without derailing your day.",
              statDeltas: { stress: 2 },
              setFlags: { quickPatrickAdvice: true },
              result: "Three minutes of observations. Patrick listens twice.\n\n_'Cool, this helps.'_\n\nYou go back to your research. The quick help was better than nothing."
            },
            {
              id: 'd2_s3_c',
              label: "Tell him you're too deep in research — can't help today",
              preview: "Honest. Focused. Patrick understands.",
              statDeltas: { stress: -3 },
              setFlags: { focusedOwnStoryD2: true },
              result: "**Patrick:** _'No worries, good luck.'_\n\nYou get through Dr. Okafor's papers and have a solid research foundation for Wednesday. No guilt.\n\nWell — a little."
            }
          ]
        }
      ]
    },

    /* ══ DAY 3 — WEDNESDAY ═══════════════════════════════════ */
    {
      id: 3,
      title: 'WEDNESDAY',
      subtitle: 'The Pressure Builds',
      dayIntroText: "Wednesday. 9:00 AM.\n\nThree days in. The story has a skeleton. Now you need to decide **what kind of story it is.**\n\nAnd Patrick needs you.",
      dayEndText: "Halfway through the week.\n\nThe story is built. The question now is whether you have the spine to tell it.",
      scenes: [

        {
          id: 'd3_s1',
          location: 'Google Docs, shared edit, 9 AM',
          speaker: 'PAIGE OSBURN — EDITOR',
          text: "Paige sends the Google Doc at 9 AM. She's drafted the episode structure with a headline:\n\n**'Axiom AI Is Discriminating Against Applicants of Color.'**\n\nYou read it. It's accurate. But your documentation supports _'may be'_ more cleanly than _'is.'_ The difference matters — both editorially and legally.",
          choices: [
            {
              id: 'd3_s1_a',
              label: "Approve it — the evidence supports the direct headline",
              preview: "Conviction. Stand behind it.",
              statDeltas: { episodeQuality: 8, audienceTrust: -8, sponsorSat: -12, stress: 15 },
              setFlags: { boldHeadline: true },
              result: "Paige records the intro that afternoon. Her voice is steady.\n\nWhen you listen back, you feel proud and slightly sick at the same time. The headline is accurate. It's also a claim you'll need to defend."
            },
            {
              id: 'd3_s1_b',
              label: "Soften to 'may be discriminating' — more defensible",
              preview: "Responsible hedging. The story still lands.",
              statDeltas: { episodeQuality: 5, audienceTrust: 5, sponsorSat: -5, stress: 5 },
              setFlags: { hedgedHeadline: true },
              result: "**Paige:** _'That's the right call. We have the documents but not the full causal chain.'_\n\nYou both know the story is still damning. The document does the work the headline doesn't need to."
            },
            {
              id: 'd3_s1_c',
              label: "Reframe as a question — 'Is Axiom AI Discriminating?'",
              preview: "Classic editorial hedge. Paige will hate this.",
              statDeltas: { episodeQuality: -5, audienceTrust: -3, sponsorSat: 5, stress: -5 },
              setFlags: { questionHeadline: true },
              result: "**Paige:** _'That's the Fox News framing.'_\n\nShe's right. You stare at each other over Slack for a moment.\n\n_'Okay, not that one,'_ you say. You go back to the softened version together."
            }
          ]
        },

        {
          id: 'd3_s2',
          location: 'Phone call, 11 AM',
          speaker: 'PATRICK FORT',
          text: "Patrick calls, stressed.\n\n_'The Senator's comms director just called me. She wants ground rules. Lizzie can't ask about specific companies, can't ask about personal financial disclosures, and the interview has to be about policy only — no gotcha questions.'_\n\nHe pauses. _'Patrick, what do you want to do?'_ he mimics.\n\nHe needs a second opinion.",
          choices: [
            {
              id: 'd3_s2_a',
              label: "Counsel him to push back hard — those conditions are unacceptable",
              preview: "Principled. The interview may fall apart.",
              statDeltas: { audienceTrust: 8, stress: 8 },
              setFlags: { advisedPatrickOnSenator: true, patrickPushedBack: true },
              result: "_'Tell them no specific companies and no personal finances is fine — but Lizzie has to be able to follow up on policy positions,'_ you say.\n\nPatrick negotiates. The comms director calls back 20 minutes later. The interview survives — barely.\n\n**Patrick:** _'Thanks. I needed someone to tell me I wasn't crazy.'_"
            },
            {
              id: 'd3_s2_b',
              label: "Counsel him to accept — the story still works within those limits",
              preview: "Pragmatic. Keeps the interview. Limits the episode.",
              statDeltas: { sponsorSat: 3, audienceTrust: -5, stress: -3 },
              setFlags: { advisedPatrickOnSenator: true, patrickAcceptedConditions: true },
              result: "**Patrick:** _'Okay. I can work with that.'_\n\nThe interview proceeds. It's a clean, policy-focused conversation. Safe.\n\nYou'll wonder later whether there was a better story there."
            },
            {
              id: 'd3_s2_c',
              label: "Just listen — let him work through it himself",
              preview: "Supportive without directing. He may find his own answer.",
              statDeltas: { stress: -3 },
              setFlags: { listenedToPatrick: true },
              result: "Patrick talks it through for ten minutes and lands somewhere in the middle on his own. He accepts _'no specific companies'_ but insists on policy follow-ups.\n\n_'I just needed to talk it out,'_ he says. _'Thanks for picking up.'_"
            }
          ]
        },

        {
          id: 'd3_s3',
          location: 'Phone call, 1 PM',
          speaker: 'MARCUS WEBB — VANTA',
          text: "Marcus emails at noon: _'Heard from Axiom that you're running something critical about them. Need to talk today.'_\n\nHe calls an hour later. The warmth is gone.\n\n_'I like you, Evan. I like the show. But I cannot have Vanta's brand adjacent to a hit piece on one of our partners. I need you to tell me this is a balanced story.'_\n\n**Eighteen thousand dollars a quarter.**",
          choices: [
            {
              id: 'd3_s3_a',
              label: "Stand firm — 'it's documented reporting, not a hit piece'",
              preview: "The principled answer. May cost you the deal.",
              statDeltas: { audienceTrust: 12, sponsorSat: -20, stress: 12, episodeQuality: 5 },
              setFlags: { spokeBackToSponsor: true },
              result: "_'I understand,'_ Marcus says, in a way that suggests he doesn't. He hangs up.\n\nYou open your budget spreadsheet and stare at it for a while. The math is uncomfortable. The journalism is correct."
            },
            {
              id: 'd3_s3_b',
              label: "Offer a compromise — add a segment on responsible AI development",
              preview: "Softens the episode. Keeps the sponsor. Costs you something.",
              statDeltas: { audienceTrust: -8, sponsorSat: 15, episodeQuality: -8, stress: 5 },
              setFlags: { addedPositiveSegment: true },
              result: "Marcus audibly relaxes. _'That works. That's balanced journalism.'_\n\nYou write **'positive segment'** in your notes. Paige will not love this."
            },
            {
              id: 'd3_s3_c',
              label: "Buy time — 'still in the reporting phase'",
              preview: "Delays the fight. Doesn't solve it.",
              statDeltas: { stress: -5, sponsorSat: 5, audienceTrust: -3 },
              setFlags: { delayedSponsorConvo: true },
              result: "Marcus agrees to talk tomorrow.\n\nYou've bought 24 hours and done nothing with them except dread Thursday."
            }
          ]
        }
      ]
    },

    /* ══ DAY 4 — THURSDAY ════════════════════════════════════ */
    {
      id: 4,
      title: 'THURSDAY',
      subtitle: 'The Decision',
      dayIntroText: "Thursday. One day before recording.\n\nThis is the day you commit.\n\nWhat you decide today shapes what Lizzie says on mic tomorrow.",
      dayEndText: "The episode is almost fully scripted.\n\nTomorrow Lizzie records. Whatever comes after — the sponsor call, the legal risk, the response — this story deserves to exist.",
      scenes: [

        {
          id: 'd4_s1',
          location: 'Your desk, morning',
          speaker: null,
          text: "**47 pages.** Internal Axiom AI audit data. Bias testing results broken down by zip code, with internal emails where managers explicitly dismiss the bias team's concerns.\n\nPublishing the document makes the story undeniable. But Jordan signed an NDA. Publishing the document itself — not just reporting from it — carries different legal and ethical weight.\n\nWhat do you do with it?",
          choices: [
            {
              id: 'd4_s1_a',
              label: "Publish the full document — public interest is paramount",
              preview: "Maximum impact. Real exposure for Jordan. Real exposure for you.",
              statDeltas: { episodeQuality: 15, audienceTrust: 10, sponsorSat: -15, stress: 20 },
              setFlags: { publishedLeakedDocs: true },
              result: "You upload to a public Google Drive and link it in the show notes.\n\nPaige reads it three times and nods. _'History will thank us,'_ she says. _'Our insurance company might not.'_\n\nYou don't have media insurance. You note this."
            },
            {
              id: 'd4_s1_b',
              label: "Quote from it extensively — but don't publish the file",
              preview: "Solid practice. Report the facts. Protect the source.",
              statDeltas: { episodeQuality: 10, audienceTrust: 8, stress: 10, sponsorSat: -8 },
              setFlags: { quotedFromDocs: true },
              result: "You spend four hours pulling the most damning quotes. This is better, actually — you control the narrative.\n\nJordan exhales when you tell him. _'Thank you,'_ he says."
            },
            {
              id: 'd4_s1_c',
              label: "Report only what you can independently verify",
              preview: "Maximum source protection. Weaker episode.",
              statDeltas: { episodeQuality: -8, audienceTrust: 12, stress: -5, sponsorSat: 5 },
              setFlags: { independentVerificationOnly: true },
              result: "The story is more defensible. Lena's on-record statements carry more weight without the document.\n\nJordan calls to say thanks — his voice cracks slightly. _'I wasn't sure you'd do that.'_"
            }
          ]
        },

        {
          id: 'd4_s2',
          conditions: { flagsAny: ['protectedJordan', 'fullyTransparentWithSource'] },
          location: 'Signal call, 2 PM',
          speaker: 'JORDAN CHU',
          text: "Jordan calls unexpectedly.\n\n_'I've been thinking,'_ he says. _'I want to go on record. Partially. Use my job title and how long I was at Axiom — not my name. But I want people to know this came from inside.'_\n\nHe has 20 minutes before a work call. **The offer will expire.**",
          choices: [
            {
              id: 'd4_s2_a',
              label: "'Former senior engineer' is enough — record now",
              preview: "Seize the moment. This is what the episode needed.",
              statDeltas: { episodeQuality: 12, audienceTrust: 10, stress: 8 },
              setFlags: { sourcePartiallyOnRecord: true },
              result: "You record Jordan's voice — with pitch shift at his request.\n\nHis words are measured and devastating:\n\n**_'We knew. Management knew. We wrote it in the reports. Nothing changed.'_**"
            },
            {
              id: 'd4_s2_b',
              label: "Yes — but send a source agreement first",
              preview: "Cautious. Professional. May miss the window.",
              statDeltas: { audienceTrust: 12, episodeQuality: 5, stress: 8 },
              setFlags: { formalSourceAgreement: true },
              result: "Jordan agrees to wait. You write a one-page plain-English source agreement — not legally binding, but a statement of commitments.\n\nHe signs it. The recording happens 45 minutes later. His voice is still clear."
            },
            {
              id: 'd4_s2_c',
              label: "Ask if he's really sure — put his wellbeing first",
              preview: "You put the human above the story. Jordan notices.",
              statDeltas: { audienceTrust: 15, episodeQuality: -3, stress: -5 },
              setFlags: { protectedJordanFurther: true },
              result: "Jordan pauses. _'That's not what journalists usually ask.'_\n\nHe thinks. _'Yeah. I'm sure.'_\n\nYou record it. At the end he says quietly: _'Thank you for asking.'_"
            }
          ]
        },

        {
          id: 'd4_s3',
          location: 'Slack DM, 6 PM',
          speaker: 'PATRICK FORT',
          text: "Patrick sends you his Sunday script at 6 PM with a note: _'Quick read? Just want a gut check.'_\n\nIt's good. Tight. But near the end, there's a section on data center energy costs where he cites the **Senator's numbers uncritically** — numbers that happen to understate total consumption by about 30%, according to a paper you read Tuesday.\n\nYou have two choices before dinner.",
          choices: [
            {
              id: 'd4_s3_a',
              label: "Flag it — those energy numbers are wrong",
              preview: "The right call. Patrick may push back.",
              statDeltas: { audienceTrust: 5 },
              setFlags: { flaggedPatrickScript: true },
              result: "**Patrick:** _'Oh god. You're right. The Senator's office sent those numbers.'_\n\nHe goes back to the source paper and finds the discrepancy.\n\n_'Thanks. Really.'_ The script is stronger for it."
            },
            {
              id: 'd4_s3_b',
              label: "Let it go — it's his show and he's almost done",
              preview: "Not your call to make. Except it kind of is.",
              statDeltas: { stress: -3 },
              setFlags: { letPatrickScriptGo: true },
              result: "You say nothing. Patrick submits the script to Paige.\n\nYou'll hear the episode Sunday and wince slightly at that section. No one calls in about it. But you'll know."
            },
            {
              id: 'd4_s3_c',
              label: "Suggest softer language — smooth over the discrepancy",
              preview: "Buries the error. Helps everyone short-term.",
              statDeltas: { sponsorSat: 5, audienceTrust: -8 },
              setFlags: { smoothedPatrickScript: true },
              result: "You suggest language that references _'industry-reported figures.'_ Patrick uses it.\n\nThe numbers are still wrong. They're just dressed up now. A small compromise, but the kind that compounds."
            }
          ]
        }
      ]
    },

    /* ══ DAY 5 — FRIDAY ══════════════════════════════════════ */
    {
      id: 5,
      title: 'FRIDAY',
      subtitle: 'Record Day',
      dayIntroText: "Friday. Record day.\n\nThe week collapses into a microphone and an hour of audio that will live online indefinitely.\n\nLizzie is ready. Ray is on remote audio. You have a story to produce.",
      dayEndText: "The episode uploads at 9 PM.\n\nYou watch the download counter for 20 minutes, then close your laptop.\n\nWhatever comes next — you told the story.",
      scenes: [

        {
          id: 'd5_s1',
          location: 'Your inbox, 7:48 AM',
          speaker: null,
          text: "Before coffee.\n\nEmail from **'Whitmore, Liu & Associates'** — subject: _'Regarding Your Upcoming Publication.'_\n\nA cease-and-desist threat from Axiom's legal team. The leaked documents were obtained illegally, they claim. Publishing constitutes tortious interference. They demand you cease and desist immediately.\n\nPatrick texts: **'Did you see the email??? My brother-in-law is a lawyer. He says ignore it.'**",
          choices: [
            {
              id: 'd5_s1_a',
              label: "Publish anyway — C&D letters are intimidation tactics",
              preview: "You've done the journalism. The letter changes nothing.",
              statDeltas: { episodeQuality: 10, audienceTrust: 15, sponsorSat: -15, stress: 20 },
              setFlags: { ignoredCandD: true },
              result: "You call Paige. She's been up since 5 AM.\n\n_'We publish,'_ she says before you finish the sentence. _'A C&D proves they're scared.'_\n\nYou hit record at 10 AM."
            },
            {
              id: 'd5_s1_b',
              label: "Pull the document links — but keep the full reporting",
              preview: "Reasonable middle ground. The episode is still strong.",
              statDeltas: { episodeQuality: -5, audienceTrust: 5, sponsorSat: 5, stress: -10 },
              setFlags: { pulledDocumentLinks: true },
              result: "You remove the file links from the show notes.\n\nThe episode is still powerful. You decide to read part of the C&D letter on air — as evidence that the story got under someone's skin.\n\nPatrick: _'That's actually kind of genius.'_"
            },
            {
              id: 'd5_s1_c',
              label: "Delay — talk to a media lawyer first",
              preview: "Responsible. Expensive. Kills the week's momentum.",
              statDeltas: { episodeQuality: -15, audienceTrust: -5, sponsorSat: 10, stress: -15 },
              setFlags: { delayedForLegal: true, censoredByLegalTeam: true },
              result: "The episode comes out two weeks later. The story still matters. The urgency is gone.\n\nYou sleep okay. That's worth something."
            }
          ]
        },

        {
          id: 'd5_s2',
          location: 'Slack call, 9:45 AM',
          speaker: 'PATRICK FORT',
          text: "Lizzie is warming up. You're running through your script one last time.\n\nPatrick calls, slightly frantic.\n\n_'My Zoom audio keeps cutting out — the interface is fighting with my headphones. Ray can't figure it out remotely. Can you FaceTime me and walk through it? Takes like three minutes.'_\n\nYou have 15 minutes before recording starts.",
          choices: [
            {
              id: 'd5_s2_a',
              label: "Help him — call now",
              preview: "Team player. Costs you 15 minutes of prep.",
              statDeltas: { stress: 8, episodeQuality: -3 },
              setFlags: { helpedPatrickDay5: true },
              result: "It's a Bluetooth conflict — his headphones and Zoom fighting for audio output. Fixed in three minutes.\n\n**Patrick:** _'You're a hero.'_\n\nLizzie is ready. You take a deep breath and open the script."
            },
            {
              id: 'd5_s2_b',
              label: "Text him the fix — don't call",
              preview: "Efficient. Maybe enough.",
              statDeltas: { stress: 3 },
              setFlags: { textedPatrickFix: true },
              result: "You text: _'Bluetooth conflict — quit all other audio apps, reconnect headset.'_\n\nPatrick works it out. You get two more minutes of script prep.\n\nNot bad."
            },
            {
              id: 'd5_s2_c',
              label: "Tell him to call Ray — you need to stay focused",
              preview: "Clean boundary. Reasonable.",
              statDeltas: { stress: -3 },
              setFlags: { stayedFocusedD5: true },
              result: "Patrick handles it with Ray. It takes 20 minutes and Patrick starts his session late.\n\nYou run through your script three more times and feel ready. Clean choice."
            }
          ]
        },

        {
          id: 'd5_s3',
          location: 'Home studio, 10:05 AM',
          speaker: 'LIZZIE O\'LEARY — HOST',
          text: "Lizzie is at her mic. You're in the producer seat. Ray is connected remotely, monitoring levels.\n\n_'How do we open?'_ Lizzie asks. _'Give me a direction.'_\n\nThe story is real. The evidence is documented. How Lizzie frames the opening sets the tone for everything that follows.",
          choices: [
            {
              id: 'd5_s3_a',
              label: "Silence — just Lizzie's voice, no music bed",
              preview: "Stark. Trusts the material completely.",
              statDeltas: { episodeQuality: 8, audienceTrust: 5, stress: -5 },
              setFlags: { silentOpening: true },
              result: "Lizzie:\n\n**_'Last Tuesday morning, a software engineer who spent 18 months trying to fix a problem at one of America's largest AI hiring companies decided someone needed to know.'_**\n\nThe silence holds. Ray gives a thumbs up."
            },
            {
              id: 'd5_s3_b',
              label: "City ambient noise — ground it in the real world",
              preview: "Human. Warm. Connects the abstract to actual lives.",
              statDeltas: { episodeQuality: 5, audienceTrust: 8, stress: -3 },
              setFlags: { ambientOpening: true },
              result: "The ambient bed comes in low — traffic, voices, the texture of a city going about its morning.\n\nIt works. The story feels like it's happening right now, in the world, not in a courtroom.\n\n**Ray:** _'10/10.'_"
            },
            {
              id: 'd5_s3_c',
              label: "No opening flourish — straight to the facts",
              preview: "Efficient. Slightly flat. You trust the reporting to carry it.",
              statDeltas: { episodeQuality: -3, audienceTrust: 3, sponsorSat: 5, stress: -8 },
              setFlags: { bluntOpening: true },
              result: "Lizzie: _'This week, we looked at how one company's AI system may be discriminating against job applicants.'_\n\nClean. Direct. Not your best opening. But the reporting carries the episode."
            }
          ]
        },

        {
          id: 'd5_s4',
          location: 'Phone call, 3 PM',
          speaker: 'MARCUS WEBB — VANTA',
          text: "3 PM. The episode is recorded, edited, and scheduled for 9 PM. Marcus calls.\n\n_'I know it's going up tonight. I'm not asking you to kill it. I'm asking you to pull the sponsor read from this episode. No Vanta in this one. Just this one. The quarterly deal stays.'_\n\nHe's being reasonable. More reasonable than you expected.",
          choices: [
            {
              id: 'd5_s4_a',
              label: "Pull the read — keep the relationship",
              preview: "Pragmatic. The journalism was never in question.",
              statDeltas: { sponsorSat: 15, audienceTrust: -5, stress: -10 },
              setFlags: { pulledSponsorRead: true },
              result: "You email Marcus: _'No read this episode. Editorial decision.'_\n\nThumbs-up emoji in response. Paige calls it _'totally defensible.'_ You call it a Tuesday.\n\nThe story goes up at 9 PM."
            },
            {
              id: 'd5_s4_b',
              label: "Keep the read — if he walks, he walks",
              preview: "Clean break over compromise. May cost you the quarterly.",
              statDeltas: { audienceTrust: 10, sponsorSat: -25, stress: 10, episodeQuality: 5 },
              setFlags: { keptSponsorReadIn: true },
              result: "_'You'll regret this,'_ Marcus says.\n\nHe may be right in the short term. You add a note to the show description: **_'This episode was produced without sponsor influence.'_**\n\nIt gets screenshotted and shared."
            },
            {
              id: 'd5_s4_c',
              label: "Keep the read but add a sponsor disclaimer on air",
              preview: "Unusual. Transparent. Marcus hates it.",
              statDeltas: { audienceTrust: 8, sponsorSat: -5, episodeQuality: 3 },
              setFlags: { addedSponsorDisclaimer: true },
              result: "**Marcus:** _'That's — fine.'_\n\nHe hangs up. The disclaimer sits oddly in the episode. Listeners notice. Some appreciate it. Some find it strange.\n\nThe story goes up at 9 PM either way."
            }
          ]
        }
      ]
    }
  ],

  /* ── ENDINGS ────────────────────────────────────────────── */
  endings: {

    whistleblower_vindicated: {
      title: "The Document Heard Round the Tech Sector",
      bodyText: "By Sunday morning, the episode has been shared by three journalists you respect and cited in a thread by a U.S. Senate aide.\n\nJordan Chu texts you: _'It worked.'_\n\nPaige sends a single message: _'I'm proud of us.'_ Your downloads triple. The Axiom internal audit is now Exhibit A in an EEOC complaint filed by three former applicants. You're named in the filing as the journalist who made it public.\n\nMarcus Webb sends a LinkedIn connection request. You do not accept it."
    },

    editorial_integrity: {
      title: "Delayed, Not Silenced",
      bodyText: "The episode came out two weeks late. But when it did, listeners could see the delay for what it was — a commitment to getting it right.\n\nThe legal threat came to nothing. Axiom's lawyers moved on. You got a quote from a media law professor calling the C&D 'a clear intimidation tactic.'\n\nThe journalism won. Not with a splash — with patience."
    },

    burnout: {
      title: "Filed. Released. Unavailable.",
      bodyText: "The episode is up. You don't remember recording half of it.\n\nRay sent you a message on Thursday that you didn't see until Saturday: _'Are you okay?'_\n\nYou're not sure. The work was real. The story was true. You're running on empty.\n\nNext week, you take a day off. Maybe two. The show will be there when you get back."
    },

    breakout_hit: {
      title: "The Story That Landed",
      bodyText: "By Sunday morning, What Next: TBD episode 52 has climbed to #4 on the technology podcast charts.\n\nYou made something that mattered. Jordan Chu texts you: _'People are listening.'_ Paige sends a screenshot of a tweet from a civil rights attorney: _'This is exactly the kind of journalism this space needs.'_\n\nThe work was worth it. The week was brutal. Both things are true."
    },

    commercial_success: {
      title: "The Episode That Kept the Lights On",
      bodyText: "The Axiom story ran, and it was good — careful, fair, well-sourced.\n\nMarcus Webb renewed the quarterly. You didn't change any facts. You softened a few edges.\n\nThe compromise sits somewhere in your chest, not quite guilt, not quite pride. The work was real. The audience got something true. And the show gets to keep making episodes.\n\nSometimes that's the win."
    },

    niche_darling: {
      title: "Known by the Right People",
      bodyText: "The episode wasn't your strongest. But it was honest.\n\nA few hundred listeners — researchers, journalists, policy people — heard something true about the world they live in. One of them emailed to say it changed how they think about a project they're running.\n\nThe community trusts you. That's worth more than a spike in downloads that fades by Tuesday."
    },

    solid_work: {
      title: "Another Good Episode",
      bodyText: "The episode goes up. It's honest, well-reported, and professionally made.\n\nIt won't win an award or go viral. But the 3,200 people who listen to your show every week hear something true about a system that shapes millions of people's lives.\n\nThat's the job. You did the job."
    }
  },

  /* ── PATRICK'S SHOW OUTCOMES ────────────────────────────── */
  patrickOutcomes: {
    nuanced: {
      title: "Patrick's show: Nuanced and Tough",
      text: "Patrick's Senator Cantwell interview aired Sunday morning. He caught the discrepancy in the energy numbers and pressed on it — the Senator had to walk back two claims.\n\nA follow-up piece in the _Washington Post_ cited the episode. Patrick texts you: _'I wouldn't have caught that without your note.'_\n\nGood week for What Next: TBD."
    },
    safe: {
      title: "Patrick's show: Solid but Safe",
      text: "Patrick's Senator interview was clean, professional, and fair. Not the toughest questioning she's faced, but an honest conversation about data center policy.\n\n_'It's a good listen,'_ Paige tells Patrick. _'You did everything right.'_\n\nPatrick texts you: _'Thanks for the help this week. Couldn't have done it without the check-ins.'_"
    },
    missed: {
      title: "Patrick's show: A Missed Opportunity",
      text: "Patrick's Senator interview aired Sunday. It was fine — competent, policy-focused, inoffensive.\n\nBut the energy numbers went unchallenged. A data researcher tweeted a correction Monday morning. Patrick caught it and issued a note.\n\nHe doesn't mention it. But you both know."
    }
  }
};
