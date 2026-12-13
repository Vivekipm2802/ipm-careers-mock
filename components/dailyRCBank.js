// ============================================================
// Daily RC — hard passages (owner directive Dec 2026: "very highly
// difficult RCs ... different, interesting, mixed genre").
// One passage a day, same for every student, picked by days since
// RC_START (see DailyRCTrainer.js). APPEND new passages to the END
// so earlier days never change. All passages are original writing
// (no copied text); answer keys checked by hand, options shuffled so
// answers spread across A-D.
//
// Shape: { id, genre, title, paras: [string], questions: [
//   { q, o: [4 strings], a: index, e } ] }  (5 questions each)
// ============================================================

const RC_PASSAGES = [
  {
    "id": "rc01-ship-institution",
    "genre": "Philosophy",
    "title": "The ship and the institution",
    "paras": [
      "Philosophers have long argued over the ship of Theseus, whose planks are replaced one by one until none of the original timber remains. One camp says the ship survives because its form persists; another says it perishes because its matter does not. The puzzle is usually treated as a curiosity about objects. It becomes far less idle when we ask it of institutions, which replace their members, their buildings and even their founding purposes while insisting that they are the same university, the same court, the same nation. Ancient commentators added a twist that sharpened the difficulty: suppose someone collected every discarded plank and rebuilt the original vessel in a neighbouring dock. Two ships would now claim the same name, one continuous in use and the other continuous in material, and each answer to the puzzle awards the title to a different one. The case shows that our intuitions about sameness are not one intuition but several, which normally travel together and only reveal their independence when circumstances pull them apart.",
      "Neither of the traditional answers serves institutions well. Matter is plainly irrelevant: no one thinks a parliament dies when its chamber is rebuilt. Form fares little better, since institutions routinely rewrite their own rules, and a court that abolishes the jury has not thereby become a different court. What seems to carry an institution through time is something closer to a story: a narrative, accepted by those who belong to it, that links its present conduct to its past and presents both as the doings of a single agent. The point can be put more sharply. A legal system may be overthrown and restored, a university may close during a war and reopen a decade later with none of its former staff, and a nation may change its constitution, its borders and even its official language. In each case people continue to speak of 'the same' institution without embarrassment, and their usage is not careless. They are tracking something that matter and form both fail to capture, and philosophy's task is to say what it is rather than to correct them.",
      "The obvious objection is that such stories can be manufactured. Regimes invent ancient traditions; universities discover illustrious founders they never had. If identity rests on narrative, it seems to rest on whatever the powerful choose to say. But the objection proves less than it appears to. That institutions bother to fabricate pasts shows how much depends on narrative continuity; nobody forges a document that carries no weight. And a manufactured story has a characteristic weakness: it must eventually meet the institution's own record, its archives, its judgments, its alumni, and a story that cannot absorb that record does not hold. Nor is the record a passive archive waiting to be consulted. It is kept, contested and reinterpreted by people with reasons of their own: historians, litigants, former members who remember differently. A fabricated past survives only as long as no one with standing troubles to compare it with the documents, and in an institution of any size someone eventually does. The durability of an invented tradition is therefore a measure of how little the institution's own members examine it, not a proof that narrative can float free of fact.",
      "The test of continuity, then, is not whether an institution can tell a flattering story about itself but whether it can answer for its past. A university that acknowledges, explains and even repudiates the exclusions of its founders remains that university, because it treats those founders' acts as its own to account for. One that simply declares itself new, disowning everything that came before, has ended, whatever the plaque on the gate may say. Repudiation, oddly, is a mark of survival; amnesia is a mark of death."
    ],
    "questions": [
      {
        "q": "Which of the following best captures the central claim of the passage?",
        "o": [
          "An institution's identity over time rests on its capacity to take ownership of and answer for its own past.",
          "Institutions, unlike ships, cannot survive the replacement of all their parts.",
          "The persistence of an institution depends chiefly on the continuity of its rules and procedures.",
          "Institutional histories are largely fabricated by those in power and therefore cannot ground identity."
        ],
        "a": 0,
        "e": "The last paragraph states the thesis: continuity is tested by whether an institution 'can answer for its past'. Option B reverses the author's view, option C is the 'form' answer the author rejects, and option D is the objection the author answers."
      },
      {
        "q": "How does the author respond to the objection that institutional narratives can be manufactured?",
        "o": [
          "By denying that institutions ever invent their own histories.",
          "By conceding that fabrication occurs but arguing that it confirms narrative's importance and is limited by the institution's own record.",
          "By arguing that manufactured narratives are as legitimate as accurate ones.",
          "By shifting the basis of identity from narrative back to formal rules."
        ],
        "a": 1,
        "e": "Paragraph 3 concedes that regimes and universities invent pasts, then argues that this shows narrative matters ('nobody forges a document that carries no weight') and that a story 'that cannot absorb that record does not hold'."
      },
      {
        "q": "According to the author's view, which of the following institutions would most clearly have ENDED?",
        "o": [
          "A court that abolishes trial by jury but continues to cite its earlier judgments as precedent.",
          "A university that moves to a new city and renames itself while publicly apologising for its founders' policies.",
          "A parliament whose chamber is destroyed and rebuilt in a different architectural style.",
          "A college that keeps its name and campus but formally declares that nothing done before its relaunch has anything to do with it."
        ],
        "a": 3,
        "e": "The author says an institution that 'simply declares itself new, disowning everything that came before, has ended, whatever the plaque on the gate may say'. The college in option D keeps its name and campus but disowns its past. The others keep answering for their pasts, or merely change their matter or form."
      },
      {
        "q": "The statement 'Repudiation, oddly, is a mark of survival; amnesia is a mark of death' is best understood to mean that:",
        "o": [
          "institutions survive only if they reject all of their earlier practices.",
          "institutions that forget their past are more likely to be dissolved by governments.",
          "condemning one's past still treats that past as one's own, whereas forgetting it severs the link that identity requires.",
          "an institution should never criticise its founders if it wishes to survive."
        ],
        "a": 2,
        "e": "Repudiating the founders' acts means 'treating those acts as its own to account for', which keeps the narrative link. Amnesia disowns the past entirely, so the link, and with it identity, is gone. Option A overstates; options B and D introduce claims the passage does not make."
      },
      {
        "q": "Which of the following, if true, would most seriously WEAKEN the author's account?",
        "o": [
          "Many universities have rewritten their founding charters several times.",
          "Some regimes have been exposed for inventing traditions.",
          "A charitable trust that lay dormant for a century, with no member who knew or accepted any account of its history, was revived by strangers and was universally treated, by courts and the public alike, as the same trust.",
          "People often feel strong loyalty to institutions whose histories they know little about."
        ],
        "a": 2,
        "e": "The author makes identity depend on an accepted narrative that answers for the past. A case where identity is universally recognised with no such narrative at all would show that narrative is not necessary. Option A fits the author's view, option B is discussed and answered, and option D concerns loyalty, not identity."
      }
    ]
  },
  {
    "id": "rc02-goodhart",
    "genre": "Economics",
    "title": "When the target eats the goal",
    "paras": [
      "Every government that wishes to improve a public service eventually reaches for a number. Hospitals are told to cut waiting times, schools to raise pass rates, police forces to reduce recorded crime. The appeal is obvious: a number can be monitored from a distance, compared across regions and announced in a press release. The difficulty, familiar to economists as Goodhart's law, is that a measure which becomes a target tends to stop measuring what it once did. The law is named after an economist who noticed, in the 1970s, that monetary aggregates which had tracked inflation reliably began to behave erratically once central banks started targeting them. Its reach has proved far wider than monetary policy. Wherever a complex activity is summarised by a single figure and that figure is then made the object of reward, the people being measured acquire both the motive and, usually, the means to move the figure without moving the activity it was meant to summarise.",
      "The mechanism is not, for the most part, fraud. It is substitution. A waiting-time target rewards hospitals for treating the patients who can be seen quickly, so the queue of quick cases shrinks while the queue of complicated ones quietly grows. A pass-rate target rewards schools for steering weaker students away from difficult subjects. Each response is individually reasonable, often defensible, and sometimes even beneficial to someone; collectively they ensure that the number improves faster than the thing it was meant to track. What makes substitution so hard to police is that it rarely looks like misconduct. A hospital manager who reschedules complicated surgery to protect a waiting-time figure can point to the patients who were seen faster; a head teacher who discourages a student from taking advanced mathematics can describe it as sparing her a likely failure. Inspectors who arrive looking for falsified records find none, because the records are accurate. It is the behaviour they describe that has quietly changed shape around the measure.",
      "One tempting remedy is to add more measures, so that gaming one is exposed by another. This helps less than it promises. Every additional indicator creates a new margin on which effort can be redirected, and a dashboard of thirty targets invites managers to choose which twenty-nine to neglect. Worse, a crowded scorecard tells front-line staff that what matters is what is counted, which is precisely the lesson that produced the distortion in the first place. There is also a cost that rarely appears in any evaluation of performance regimes: the time professionals spend managing the measures rather than doing the work. Every hour a ward sister spends reconciling waiting lists for an audit is an hour not spent on the ward, and every new indicator adds to that hidden overhead. Organisations under heavy measurement often become extremely good at reporting and only moderately good at whatever it was they were originally created to do.",
      "None of this means numbers should be abandoned. Measures used as diagnostic tools, inspected by people who understand their limits and who are not themselves rewarded for moving them, retain much of their value. The error lies in attaching consequences, budgets, promotions, closures, directly and mechanically to the figure. A thermometer is useful precisely because nobody's salary depends on the reading; the moment one does, someone will learn to warm the bulb."
    ],
    "questions": [
      {
        "q": "According to the passage, the distortions produced by targets arise MAINLY because:",
        "o": [
          "managers deliberately falsify the figures they report.",
          "the numbers chosen by governments are usually inaccurate to begin with.",
          "people redirect effort towards whatever improves the measured figure, often through individually reasonable choices.",
          "front-line staff do not understand what the targets are meant to achieve."
        ],
        "a": 2,
        "e": "Paragraph 2 says 'The mechanism is not, for the most part, fraud. It is substitution', and describes individually reasonable responses. Option A is explicitly downplayed; options B and D are not the stated cause."
      },
      {
        "q": "The author's attitude towards adding more indicators to catch gaming is best described as:",
        "o": [
          "enthusiastic, because it closes loopholes.",
          "sceptical, because more indicators create new margins for redirection and reinforce the idea that only counted things matter.",
          "neutral, since the author offers no evaluation.",
          "hostile, because the author believes all measurement is harmful."
        ],
        "a": 1,
        "e": "Paragraph 3 says the remedy 'helps less than it promises' and gives two reasons. Option D overstates: paragraph 4 says numbers should not be abandoned."
      },
      {
        "q": "The thermometer analogy in the final paragraph is used to suggest that:",
        "o": [
          "numbers are generally more reliable than expert judgement.",
          "public services should be measured as frequently as possible.",
          "people cannot be trusted with any information about their own performance.",
          "measures retain their value when no one is rewarded or punished according to their reading."
        ],
        "a": 3,
        "e": "'A thermometer is useful precisely because nobody's salary depends on the reading; the moment one does, someone will learn to warm the bulb.' The point is about attaching consequences, not about frequency or trust in general."
      },
      {
        "q": "Which of the following practices would the author most likely ENDORSE?",
        "o": [
          "Using waiting-time data as one input for inspectors who visit hospitals, without linking any manager's bonus to the figure.",
          "Closing schools automatically if their pass rate falls below a fixed level.",
          "Expanding a hospital's scorecard from five indicators to twenty-five.",
          "Abolishing the collection of crime statistics altogether."
        ],
        "a": 0,
        "e": "The author supports measures 'used as diagnostic tools, inspected by people who understand their limits and who are not themselves rewarded for moving them'. Options B and C are the errors criticised, and option D goes against 'none of this means numbers should be abandoned'."
      },
      {
        "q": "The waiting-time example in the second paragraph shows that a target can:",
        "o": [
          "be met only through dishonest reporting.",
          "never be achieved by hospitals with limited budgets.",
          "make complicated cases easier to treat.",
          "improve the reported average while the situation of some patients becomes worse."
        ],
        "a": 3,
        "e": "The quick-case queue shrinks 'while the queue of complicated ones quietly grows': the number improves while some patients wait longer. The passage explicitly says this is not mainly fraud."
      }
    ]
  },
  {
    "id": "rc03-replication",
    "genre": "Science",
    "title": "The crisis that is not about cheating",
    "paras": [
      "When a celebrated finding in psychology or medicine fails to replicate, the public tends to assume that someone lied. Occasionally someone did. But the replication crisis that has shaken several sciences over the past two decades is, for the most part, a story about honest researchers working within incentives and statistical habits that reliably produce more confident claims than the evidence can bear. The term 'replication crisis' gained currency in the early 2010s, when large coordinated projects attempted to repeat dozens of published experiments under carefully matched conditions. In some fields fewer than half of the original results held up, and many that did were considerably weaker than first reported. The shock was not that individual studies failed, which science has always expected, but that failure was common enough to suggest that something systematic, rather than occasional bad luck, was at work in how findings were produced.",
      "Consider the small study. A sample of thirty people can detect only a large effect; a modest real effect will usually slip under the threshold of statistical significance. Yet small studies are cheap and quick, and some of them, by chance, will cross the threshold. Those are the ones that get written up. The published record therefore fills with exaggerated estimates, not because any single study was dishonest but because the filter of significance selects the lucky overestimates and discards the rest. The arithmetic is unforgiving. If a true effect is small and a study has only a modest chance of detecting it, then among the studies that do report a significant result, a large fraction will have overstated the effect, sometimes several times over. Readers who encounter only the published results see a field full of large, confident effects; the many null results that would have tempered the picture sit unpublished in drawers, and the literature as a whole drifts away from the truth without any single author having done anything forbidden.",
      "A subtler problem lies in what has been called the garden of forking paths. A researcher analysing data makes dozens of small decisions: which outliers to exclude, which variables to control for, how to define the outcome. None of these choices need be made in bad faith, and each can be defended. But if they are made after the data have been seen, the analysis is quietly shaped by the results it produces, and the conventional statistics, which assume a single plan fixed in advance, overstate how surprising the finding is. The danger is greatest where the hypothesis is loose enough to be confirmed in several ways. A theory that predicts merely that a manipulation will 'affect' behaviour can be vindicated by an increase, a decrease, an effect on one measure but not another, or an effect only among women or only among the young. Each such reading can be presented after the fact as the natural test of the idea, and the researcher may sincerely believe it was the test intended all along.",
      "The remedies that have gained ground are therefore procedural rather than moral. Pre-registration asks researchers to commit to their analysis before collecting data; registered reports go further, with journals agreeing to publish a study on the strength of its design, whatever it finds. These reforms do not assume that scientists are villains. They assume something more uncomfortable: that good intentions are not enough, because a well-meaning person standing at every fork will still tend to take the path that leads somewhere interesting."
    ],
    "questions": [
      {
        "q": "The primary purpose of the passage is to:",
        "o": [
          "expose researchers who fabricated data in famous studies.",
          "argue that the replication crisis stems largely from incentives and statistical practices rather than dishonesty, and explain the procedural reforms that follow.",
          "show that small studies should be banned from scientific journals.",
          "defend psychology against the charge that its findings are unreliable."
        ],
        "a": 1,
        "e": "Paragraph 1 sets up the claim ('for the most part, a story about honest researchers'), paragraphs 2 and 3 explain the mechanisms, and paragraph 4 presents the 'procedural rather than moral' remedies."
      },
      {
        "q": "According to the passage, why does the published record contain exaggerated estimates even when no individual study is dishonest?",
        "o": [
          "Because large studies are usually designed badly.",
          "Because the significance threshold lets through mainly those small studies that overestimated the effect by chance.",
          "Because journals prefer studies with very large samples.",
          "Because researchers are required to pre-register their hypotheses."
        ],
        "a": 1,
        "e": "'The filter of significance selects the lucky overestimates and discards the rest.' Small studies cross the threshold only when chance inflates the effect, and those are the ones published."
      },
      {
        "q": "The phrase 'garden of forking paths' refers to:",
        "o": [
          "the different careers available to young scientists.",
          "the deliberate manipulation of data by dishonest researchers.",
          "the variety of journals in which a study can be published.",
          "the many reasonable analytical choices that, if made after seeing the data, can shape the result."
        ],
        "a": 3,
        "e": "Paragraph 3 describes 'dozens of small decisions' that 'need not be made in bad faith' but, made after the data are seen, quietly shape the analysis."
      },
      {
        "q": "Which of the following can be inferred about registered reports?",
        "o": [
          "They remove the incentive to obtain a significant result, because publication no longer depends on what the study finds.",
          "They guarantee that every published finding will replicate.",
          "They are designed mainly to catch researchers who fabricate data.",
          "They require larger sample sizes than conventional studies."
        ],
        "a": 0,
        "e": "Journals 'publish a study on the strength of its design, whatever it finds', so the result no longer decides publication. Option B overstates, option C contradicts 'do not assume that scientists are villains', and option D is not stated."
      },
      {
        "q": "The 'something more uncomfortable' that the reforms assume is that:",
        "o": [
          "most scientists are secretly dishonest.",
          "statistics cannot detect real effects.",
          "honest researchers left to their own judgement will still drift towards interesting results.",
          "journals are more to blame than researchers."
        ],
        "a": 2,
        "e": "The last sentence explains it: 'good intentions are not enough, because a well-meaning person standing at every fork will still tend to take the path that leads somewhere interesting.' It is uncomfortable because it implicates honest people too."
      }
    ]
  },
  {
    "id": "rc04-press-reformation",
    "genre": "History",
    "title": "Did the press make the Reformation?",
    "paras": [
      "It has become a commonplace that the printing press caused the Protestant Reformation. The case seems strong: Luther's pamphlets ran through edition after edition, and ideas that had once been confined to a few lecture halls reached readers across a continent within weeks. Earlier reformers, the story goes, were crushed because their words could be contained; Luther survived because his could not. The causal story is attractive partly because it flatters a modern belief that information, once freed, cannot be stopped. It casts the press as a liberating force that broke the Church's monopoly on knowledge, and it allows the Reformation to be told as an early chapter in a long history of technologies that loosened the grip of established authorities. Stories that confirm what we already believe about the present tend to be accepted about the past with less scrutiny than they deserve.",
      "The difficulty with this account is not that it is false but that it credits a machine with what a machine cannot do. Presses had existed in Germany for more than half a century before 1517, and they had spent most of that time printing devotional works, indulgence certificates and the very orthodoxies Luther would attack. A printing press does not choose what to print; printers do, and printers were businessmen who printed what they believed would sell. The question is therefore not why the press spread Luther's ideas, but why, in the years after 1517, Luther's ideas were the thing that sold. Seen in this light, the commercial history of printing is as revealing as its technical history. Printers who misjudged demand went bankrupt in large numbers, and the trade was notoriously precarious. When they turned in their thousands to Luther and to the controversies that followed him, they were responding to buyers who wanted these texts, and their choices are evidence of a public appetite that existed independently of the machines. The press registered that appetite; it did not manufacture it.",
      "Part of the answer lies in Luther himself. He wrote short, vernacular, combative pamphlets, often in a voice closer to a sermon than a treatise, and he wrote a great many of them. Part lies in the politics of the empire, where princes who resented papal taxation had reasons to protect a troublesome monk that the rulers of more centralised kingdoms lacked. And part lies in the dense network of towns, fairs and trade routes through which printed sheets actually moved. A pamphlet printed in Wittenberg mattered only because there were carters to carry it and buyers who had learned to expect such things. It is worth noticing, too, that the same networks carried Luther's opponents. Catholic polemicists printed their own pamphlets in large numbers, and in some regions they outsold the reformers. If the press alone determined the outcome, it should have favoured whichever side produced more paper. That it did not suggests that the decisive factors lay in how particular arguments, particular voices and particular rulers met the needs of particular communities, matters on which the technology itself was neutral.",
      "None of this reduces the press to a bystander. Without it, Luther's arguments would have travelled far more slowly and could more easily have been suppressed. But a technology is better understood as an amplifier than as an author. It enlarges whatever signal it is given, and which signals get amplified depends on writers, markets and rulers that the technology itself cannot summon into being."
    ],
    "questions": [
      {
        "q": "The author's main point is that the printing press:",
        "o": [
          "played no meaningful part in the spread of the Reformation.",
          "was invented in order to spread Luther's ideas.",
          "was a necessary amplifier, but the Reformation's spread depended on writers, markets and politics that the press did not create.",
          "caused the Reformation by making suppression impossible."
        ],
        "a": 2,
        "e": "Paragraph 4: 'None of this reduces the press to a bystander... a technology is better understood as an amplifier than as an author.' Option A contradicts this, option B is factually contradicted (presses existed for 50 years before), and option D is the commonplace the author qualifies."
      },
      {
        "q": "Why does the author mention that presses had printed indulgence certificates and orthodox works for decades before 1517?",
        "o": [
          "To demonstrate that the existence of the press alone cannot explain why Luther's ideas in particular spread.",
          "To show that the press was controlled by the Church.",
          "To argue that the press slowed the spread of new ideas.",
          "To praise the commercial skill of early printers."
        ],
        "a": 0,
        "e": "The point is that the same machines had long printed other things, so the press 'does not choose what to print'. This moves the question to why Luther's ideas were what sold."
      },
      {
        "q": "Which of the following best describes how the author reframes the central historical question?",
        "o": [
          "From 'Why did Luther survive?' to 'Why did earlier reformers fail?'",
          "From 'Was the Reformation religious?' to 'Was it economic?'",
          "From 'Who invented printing?' to 'Who controlled it?'",
          "From 'Why did the press spread Luther's ideas?' to 'Why were Luther's ideas what printers found it profitable to print?'"
        ],
        "a": 3,
        "e": "Paragraph 2 says it outright: 'The question is therefore not why the press spread Luther's ideas, but why... Luther's ideas were the thing that sold.'"
      },
      {
        "q": "The author would most likely agree that a new communication technology introduced into a society with no market for its products and hostile rulers would:",
        "o": [
          "inevitably transform that society's beliefs.",
          "have little effect on which ideas spread until writers, buyers and protective conditions emerged.",
          "be banned immediately by those rulers.",
          "spread whatever ideas its inventors preferred."
        ],
        "a": 1,
        "e": "On the amplifier view, the technology 'enlarges whatever signal it is given', and which signals matter depends on 'writers, markets and rulers that the technology itself cannot summon into being'."
      },
      {
        "q": "The reference to 'carters to carry it and buyers who had learned to expect such things' serves to emphasise:",
        "o": [
          "the importance of distribution networks and established reading habits.",
          "the poor quality of roads in sixteenth-century Germany.",
          "that most pamphlets were never actually sold.",
          "that Luther personally distributed his writings."
        ],
        "a": 0,
        "e": "The sentence ends the point about 'the dense network of towns, fairs and trade routes through which printed sheets actually moved', and buyers who expected such pamphlets point to existing reading habits."
      }
    ]
  },
  {
    "id": "rc05-choice-overload",
    "genre": "Psychology",
    "title": "Too many jams?",
    "paras": [
      "Few findings in behavioural science escaped the laboratory as successfully as the claim that too much choice paralyses us. Shoppers offered twenty-four flavours of jam, the famous study reported, were far less likely to buy any than those offered six. The result travelled from journals to business books to boardrooms, where it was cited to justify trimming product lines and simplifying menus. The original study had a pleasing simplicity. A tasting table at an upmarket grocery displayed either six or twenty-four varieties at different times of day. The larger display drew more visitors, but a far smaller proportion of them went on to buy. The finding seemed to capture something people already suspected about modern life, that abundance can be exhausting, and its counterintuitive conclusion, that offering less might sell more, made it irresistible to anyone who had to design a shop, a website or a pension plan.",
      "The trouble began when other researchers tried to reproduce the effect. Some found it; many found nothing; a few found the opposite, with larger assortments increasing purchases. When the accumulated studies were pooled, the average effect of choice overload came out close to zero. For a while it seemed the phenomenon might simply not exist. Some of the failures were instructive in their own right. Studies conducted with experts, who knew precisely what they wanted, showed no overload at all; studies that sorted the options into clear categories showed little; studies that imposed tight time limits on choosers with no prior preferences showed the effect strongly. Far from being random noise, the scatter of results seemed to follow a pattern, and the pattern pointed to features of the situation rather than to a fixed trait of the people choosing.",
      "A more careful reading of the evidence suggests a different conclusion: the effect is real but conditional. Large assortments tend to discourage choosing when the options are hard to compare, when the chooser has no clear preference to begin with, when the decision must be made quickly, and when the options are presented without any organising structure. Remove those conditions, by arranging wines by region or letting a shopper who already knows what she likes scan for it, and abundance stops being a burden and becomes a convenience. The conditions share a common thread: each raises the effort a decision demands relative to the benefit the chooser expects from getting it exactly right. When comparison is costly and the stakes of a slightly worse pick are low, the rational response to a crowded shelf may be to walk away and decide later. Choice overload, in this reading, is less a failure of rationality than a sensible reaction to circumstances in which choosing well has been made too expensive.",
      "The lesson extends beyond jam. A finding that holds only under particular conditions is not thereby discredited; it has been made more precise. What misled the boardrooms was not the original experiment but the habit of stripping a result of its circumstances and repeating it as a law of human nature. The average effect of near zero, in this light, is not evidence of nothing; it is what one would expect from pooling studies in which the effect was sometimes present, sometimes absent and occasionally reversed."
    ],
    "questions": [
      {
        "q": "Which of the following best states the author's conclusion about choice overload?",
        "o": [
          "It does not exist, as the pooled studies show.",
          "It is real but appears only under certain conditions, such as hard-to-compare options and unclear preferences.",
          "It is a universal feature of human decision-making.",
          "It occurs only in the purchase of food products."
        ],
        "a": 1,
        "e": "Paragraph 3: 'the effect is real but conditional', followed by the list of conditions. Option A is the view the author moves beyond."
      },
      {
        "q": "According to the author, the near-zero average effect found by pooling studies:",
        "o": [
          "proves that the original jam study was fraudulent.",
          "shows that larger assortments always increase sales.",
          "is consistent with an effect that is present in some conditions, absent in others and sometimes reversed.",
          "means the original finding should never have been published."
        ],
        "a": 2,
        "e": "The final sentence: an average near zero 'is what one would expect from pooling studies in which the effect was sometimes present, sometimes absent and occasionally reversed'."
      },
      {
        "q": "The author criticises the 'boardrooms' mainly for:",
        "o": [
          "ignoring the jam study altogether.",
          "conducting their own flawed experiments.",
          "offering customers too few choices.",
          "treating a result that depends on circumstances as a universal law."
        ],
        "a": 3,
        "e": "'What misled the boardrooms was not the original experiment but the habit of stripping a result of its circumstances and repeating it as a law of human nature.'"
      },
      {
        "q": "Which of the following situations would the author expect to be LEAST likely to produce choice overload?",
        "o": [
          "A regular reader who knows the author she wants, browsing a large bookshop arranged alphabetically.",
          "A first-time buyer choosing among forty unlabelled perfumes in a hurry.",
          "A tourist with no preference picking a dish from a long, unsorted menu at a crowded counter.",
          "A customer comparing thirty phone plans with different, overlapping features."
        ],
        "a": 0,
        "e": "The reader has a clear preference and the shop gives the options structure, which are both conditions the author says turn abundance into a convenience. The others combine hard comparison, no preference, time pressure or no structure."
      },
      {
        "q": "The statement that a conditional finding 'has been made more precise' implies that the author regards later failures to replicate as:",
        "o": [
          "proof that behavioural science is unreliable.",
          "evidence that the original researchers were careless.",
          "a refinement that clarifies when the effect holds.",
          "irrelevant to the original claim."
        ],
        "a": 2,
        "e": "A finding that holds only under certain conditions 'is not thereby discredited; it has been made more precise'. The failures help mark out where the effect applies."
      }
    ]
  },
  {
    "id": "rc06-silence-music",
    "genre": "Art and music",
    "title": "The frame, not the void",
    "paras": [
      "The most notorious piece of twentieth-century music contains no notes. A pianist walks on stage, sits, opens and closes the lid of the keyboard to mark three movements, and plays nothing for four minutes and thirty-three seconds. To many listeners the work remains a provocation or a prank, evidence that modern art had run out of ideas and decided to sell the absence of one. The piece was first performed in 1952 at a concert hall in the countryside, and the audience's reaction became part of its legend. Some listeners walked out; others whispered angrily; a few, the story goes, began to notice the wind in the trees outside and rain on the roof during the second movement. The composer later said that the people who were annoyed had missed the point, but that their annoyance was itself part of the sound of the performance, and therefore part of the work.",
      "That reading misunderstands what the piece removes. It does not remove sound; it removes the performer's sound, and in doing so it hands the listener's attention to everything else: the cough in the third row, the air-conditioning, the traffic outside, the creak of seats as the audience grows restless. The composer's claim, made repeatedly, was that there is no such thing as silence, only sounds we have not agreed to notice. The concert hall, with its rituals of hush and its expectation that something significant is about to happen, is the one place where that claim can be demonstrated. The claim draws on an experience the composer often recounted. Seeking total silence, he once entered a specially built chamber designed to absorb all sound, and found that he could still hear two noises, one high and one low. He was told that these were his own nervous system and the circulation of his blood. Silence, he concluded, was not available to living listeners; what we call silence is simply the absence of sounds we have been taught to treat as intentional.",
      "Seen this way, the work is less an absence than a frame. A frame does not contain the picture, but it tells us where to look and how seriously to look. Remove the hall, the pianist and the ritual, and the same four and a half minutes of ambient noise would be what they are on any street: unremarkable. The piece depends entirely on the conventions it appears to mock. The comparison with visual art is instructive. A urinal placed in a gallery and signed by an artist became, for many, a work of art precisely because of where it was placed and how it was presented; on a factory floor it would have remained plumbing. Both gestures test how far the meaning of an object depends on its setting rather than on its properties, and both have been accused, with some justice, of being more interesting to think about than to experience.",
      "This dependence is both its strength and its limit. Its strength is that it makes listeners aware of attention itself, of how much of what we call music is a decision about what to hear. Its limit is that the trick can be performed only once for each listener. The second time, the frame is visible and expected, and the experience of discovery that gave the piece its force is replaced by the satisfaction of knowing the joke. Its importance, perhaps, lies less in being heard repeatedly than in permanently altering how one listens to everything else."
    ],
    "questions": [
      {
        "q": "The author's central argument is that the silent piece:",
        "o": [
          "is a prank that shows modern art had run out of ideas.",
          "works as a frame that directs attention to ambient sounds, and depends on concert conventions to do so.",
          "proves that silence is the purest form of music.",
          "should be performed outside concert halls to reach wider audiences."
        ],
        "a": 1,
        "e": "Paragraph 3: 'the work is less an absence than a frame' and 'depends entirely on the conventions it appears to mock'. Option A is the reading the author rejects; option C contradicts 'there is no such thing as silence'."
      },
      {
        "q": "According to the passage, the piece removes:",
        "o": [
          "all sound from the concert hall.",
          "the audience's expectations.",
          "the conventions of the concert hall.",
          "the performer's sound, so that other sounds become the object of attention."
        ],
        "a": 3,
        "e": "'It does not remove sound; it removes the performer's sound, and in doing so it hands the listener's attention to everything else.' It relies on the conventions rather than removing them."
      },
      {
        "q": "Why, according to the author, would the same four and a half minutes be 'unremarkable' on a street?",
        "o": [
          "Because street noise is less musical than concert-hall noise.",
          "Because audiences outdoors are less patient.",
          "Because the composer intended the piece only for concert halls.",
          "Because without the hall's rituals there is nothing to signal that these sounds deserve serious attention."
        ],
        "a": 3,
        "e": "A frame 'tells us where to look and how seriously to look'. Without the hall, pianist and ritual, nothing frames the sounds, so they stay ordinary."
      },
      {
        "q": "The 'limit' the author identifies is that:",
        "o": [
          "the piece is too long for most audiences.",
          "pianists find the piece difficult to perform.",
          "once a listener knows what to expect, the experience of discovery that gave the piece its force cannot be repeated.",
          "the piece cannot be recorded."
        ],
        "a": 2,
        "e": "'The trick can be performed only once for each listener. The second time, the frame is visible and expected, and the experience of discovery... is replaced by the satisfaction of knowing the joke.'"
      },
      {
        "q": "The author's attitude towards the piece is best described as:",
        "o": [
          "appreciative but measured, recognising both its significance and its limitations.",
          "dismissive contempt.",
          "uncritical admiration.",
          "indifference."
        ],
        "a": 0,
        "e": "The author defends the piece against the 'prank' reading and credits its 'strength', but also names its 'limit'. That is measured appreciation."
      }
    ]
  },
  {
    "id": "rc07-fairness-impossible",
    "genre": "Technology and ethics",
    "title": "Fair by which measure?",
    "paras": [
      "When an algorithm is used to predict who will repay a loan or reoffend after release, critics often ask a simple question: is it fair? The question sounds as though it should have a single answer. It does not, and the reason is not that fairness is subjective but that several reasonable definitions of it cannot, in most real situations, be satisfied at the same time. The question became urgent when journalists analysed a risk tool used in American courts and reported that it wrongly labelled Black defendants as likely to reoffend at roughly twice the rate of white defendants. The tool's makers replied that their scores were equally accurate for both groups: a defendant given a particular score was about as likely to reoffend whatever his race. Both claims were true, and the dispute that followed was largely an argument about which of two reasonable meanings of fairness should prevail.",
      "Two definitions are especially natural. The first, calibration, requires that a given risk score mean the same thing for everyone: among all people rated at sixty per cent risk, about sixty per cent should actually go on to default or reoffend, whatever group they belong to. The second requires that the tool's errors fall equally: innocent members of each group should be wrongly flagged as high risk at the same rate, and risky members of each group should be wrongly cleared at the same rate. Each definition captures something we care about. Calibration matters to the judge or lender who must act on a score: if the same number meant different things for different people, it would be impossible to use consistently. Equal error rates matter to the people being scored: if innocent members of one group are flagged far more often than innocent members of another, the burden of the tool's mistakes is distributed unequally, whatever the scores mean on average. Neither concern is frivolous, and neither can be dismissed as mere technicality.",
      "A result established independently by several researchers shows that when two groups differ in their underlying rates of the outcome being predicted, no imperfect tool can satisfy both definitions at once. A calibrated score will then flag the innocent members of the higher-rate group more often; equalise those error rates, and the scores will no longer mean the same thing across groups. This is not a flaw that better engineering will remove. It is arithmetic. The intuition behind the result is easier to grasp than the proof. If one group genuinely has a higher rate of the outcome, a calibrated tool will assign its members higher scores on average, and so more of its innocent members will land above any threshold that triggers action. To prevent that, the tool must score the higher-rate group more leniently than the evidence warrants, at which point a given score no longer carries the same meaning for both groups. Something must give.",
      "The practical consequence is uncomfortable for both the builders and the critics of such systems. Builders cannot claim that their tool is simply fair, since it is fair only by the definition they happened to choose. Critics cannot simply demand fairness, since they must say which kind they want and accept the sacrifice of the other. The choice between them is a moral and political decision about whose errors a society is more willing to tolerate, and it is a decision that has too often been made silently, by whoever wrote the code."
    ],
    "questions": [
      {
        "q": "The passage is primarily concerned with showing that:",
        "o": [
          "algorithms should never be used in lending or criminal justice.",
          "fairness is a purely subjective notion.",
          "two reasonable definitions of algorithmic fairness are generally incompatible, so choosing between them is a moral and political decision.",
          "better engineering will eventually produce perfectly fair algorithms."
        ],
        "a": 2,
        "e": "Paragraph 1 says the definitions 'cannot... be satisfied at the same time', paragraph 3 says this is 'arithmetic', and paragraph 4 makes it 'a moral and political decision'. Option B is explicitly denied; option D contradicts 'not a flaw that better engineering will remove'."
      },
      {
        "q": "According to the passage, a 'calibrated' risk score is one in which:",
        "o": [
          "a given score corresponds to the same actual rate of the outcome in every group.",
          "every group is flagged as high risk at the same rate.",
          "the tool never makes errors.",
          "innocent people are never flagged."
        ],
        "a": 0,
        "e": "'Among all people rated at sixty per cent risk, about sixty per cent should actually go on to default or reoffend, whatever group they belong to.'"
      },
      {
        "q": "The impossibility result described in the passage applies when:",
        "o": [
          "the tool is perfectly accurate.",
          "the groups have identical underlying rates of the outcome.",
          "the algorithm is designed by a private company.",
          "the groups have different underlying rates of the outcome and the tool is not perfect."
        ],
        "a": 3,
        "e": "'When two groups differ in their underlying rates of the outcome being predicted, no imperfect tool can satisfy both definitions at once.' Both conditions are needed."
      },
      {
        "q": "The statement 'It is arithmetic' is intended to emphasise that the conflict between the definitions:",
        "o": [
          "can be resolved with more data.",
          "is mathematically unavoidable rather than a result of poor design or bias.",
          "is too technical for the public to understand.",
          "applies only to loan decisions."
        ],
        "a": 1,
        "e": "It comes right after 'This is not a flaw that better engineering will remove.' The point is that the trade-off is logically forced."
      },
      {
        "q": "Which of the following would the author most likely regard as the MOST responsible approach to deploying such a tool?",
        "o": [
          "Openly choosing which definition of fairness to prioritise, through a public decision about whose errors are more acceptable.",
          "Advertising the tool as fair once it satisfies calibration.",
          "Refusing to measure any error rates, to avoid controversy.",
          "Letting the engineers decide quietly, since the problem is technical."
        ],
        "a": 0,
        "e": "The author complains that the choice 'has too often been made silently, by whoever wrote the code' and calls it 'a moral and political decision'. Options B and D repeat what is criticised."
      }
    ]
  },
  {
    "id": "rc08-moral-luck",
    "genre": "Law and society",
    "title": "Punishing the outcome",
    "paras": [
      "Two drivers leave the same party having drunk the same amount. Both drive home equally carelessly. One arrives without incident; the other, through no difference in conduct, meets a child who has run into the road and kills her. In almost every legal system the second driver will be punished far more severely than the first, although the only thing that separates them is luck. The puzzle extends well beyond the road. A surgeon who performs an operation competently may lose a patient through an unforeseeable complication, while a careless colleague escapes because the patient happened to be robust. An attempted murder that fails because the gun jams is usually punished less severely than a completed one, though the would-be murderer did everything in his power. In each case the moral and legal response appears to track results that the agent did not, and could not, fully control.",
      "Philosophers call this the problem of moral luck, and it is genuinely awkward. Most of us believe that people should be blamed only for what is within their control. Yet most of us also feel, strongly, that the driver who killed someone has done something worse than the driver who did not. The law, in grading punishment by outcome, sides with the feeling against the principle. It is tempting to resolve the tension by declaring the feeling irrational. On this view the lucky driver and the unlucky driver are equally culpable, and our sense that the killer is worse is a bias we should correct. But the feeling proves remarkably resistant to argument. Even people persuaded by the principle find that they cannot regard the two drivers in the same way, and the unlucky driver himself typically feels a guilt that no philosophical reassurance removes. A theory that requires us to abandon so stable a response owes us a good reason.",
      "Defenders of the law's practice offer several justifications. Outcomes are easier to prove than intentions or risks; a death is a fact, whereas recklessness is an inference. Victims and their families have a claim to see the harm done to them acknowledged, and a sentence that ignored the death would seem to treat it as irrelevant. And the threat of severe punishment for harmful outcomes may give everyone a reason to take more care, even if it falls unevenly on those whose carelessness happens to be unlucky. Each of these reasons has limits. Proof of outcome is easier, but courts routinely punish risk without harm, as when they convict for dangerous driving that injured no one. Victims' claims to recognition are real, but they could be honoured without varying the punishment of the offender. And deterrence works through the threat that hangs over everyone's conduct, which raises the question of why that threat should be carried out so much more harshly against the person whose carelessness happened to meet a child.",
      "None of these justifications, however, actually dissolves the problem; each explains why the law might reasonably punish outcomes without showing that the unlucky driver is more blameworthy. They are reasons of evidence, of recognition and of deterrence, not reasons of desert. The law may be right to do what it does, but if so it is right for reasons that have little to do with what the two drivers deserve, and honesty requires admitting that the second driver bears a burden that the first escaped by chance."
    ],
    "questions": [
      {
        "q": "The 'problem of moral luck', as described in the passage, arises because:",
        "o": [
          "drivers who drink are rarely caught.",
          "the law treats all careless drivers identically.",
          "we believe people should be blamed only for what they control, yet we also judge those with worse outcomes more harshly.",
          "intentions can never be proved in court."
        ],
        "a": 2,
        "e": "Paragraph 2 sets the principle (blame only for what is in one's control) against the feeling (the killer has done something worse). Option B contradicts the opening, where the law punishes the drivers differently."
      },
      {
        "q": "Which of the following is NOT offered in the passage as a justification for punishing by outcome?",
        "o": [
          "Outcomes are easier to prove than risks or intentions.",
          "The unlucky driver is morally more blameworthy than the lucky one.",
          "Victims have a claim to see their harm acknowledged.",
          "Severe punishment for harmful outcomes encourages everyone to take more care."
        ],
        "a": 1,
        "e": "Options A, C and D are the evidence, recognition and deterrence reasons in paragraph 3. The author says these justifications do not show 'that the unlucky driver is more blameworthy'."
      },
      {
        "q": "The author's own position is best summarised as:",
        "o": [
          "the law should stop distinguishing between the two drivers.",
          "the feeling that outcomes matter is simply mistaken and should be ignored.",
          "moral luck is a confusion that disappears on careful analysis.",
          "the law's practice may be defensible, but not on the ground that the unlucky driver deserves more punishment."
        ],
        "a": 3,
        "e": "'The law may be right to do what it does, but if so it is right for reasons that have little to do with what the two drivers deserve.' Option C contradicts 'None of these justifications... dissolves the problem'."
      },
      {
        "q": "The word 'desert' in the final paragraph most nearly means:",
        "o": [
          "what a person morally merits.",
          "abandonment.",
          "a dry region.",
          "the punishment set by law."
        ],
        "a": 0,
        "e": "'Reasons of desert' are contrasted with reasons of evidence, recognition and deterrence, and are about what the drivers 'deserve'."
      },
      {
        "q": "The author would most likely agree that the honest course for the legal system is to:",
        "o": [
          "acknowledge that the unlucky driver carries an extra burden that chance, not greater fault, imposed.",
          "pretend that outcome-based punishment tracks blameworthiness exactly.",
          "abolish all punishment for careless driving that causes no harm.",
          "punish only intentions and never outcomes."
        ],
        "a": 0,
        "e": "'Honesty requires admitting that the second driver bears a burden that the first escaped by chance.' The author does not call for abolishing outcome-based punishment."
      }
    ]
  },
  {
    "id": "rc09-unreliable-narrator",
    "genre": "Literature",
    "title": "The narrator who cannot be trusted",
    "paras": [
      "An unreliable narrator is usually described as a storyteller who misleads us, whether out of vanity, madness or self-interest. The description is accurate but incomplete, because it locates the unreliability entirely in the narrator. In the most interesting cases, the deception succeeds only because the reader has been a willing partner in it. Critics have catalogued the varieties. Some narrators are unreliable because they are young or naive and misread what they see; some because they are mad; some because they have something to hide; and some because they have hidden it from themselves. The categories overlap, and the most memorable narrators often belong to several at once. What unites them is a gap between what the narrator says and what the attentive reader comes to understand, a gap the author opens deliberately and invites us to measure.",
      "Consider the elderly butler who narrates his own life as a record of professional dignity, and whose loyalty to a disgraced employer emerges, page by page, as something closer to complicity. Nothing he says is strictly false. He omits, he rationalises, he changes the subject at precisely the moments when a question would become painful. And readers, at first, go along with him, because his voice is courteous, his concerns are small and his account flatters a belief most of us hold: that doing one's job well is a kind of virtue that needs no further justification. Part of the craft lies in the details that do not fit. A remark the butler reports without comment, a visitor's face he describes and then hurries past, a decision he defends at greater length than it seems to need: each is a small fracture in the surface of his composure. A careless reader passes over them, but a careful one begins to feel, long before anything is said outright, that the account is being steered away from something, and the novel is built so that both readings remain available until late in the book.",
      "The revelation, when it comes, is therefore double. We discover that the narrator has misled us, but we also discover how easily we allowed it. The novel has not merely told us about self-deception; it has made us practise it, and then shown us the evidence. This is something that a narrator speaking with the author's full authority could never achieve, since such a narrator would simply tell us what to think and we would take it on trust. There is an ethical as well as an aesthetic dimension to this. Readers who discover that they accepted a comfortable account because it flattered their own values have learned something about how self-deception works in ordinary life, where no novelist arranges the clues. The pleasure of the revelation is mixed with a mild discomfort, and that discomfort is the point. A book that merely exposed a liar would let the reader feel superior; this kind of book denies the reader that comfort.",
      "The device has its risks. A writer who relies too heavily on unreliability can produce books in which nothing may be believed and nothing therefore matters, and readers learn to treat every first-person account as a puzzle to be decoded rather than a voice to be heard. The great examples avoid this because their narrators are not liars but people who cannot afford to see themselves clearly. Their unreliability is a form of character, not a trick played on the reader, and the reader's eventual understanding is a form of sympathy rather than of triumph."
    ],
    "questions": [
      {
        "q": "The author suggests that the usual description of an unreliable narrator is incomplete because it:",
        "o": [
          "ignores narrators who are deliberately dishonest.",
          "fails to recognise the reader's own part in accepting the narrator's account.",
          "applies only to novels narrated by old men.",
          "confuses unreliable narrators with authors."
        ],
        "a": 1,
        "e": "'It locates the unreliability entirely in the narrator. In the most interesting cases, the deception succeeds only because the reader has been a willing partner in it.'"
      },
      {
        "q": "According to the passage, readers initially accept the butler's account partly because:",
        "o": [
          "his account flatters a belief many readers share about the value of doing one's job well.",
          "he states many facts that can be checked.",
          "the author explicitly tells readers to trust him.",
          "he openly admits his mistakes."
        ],
        "a": 0,
        "e": "'His account flatters a belief most of us hold: that doing one's job well is a kind of virtue that needs no further justification.'"
      },
      {
        "q": "What does the author mean by saying the revelation is 'double'?",
        "o": [
          "There are two separate narrators in the novel.",
          "The novel has two endings.",
          "The butler deceives both his employer and himself.",
          "The reader learns both that the narrator misled them and how readily they colluded in being misled."
        ],
        "a": 3,
        "e": "'We discover that the narrator has misled us, but we also discover how easily we allowed it.'"
      },
      {
        "q": "The author claims that an authoritative narrator could not achieve the same effect because such a narrator would:",
        "o": [
          "be less entertaining.",
          "reveal the ending too early.",
          "tell the reader what to think, so the reader would never practise self-deception and then discover it.",
          "be unable to describe the employer."
        ],
        "a": 2,
        "e": "Paragraph 3: 'such a narrator would simply tell us what to think and we would take it on trust', whereas the unreliable narrator 'made us practise' self-deception and then exposed it."
      },
      {
        "q": "According to the final paragraph, the best uses of unreliable narration differ from weaker ones in that:",
        "o": [
          "their narrators lie more cleverly.",
          "they never reveal the truth to the reader.",
          "the narrator's unreliability grows out of character, someone unable to face himself, so the reader's final understanding is sympathetic.",
          "they are written in the third person."
        ],
        "a": 2,
        "e": "'Their narrators are not liars but people who cannot afford to see themselves clearly. Their unreliability is a form of character... the reader's eventual understanding is a form of sympathy rather than of triumph.'"
      }
    ]
  },
  {
    "id": "rc10-jevons",
    "genre": "Environment",
    "title": "The efficiency that backfires",
    "paras": [
      "In 1865 the economist William Stanley Jevons observed something that unsettled the engineers of his day. Steam engines had become dramatically more efficient in their use of coal, and yet Britain was burning more coal than ever. The improvement, Jevons argued, had not saved coal; it had made coal-powered work so much cheaper that people found countless new uses for it, and total consumption had risen. Jevons was not, in fact, arguing against efficiency. His concern was that Britain's industrial supremacy rested on coal, that the most accessible reserves would eventually be exhausted, and that improvements in engines would bring that day closer rather than postpone it. The observation that cheaper use of a resource can increase its total use was, for him, a warning about national decline. Later writers detached it from that context and turned it into a general principle about energy policy, a move that has served some arguments better than others.",
      "The paradox that bears his name is regularly invoked against energy-efficiency policies. If more efficient cars simply encourage more driving, and more efficient lighting simply encourages more lighting, then efficiency, it is said, is a trap: it promises savings and delivers growth. The argument has a satisfying contrarian sharpness, which may explain why it is repeated more often than it is examined. The same reasoning is sometimes extended to the whole economy. Money saved on fuel is not destroyed; it is spent on something else, and that something else also requires energy to produce. A household that saves on heating may take an extra holiday by air. These indirect effects are real but harder to measure, and estimates of their size vary widely. They complicate the accounting without, in most studies, overturning the conclusion that efficiency improvements produce a net saving.",
      "Examined, it turns out to depend on conditions that do not always hold. A rebound in use is real and well documented, but it is usually partial: a car that uses twenty per cent less fuel might lead its owner to drive somewhat more, offsetting part of the saving, but rarely all of it. A full Jevons effect, where consumption actually rises, is most likely when energy is a large share of the cost of an activity and when demand for that activity is highly sensitive to price, conditions that described Victorian industry better than they describe a modern household's refrigerator. Modern conditions differ in another important respect. In Jevons's time, cheaper steam power opened entire industries that had previously been impossible, so the demand it released was effectively unlimited. Many of today's efficiency gains apply to activities whose demand is already close to saturation: a household does not want its refrigerator to run colder because running it has become cheaper, nor does it light rooms that nobody is using. Where demand is saturated, efficiency translates far more directly into saving.",
      "The deeper lesson is not that efficiency fails but that it cannot be relied upon alone. Efficiency lowers the cost of using energy; whether that produces lower consumption depends on everything else that shapes demand. Where policy pairs efficiency with measures that keep the effective price of energy from falling, the savings tend to stick. Where it does not, some of them will be spent, quite rationally, on doing more."
    ],
    "questions": [
      {
        "q": "The author's main purpose is to:",
        "o": [
          "prove that energy efficiency always increases total energy use.",
          "argue that the Jevons paradox is a myth with no basis in evidence.",
          "show that the rebound effect is real but usually partial, so efficiency works best alongside measures that keep energy from becoming effectively cheaper.",
          "describe the history of the steam engine."
        ],
        "a": 2,
        "e": "Paragraph 3 says the rebound is 'real and well documented, but... usually partial', and paragraph 4 concludes that efficiency 'cannot be relied upon alone'. Option A overstates; option B contradicts 'real'."
      },
      {
        "q": "According to the passage, a full Jevons effect is MOST likely when:",
        "o": [
          "energy is a small share of an activity's cost and demand is insensitive to price.",
          "governments raise energy taxes.",
          "households buy more efficient refrigerators.",
          "energy is a large share of an activity's cost and demand is highly sensitive to price."
        ],
        "a": 3,
        "e": "Paragraph 3 states these two conditions directly and notes they fit Victorian industry better than a household refrigerator."
      },
      {
        "q": "The author suggests the contrarian argument against efficiency is repeated widely partly because:",
        "o": [
          "it has been confirmed by every study.",
          "it has an appealing sharpness, not because it has been carefully checked.",
          "engineers support it.",
          "Jevons was a famous economist."
        ],
        "a": 1,
        "e": "'The argument has a satisfying contrarian sharpness, which may explain why it is repeated more often than it is examined.'"
      },
      {
        "q": "Which of the following, if true, would best SUPPORT the author's recommendation in the final paragraph?",
        "o": [
          "Countries that improved appliance efficiency while keeping electricity prices stable through taxes saw larger lasting cuts in consumption than countries that improved efficiency alone.",
          "Steam engines became more efficient throughout the nineteenth century.",
          "Some people drive more when fuel becomes cheaper.",
          "Refrigerators today use less energy than those of fifty years ago."
        ],
        "a": 0,
        "e": "The author says savings 'tend to stick' when efficiency is paired with measures that keep the effective price from falling. Option A gives evidence of exactly that. The others are background or only show that rebound exists."
      },
      {
        "q": "The word 'rationally' in the last sentence implies that spending some efficiency savings on increased use is:",
        "o": [
          "a sensible response to the lower cost of using energy, not a failure of judgement.",
          "a sign of consumer irresponsibility.",
          "illegal under most energy policies.",
          "always harmful to the environment."
        ],
        "a": 0,
        "e": "Calling the response 'quite rationally' frames it as a reasonable reaction to cheaper energy, not as recklessness."
      }
    ]
  },
  {
    "id": "rc11-trickster",
    "genre": "Mythology and culture",
    "title": "Why every culture needs a trickster",
    "paras": [
      "Almost every mythology contains a figure who breaks the rules and is not destroyed for it. He steals fire from the gods, cheats the powerful, changes shape, tells lies that turn out to be useful, and occasionally ruins everything through sheer appetite. The coyote of North American stories, the spider who outwits the sky-god in West African tales, and the mischievous child-god who steals butter and charms an entire village are very different characters, but they share this unsettling quality: they are celebrated for behaviour that the cultures telling their stories would punish in anyone else. Anthropologists who collected these stories in the nineteenth and early twentieth centuries were often puzzled by the delight with which they were told. Missionaries in particular regarded trickster tales as evidence of moral confusion, a pantheon that could not decide whether it admired cunning or condemned it. The audiences who laughed at the stories saw no confusion at all, which suggests that the confusion lay with the observers, who expected a mythology to work like a moral code and found something stranger.",
      "One explanation treats the trickster as a safety valve. Societies with strict hierarchies, the argument runs, allow their members to enjoy, in story, the disorder they may not practise in life, and the pleasure of the trickster's transgressions drains off resentment that might otherwise threaten the order. The theory explains the laughter tricksters provoke, but it struggles to explain why so many of them are credited with founding the very order they mock. The thief of fire is also the giver of fire; the liar is often the one who teaches humans to speak. There is also a difficulty of scale. If the trickster merely released tension, one would expect him to appear most often in the most rigidly ordered societies and to fade where hierarchy was loose. The distribution of trickster stories shows no such pattern: they flourish among small egalitarian bands as vigorously as in elaborate kingdoms. Whatever work the figure does, it appears to be work that every society needs, not only those with a great deal of resentment to manage.",
      "A more persuasive account sees the trickster as a way of thinking about boundaries. Every culture depends on distinctions: sacred and profane, human and animal, gift and theft, truth and deception. These distinctions are necessary, but they are also made, and a culture that forgot they were made would mistake its arrangements for the nature of things. The trickster, who slips across every line, reminds a culture that its lines were drawn by someone and might have been drawn differently, while the stories, by returning him to the margins at the end, reaffirm that lines are needed all the same. The boundaries in question are not only social. Tricksters frequently cross the line between animal and human, appearing as a coyote one moment and a man the next, and between the living and the dead. They blur male and female, young and old, the edible and the inedible. Each crossing exposes a distinction that the culture otherwise takes for granted, and the comedy of the stories often lies in the trickster's cheerful refusal to respect categories that everyone else treats as fixed.",
      "This double function explains the trickster's peculiar status. He is neither hero nor villain, neither a model to imitate nor an enemy to defeat. He is closer to a necessary irritant, the grit that keeps a tradition from hardening into something that can no longer remember its own origins."
    ],
    "questions": [
      {
        "q": "Which of the following best describes the structure of the passage?",
        "o": [
          "A history of three mythologies followed by a comparison of their gods.",
          "A description of trickster figures, a rejected explanation, a preferred explanation, and a conclusion about the trickster's status.",
          "An argument that trickster stories should no longer be told.",
          "A list of tricksters with no attempt at explanation."
        ],
        "a": 1,
        "e": "Paragraph 1 describes the figures, paragraph 2 offers the safety-valve theory and finds it lacking, paragraph 3 gives the 'more persuasive' boundary account, and paragraph 4 concludes about his status."
      },
      {
        "q": "The author finds the 'safety valve' theory inadequate mainly because it:",
        "o": [
          "cannot explain why tricksters are funny.",
          "applies only to societies without hierarchies.",
          "cannot explain why tricksters are so often credited with founding the order they mock.",
          "relies on evidence from only one culture."
        ],
        "a": 2,
        "e": "'It struggles to explain why so many of them are credited with founding the very order they mock.' The author grants that it explains the laughter."
      },
      {
        "q": "According to the author's preferred account, the trickster reminds a culture that:",
        "o": [
          "its distinctions are unnecessary and should be abolished.",
          "the gods are not to be trusted.",
          "its distinctions are human-made and could have been otherwise, even though they remain necessary.",
          "deception is always better than honesty."
        ],
        "a": 2,
        "e": "The trickster shows 'that its lines were drawn by someone and might have been drawn differently', while the stories 'reaffirm that lines are needed all the same'."
      },
      {
        "q": "The description of the trickster as 'the grit that keeps a tradition from hardening' suggests that he:",
        "o": [
          "destroys traditions he comes into contact with.",
          "is the most admired figure in any mythology.",
          "represents the forces of nature.",
          "prevents a tradition from forgetting that its arrangements were made rather than natural."
        ],
        "a": 3,
        "e": "The tradition hardens into 'something that can no longer remember its own origins', and the trickster keeps the memory that its distinctions were made."
      },
      {
        "q": "Why does the author say the stories return the trickster 'to the margins at the end'?",
        "o": [
          "To show that the stories, while questioning boundaries, also reaffirm that boundaries are needed.",
          "To show that he is finally punished as a villain.",
          "Because the trickster is a minor character.",
          "Because audiences dislike unresolved endings."
        ],
        "a": 0,
        "e": "The sentence pairs the trickster's crossing of lines with the stories that, 'by returning him to the margins at the end, reaffirm that lines are needed all the same'. Option B contradicts 'neither hero nor villain'."
      }
    ]
  },
  {
    "id": "rc12-language-death",
    "genre": "Linguistics",
    "title": "How languages really die",
    "paras": [
      "The image most people have of a dying language is violent: a conquering power bans a tongue, punishes children for speaking it, and within a few generations it is gone. Such episodes have occurred, and their cruelty is real. But they account for a smaller share of language loss than the image suggests. Most languages that disappear do so through a series of decisions made, often lovingly, inside the family. The scale of the loss is considerable. Of the roughly seven thousand languages spoken today, linguists estimate that perhaps half may cease to be spoken by the end of this century, and many are already used only by a handful of elderly speakers. Each such language carries not only a vocabulary but distinctive ways of organising experience, along with songs, place names and stories that do not translate without loss. Understanding why languages disappear is therefore not merely an academic exercise but a condition of slowing the loss.",
      "The pattern recurs across continents. Parents who speak a minority language observe that prosperity, schooling and respect seem to belong to speakers of a dominant one. Wishing the best for their children, they speak to them in the language of opportunity. The children grow up understanding their parents' tongue but answering in the other one; their own children understand it only partly; within three generations the language survives only among the elderly, and then not at all. No law was required, and no one intended the outcome. The parents in these accounts are rarely ashamed of their language, at least at first. Many continue to use it with each other and with their own parents while speaking the dominant language to their children, reserving the old tongue for intimacy and the new one for advancement. The division seems practical, even generous. But languages that are confined to intimacy and denied any role in advancement send their own message to children, who conclude, reasonably, that the old tongue belongs to the past and the new one to their future.",
      "This account changes what revitalisation must involve. If a language was lost by force, restoring the right to speak it may be enough. If it was lost by choice, rights alone change little, because the reasons for the original choice remain. A language is passed on when parents believe their children will be better off for having it, and that belief depends on whether the language is used in places that matter: schools, workplaces, media, government offices. Efforts that treat the language as heritage, to be recorded and admired, preserve its memory while leaving untouched the calculation that led families to abandon it. The point is borne out by cases in which rights were granted and little changed. Several minority languages have enjoyed legal protection for decades, with official status, signage and the formal right to use them in court, while the proportion of children learning them at home continued to fall. Protection removed the stigma of speaking them, but it did not make them useful, and families making decisions about their children's futures responded to usefulness rather than to legal recognition.",
      "None of this makes the decline inevitable. Several languages once given up for lost have returned to daily use because communities created, deliberately, the conditions under which speaking them became an advantage rather than a sacrifice. What they did not do was ask parents to choose heritage over their children's prospects. They changed what the children's prospects were."
    ],
    "questions": [
      {
        "q": "According to the passage, most language loss occurs because:",
        "o": [
          "parents, seeking better prospects for their children, choose to raise them in a dominant language.",
          "governments ban minority languages.",
          "minority languages are too difficult for children to learn.",
          "linguists fail to record endangered languages."
        ],
        "a": 0,
        "e": "'Most languages that disappear do so through a series of decisions made, often lovingly, inside the family', with parents speaking 'the language of opportunity'."
      },
      {
        "q": "The author implies that efforts treating a language mainly as 'heritage' are insufficient because they:",
        "o": [
          "are too expensive.",
          "offend older speakers.",
          "require the language to be banned in schools.",
          "preserve the language's memory without changing the reasons families had for abandoning it."
        ],
        "a": 3,
        "e": "Such efforts 'preserve its memory while leaving untouched the calculation that led families to abandon it'."
      },
      {
        "q": "Which of the following, if true, would most WEAKEN the author's account of how languages are lost?",
        "o": [
          "Some parents speak two languages to their children.",
          "Some revived languages are now spoken in schools.",
          "In a large sample of recently extinct languages, most disappeared after laws forbade their use, while families who could choose freely kept speaking them.",
          "Older speakers often regret that their grandchildren do not speak the language."
        ],
        "a": 2,
        "e": "The author claims force accounts for 'a smaller share of language loss than the image suggests' and that family choice drives most of it. Evidence that most loss followed bans, and that free families kept the language, cuts against both claims."
      },
      {
        "q": "The final sentence, 'They changed what the children's prospects were', means that successful revitalisation:",
        "o": [
          "persuaded parents to value tradition more than opportunity.",
          "moved families to rural areas.",
          "banned the dominant language.",
          "made speaking the language genuinely advantageous, so passing it on no longer conflicted with the children's interests."
        ],
        "a": 3,
        "e": "Communities created 'the conditions under which speaking them became an advantage rather than a sacrifice' and did not 'ask parents to choose heritage over their children's prospects'."
      },
      {
        "q": "The tone of the passage towards parents who abandon a minority language is best described as:",
        "o": [
          "condemning.",
          "understanding, presenting their choices as well-intentioned.",
          "mocking.",
          "indifferent."
        ],
        "a": 1,
        "e": "The author describes decisions 'made, often lovingly', by parents 'wishing the best for their children'. That is an understanding tone."
      }
    ]
  },
  {
    "id": "rc13-maths-effectiveness",
    "genre": "Philosophy of science",
    "title": "Is mathematics unreasonably effective?",
    "paras": [
      "A celebrated essay of the last century described the success of mathematics in physics as 'unreasonable'. Structures invented by mathematicians for their own sake, with no thought of application, turned out decades later to describe the behaviour of particles and planets with uncanny precision. Why, the essay asked, should the free play of the human mind fit the world so well? The examples offered are striking. Non-Euclidean geometries, developed in the nineteenth century as an exploration of what follows if one of Euclid's assumptions is dropped, turned out to provide exactly the framework general relativity required. Complex numbers, introduced as a formal convenience for solving equations and long regarded with suspicion, became indispensable to quantum mechanics. Group theory, devised to study the symmetries of algebraic equations, came to organise the classification of elementary particles.",
      "One deflationary answer points to selection. Mathematicians have produced an enormous range of structures, most of which describe nothing physical. When physicists go looking, they pick the few that fit, and the rest are never mentioned in discussions of mathematics' effectiveness. Seen this way, the success is no more mysterious than the observation that, among thousands of keys, some open a given lock. The argument has a further strength: it reminds us that the record of applied mathematics is itself selective. Physicists have often found that the mathematics they needed did not exist and had to invent it, as Newton did with the calculus, and they have often tried mathematical frameworks that failed and were quietly abandoned. A history that remembers only the striking successes, and forgets the misfits and the improvisations, will naturally make the fit between mathematics and nature look more miraculous than it is.",
      "The selection argument is a useful corrective, but it does not explain everything. It accounts for why some mathematics fits physics; it does not account for how well it fits, nor for the striking cases in which an equation adopted to describe one phenomenon went on to predict others no one had imagined. A key that happens to open one lock is unremarkable. A key that, once cut, opens doors its maker did not know existed demands some further explanation. The most famous illustration involves an equation written to describe the electron, which predicted solutions that seemed to make no physical sense. Rather than discard them, its author took the mathematics seriously and inferred the existence of a new particle, the positron, which was detected a few years later. Cases like this suggest that the mathematics was not merely describing what physicists already knew but carrying them, apparently on its own momentum, to things they did not know.",
      "A second answer holds that mathematics was never as free as the essay assumed. Its basic notions, number, shape, symmetry, change, were abstracted from experience of the physical world, and even its most rarefied branches grew from problems that originated there. On this view, it is not surprising that a discipline which began by studying the world's patterns should continue to resemble them. Taken together, the two answers shrink the mystery considerably. Whether they dissolve it completely is a question on which thoughtful people still disagree, and the honest position is perhaps to admit that a residue of wonder survives the explanations."
    ],
    "questions": [
      {
        "q": "The 'selection' argument holds that mathematics seems effective because:",
        "o": [
          "physicists choose the few structures that fit from a very large supply, while the many that describe nothing are ignored.",
          "mathematicians design their work to fit physics.",
          "all mathematical structures describe some physical system.",
          "physics is simpler than mathematics."
        ],
        "a": 0,
        "e": "Paragraph 2: 'When physicists go looking, they pick the few that fit, and the rest are never mentioned.'"
      },
      {
        "q": "The author's assessment of the selection argument is that it:",
        "o": [
          "explains why some mathematics fits physics, but not how precisely it fits or its power to predict unforeseen phenomena.",
          "fully solves the problem.",
          "is entirely mistaken.",
          "applies only to the mathematics of planets."
        ],
        "a": 0,
        "e": "Paragraph 3: it 'accounts for why some mathematics fits physics; it does not account for how well it fits', nor for equations that predicted unimagined phenomena."
      },
      {
        "q": "In the analogy of the key, the key that 'opens doors its maker did not know existed' corresponds to:",
        "o": [
          "a mathematician who discovers new problems.",
          "a mathematical structure that later describes and predicts phenomena beyond the one it was first used for.",
          "a physical law that turns out to be false.",
          "a structure that describes nothing physical."
        ],
        "a": 1,
        "e": "It matches 'cases in which an equation adopted to describe one phenomenon went on to predict others no one had imagined'."
      },
      {
        "q": "The second answer, given in the final paragraph, challenges which assumption of the original essay?",
        "o": [
          "That physics is precise.",
          "That mathematicians are uninterested in applications.",
          "That planets obey physical laws.",
          "That mathematics is the product of the mind's free play, unconnected to the physical world."
        ],
        "a": 3,
        "e": "'Mathematics was never as free as the essay assumed. Its basic notions... were abstracted from experience of the physical world.'"
      },
      {
        "q": "The author's final position is best described as:",
        "o": [
          "the mystery has been completely dissolved by the two answers.",
          "neither answer has any value.",
          "the explanations reduce the mystery considerably, but some genuine wonder may remain.",
          "the question is meaningless and should be abandoned."
        ],
        "a": 2,
        "e": "'Taken together, the two answers shrink the mystery considerably... a residue of wonder survives the explanations.'"
      }
    ]
  },
  {
    "id": "rc14-induced-demand",
    "genre": "Urban studies",
    "title": "Why wider roads fill up",
    "paras": [
      "Few public works enjoy as much political support as a wider road. Traffic is visible, frustrating and shared, and adding a lane looks like the most direct possible remedy. Yet transport researchers have found, with remarkable consistency, that in congested cities new road capacity is largely consumed within a few years by new traffic. The phenomenon has a name, induced demand, and it is among the better-established findings in urban economics. The pattern was described as early as the 1960s, when a transport economist proposed what became known as the fundamental law of road congestion: that on major urban roads, traffic tends to rise in proportion to the capacity provided. Later studies across many cities, using decades of data, found that a ten per cent increase in road capacity was followed, within a few years, by a roughly ten per cent increase in vehicle travel. The consistency of the finding across different countries and periods is what makes it so persuasive.",
      "The mechanism is not mysterious. When a road is congested, many possible trips are not made, or are made at another time, by another route or by another means. Those suppressed trips are invisible, but they are numerous. Widen the road and the cost of driving on it, measured in time, falls; some of the suppressed trips reappear, people who had travelled at off-peak hours return to the peak, and over longer periods households and businesses relocate in ways that assume the faster journey. The road fills up not because planners misjudged the existing traffic but because the existing traffic was never the whole of the demand. The same dynamic appears in other domains where a scarce good is rationed by delay rather than by price. When a popular hospital clinic shortens its waiting list, more patients are referred to it; when a free museum extends its opening hours, attendance rises to fill them. In each case the visible queue was a symptom of a larger latent demand held in check by the cost of waiting, and reducing that cost released it.",
      "It does not follow, as some critics suggest, that adding capacity accomplishes nothing. More people are now making trips they value, and that is a benefit, not a failure. The error lies in promising that wider roads will end congestion. They will, more often, produce the same congestion carrying more vehicles. Whether that is worth the cost depends on whether the additional trips are worth more than the money, land and emissions spent to enable them, which is a question about values and priorities, not about engineering. Some cities have responded by charging for road use at congested times, which addresses the problem from the other side. A congestion charge raises the cost of a trip directly, in money rather than in time, and so discourages the least valuable trips while leaving room for those people value most. Unlike widening, which converts suppressed demand into new traffic, pricing allocates existing space more deliberately, though it raises its own questions about fairness to those least able to pay.",
      "The same logic runs in reverse. When roads have been narrowed or closed, the dire predictions of gridlock have often failed to materialise, because some trips simply disappear, shifting to other modes, times or destinations. Traffic, it turns out, behaves less like water, which must flow somewhere, than like a gas, which expands or contracts to fill the space it is given."
    ],
    "questions": [
      {
        "q": "According to the passage, new road capacity in congested cities fills up mainly because:",
        "o": [
          "lower travel times release previously suppressed trips and, over time, change where people live and work.",
          "planners consistently underestimate existing traffic.",
          "more cars are manufactured every year.",
          "drivers prefer wider roads."
        ],
        "a": 0,
        "e": "Paragraph 2 lists suppressed trips reappearing, peak-shifting and relocation, and ends: 'not because planners misjudged the existing traffic but because the existing traffic was never the whole of the demand'."
      },
      {
        "q": "The author's attitude towards critics who say that adding road capacity 'accomplishes nothing' is that they:",
        "o": [
          "are correct.",
          "overstate the case, since the extra trips made possible are themselves a real benefit.",
          "misunderstand induced demand entirely.",
          "should design better roads."
        ],
        "a": 1,
        "e": "'It does not follow... that adding capacity accomplishes nothing. More people are now making trips they value, and that is a benefit.'"
      },
      {
        "q": "The author suggests the decision to widen a road should depend on:",
        "o": [
          "whether it will completely eliminate congestion.",
          "engineering calculations alone.",
          "the number of lanes on neighbouring roads.",
          "whether the value of the additional trips outweighs the money, land and emissions they require."
        ],
        "a": 3,
        "e": "'Whether that is worth the cost depends on whether the additional trips are worth more than the money, land and emissions spent to enable them... a question about values and priorities.'"
      },
      {
        "q": "The comparison of traffic to a gas rather than water is intended to convey that traffic:",
        "o": [
          "flows from high pressure to low pressure areas.",
          "is dangerous and must be contained.",
          "expands or contracts with the road space available, rather than being a fixed quantity that must go somewhere.",
          "is invisible to planners."
        ],
        "a": 2,
        "e": "Water 'must flow somewhere' (a fixed amount), while a gas 'expands or contracts to fill the space it is given'. This matches both the widening and the narrowing cases."
      },
      {
        "q": "Which of the following observations would be most consistent with the final paragraph?",
        "o": [
          "After a central street was closed to cars, traffic on surrounding streets rose by exactly the amount the closed street used to carry.",
          "After a highway was widened, journey times fell permanently.",
          "After a road was narrowed, the city experienced permanent gridlock.",
          "After a bridge was closed for repairs, total car trips across the city fell and some commuters switched to trains or travelled at other times."
        ],
        "a": 3,
        "e": "The final paragraph says that when roads close, 'some trips simply disappear, shifting to other modes, times or destinations'. Option A is the 'water' model the author rejects, and options B and C contradict the passage."
      }
    ]
  },
  {
    "id": "rc15-fear-of-death",
    "genre": "Philosophy",
    "title": "Should we fear not existing?",
    "paras": [
      "More than two thousand years ago, Epicurus offered an argument that has irritated readers ever since. Death, he said, is nothing to us, because where death is, we are not, and where we are, death is not. Harm requires a subject who is harmed, and the dead are no longer subjects of anything. To fear death, on this view, is to fear an experience that will never be had by anyone. His follower Lucretius added a companion argument: we do not grieve over the endless stretch of time before we were born, so why should we grieve over the equally endless stretch after we die? The two are mirror images, and if the first leaves us calm, consistency demands that the second should too. The Epicureans did not offer these arguments as clever puzzles. They thought the fear of death was the root of many other miseries, driving people to superstition, to greed and to a restless pursuit of wealth and fame as defences against oblivion. Remove the fear, they believed, and a calm, modest and pleasant life would become possible. Their arguments were meant as therapy, and they should be judged partly by whether that therapy works.",
      "The arguments are elegant, and most people find them unconvincing without being able to say exactly why. The most influential reply grants that the dead feel nothing but denies that harm must be felt. A person can be harmed by being deprived of goods they would otherwise have had, even if they never learn of the loss. Someone who is secretly betrayed, or whose reputation is ruined after they leave a room, has been wronged although they experience nothing. Death, on this deprivation account, is bad not because of what it does to us but because of what it takes from us: the future of projects, relationships and experiences that would otherwise have been ours. The account also explains why some deaths seem worse than others. The death of a child strikes us as a greater loss than the death of someone very old, although both are equally dead and equally beyond experience. On the deprivation view the difference is obvious: the child loses decades of possible life, the old person only a little. Epicurus's argument, which makes every death equally nothing to the one who dies, struggles to explain this widely shared judgement.",
      "The deprivation account answers Epicurus more successfully than it answers Lucretius. If death is bad because it takes away future goods, then a later birth would seem equally bad, since it takes away goods we might have enjoyed by existing earlier. Yet almost no one regrets not having been born a century sooner. Defenders reply that the two cases are not symmetrical after all. A person born much earlier would, arguably, not have been the same person, with the same parents, upbringing and life; the self that might have existed earlier is a stranger. But the self who dies tomorrow rather than in forty years is unmistakably me, and the years I lose are years I would have lived. Not everyone finds the reply convincing. Some argue that it proves too much, since by the same reasoning a person conceived a moment earlier from the same egg and sperm might have been the same person, and would have gained a little extra life. Others suggest that our asymmetric attitudes are simply a quirk of evolution: creatures that feared future non-existence survived and reproduced, while indifference to past non-existence cost nothing. On that view the asymmetry is real as a fact about us but carries no rational authority.",
      "What the debate reveals is less a verdict on death than a fact about the shape of our concern. We care about our lives as stories that point forward, unfinished, toward things not yet done. The past before our birth contains no plans of ours to be interrupted; the future after our death contains all of them. Epicurus may be right that there is nothing it will be like to be dead. It does not follow that there is nothing to regret in the ending of a life whose author still had chapters in mind."
    ],
    "questions": [
      {
        "q": "Which of the following best expresses the central point of the passage?",
        "o": [
          "Epicurus showed conclusively that it is irrational to fear death.",
          "Although the dead experience nothing, death can still be bad because it ends a life that is oriented toward an unfinished future.",
          "The time before birth and the time after death are exactly symmetrical, so neither should be regretted.",
          "Harm is possible only when the person harmed experiences it."
        ],
        "a": 1,
        "e": "The last paragraph concludes that, even if 'there is nothing it will be like to be dead', there is still something to regret in ending a life 'whose author still had chapters in mind'. Option A overstates the author's view of Epicurus, option C is Lucretius's argument, which the author questions, and option D is the premise the deprivation account rejects."
      },
      {
        "q": "The examples of secret betrayal and a reputation ruined after someone leaves a room are used to show that:",
        "o": [
          "people should be careful about whom they trust.",
          "the dead can still feel pain.",
          "reputation matters more than experience.",
          "a person can be harmed without ever experiencing the harm."
        ],
        "a": 3,
        "e": "They support the claim that harm need not be felt: such people 'have been wronged although they experience nothing'. Option B contradicts the passage, and options A and C are not the point of the examples."
      },
      {
        "q": "According to the passage, why does the deprivation account have more difficulty with Lucretius's argument than with Epicurus's?",
        "o": [
          "Because if losing future goods makes death bad, being born later and losing earlier goods would seem equally bad, yet people do not regret it.",
          "Because Lucretius proved that the dead can feel harm.",
          "Because Lucretius's argument depends on religious belief.",
          "Because the deprivation account denies that death takes anything away."
        ],
        "a": 0,
        "e": "Paragraph 3 explains that the account seems to imply a later birth 'would seem equally bad', which clashes with the fact that 'almost no one regrets not having been born a century sooner'. Option D contradicts the account; options B and C are not stated."
      },
      {
        "q": "The defenders' reply in the third paragraph depends on the assumption that:",
        "o": [
          "the dead continue to exist in some form.",
          "every life has the same number of future goods.",
          "a person born at a very different time would probably not be the same person.",
          "people born earlier lived happier lives."
        ],
        "a": 2,
        "e": "The reply rests on the claim that 'a person born much earlier would, arguably, not have been the same person', so the earlier self 'is a stranger', while the self who dies early is clearly the same person. The other options are not part of the reply."
      },
      {
        "q": "The author's attitude toward Epicurus's argument is best described as:",
        "o": [
          "respectful of its logic but unpersuaded that it removes all grounds for regret.",
          "contemptuous of its reasoning.",
          "fully persuaded by it.",
          "indifferent to whether it is correct."
        ],
        "a": 0,
        "e": "The author calls the arguments 'elegant' and concedes 'Epicurus may be right' about death's lack of experience, but denies that this removes all regret. Options B and C are extremes the passage does not support."
      }
    ]
  },
  {
    "id": "rc16-rent-control",
    "genre": "Economics",
    "title": "The two faces of rent control",
    "paras": [
      "Few policies divide economists and the public as sharply as rent control. To tenants facing sudden increases, a cap on rents looks like elementary justice: housing is a necessity, landlords often hold the stronger hand, and a family should not lose its home because a neighbourhood became fashionable. To most economists, the same cap looks like a textbook example of a price ceiling, which predictably reduces supply, encourages neglect and leaves the people it was meant to help searching for flats that no longer come onto the market. The argument is not merely academic. Cities from New York to Berlin to Mumbai have experimented with rent controls of very different designs, some freezing rents for decades, some limiting annual increases, and some applying only to older buildings. These experiments have produced a large body of evidence, though its interpretation remains contested, partly because no two schemes are alike and partly because the effects unfold over periods long enough for many other things to change at the same time.",
      "Both views capture something real, and much of the disagreement dissolves once one distinguishes the short run from the long. In the short run the housing stock is essentially fixed; buildings cannot be conjured up or torn down in a year. A cap therefore transfers money from landlords to sitting tenants without much reducing the number of homes, and it gives those tenants a security that is worth more to them than the rupees saved. Studies of controlled tenants consistently find that they move less, stay longer in their neighbourhoods and are less likely to be displaced by rising prices. Security of tenure matters more than a simple accounting of rent saved suggests. Moving house is costly in money, time and disruption: children change schools, workers lose easy access to jobs, elderly residents lose neighbours who check on them. A tenant facing a large rent increase may be forced into all of these costs at once. By reducing the risk of sudden displacement, controls provide a kind of insurance, and insurance can be valuable even to those who never end up making a claim.",
      "The long run tells a different story. Over a decade or more, owners respond. Some convert rental flats into owner-occupied units or offices that the cap does not reach; some defer maintenance, since a higher rent cannot reward better upkeep; developers build elsewhere, or build only the categories of housing that are exempt. The supply of rental housing shrinks or grows more slowly than it otherwise would, and the shortage pushes up rents in the uncontrolled part of the market. The tenants who already hold controlled flats are protected; newcomers, who are often younger and poorer, face a scarcer and more expensive market. The effects also fall unevenly within the protected group. Because controlled tenants rarely move, flats stay with the same occupants even when their circumstances change, so that a couple whose children have grown up may remain in a large family flat while a young family crowds into a small one elsewhere. Controlled tenancies can also become prizes allocated by luck, connections or informal payments rather than by need, which further weakens the claim that the policy targets those who most require help.",
      "The policy, in other words, is less a transfer from landlords to tenants than a transfer between tenants, from those who arrive later to those who arrived first. This is why the debate is so persistent. Its benefits are concentrated, visible and immediate; its costs are dispersed, hidden and slow. A politician who introduces controls can point to families who kept their homes, while the families who never found one leave no trace in the statistics. Designers of more recent schemes have tried to keep the security without the shortage, for instance by limiting increases for sitting tenants while letting rents reset between tenancies, or by exempting new construction. Whether such compromises work depends on details that slogans on either side tend to ignore."
    ],
    "questions": [
      {
        "q": "According to the passage, much of the disagreement over rent control can be resolved by:",
        "o": [
          "abolishing all controls on rent.",
          "distinguishing the policy's short-run effects from its long-run effects.",
          "building more owner-occupied housing.",
          "proving that landlords hold the stronger bargaining position."
        ],
        "a": 1,
        "e": "Paragraph 2: 'much of the disagreement dissolves once one distinguishes the short run from the long'. The other options are not presented as the resolution."
      },
      {
        "q": "Why, according to the passage, does a rent cap not greatly reduce the number of homes in the short run?",
        "o": [
          "Because landlords are legally required to keep renting.",
          "Because tenants refuse to move out.",
          "Because the housing stock is essentially fixed over a short period.",
          "Because developers immediately build more flats."
        ],
        "a": 2,
        "e": "'In the short run the housing stock is essentially fixed; buildings cannot be conjured up or torn down in a year.' Option D contradicts the long-run account, where developers build elsewhere."
      },
      {
        "q": "The phrase 'a transfer between tenants' in the final paragraph refers to:",
        "o": [
          "benefits flowing to existing tenants at the expense of later arrivals who face a scarcer, costlier market.",
          "money paid by one tenant to another for a flat.",
          "landlords moving tenants between buildings.",
          "the government's payments to poor tenants."
        ],
        "a": 0,
        "e": "The sentence completes it: 'from those who arrive later to those who arrived first'. Paragraph 3 explains that sitting tenants are protected while newcomers face higher rents."
      },
      {
        "q": "The author suggests the debate over rent control persists mainly because:",
        "o": [
          "economists have never studied it.",
          "tenants do not value security.",
          "its benefits are visible and immediate while its costs are hidden and slow.",
          "landlords control most governments."
        ],
        "a": 2,
        "e": "'Its benefits are concentrated, visible and immediate; its costs are dispersed, hidden and slow.' The families who never found a home 'leave no trace in the statistics'."
      },
      {
        "q": "Which of the following schemes would best fit the 'more recent' designs described at the end of the passage?",
        "o": [
          "A permanent freeze on all rents in the city.",
          "Abolishing tenancy contracts altogether.",
          "A tax on tenants who stay in one flat for more than five years.",
          "A rule that limits rent rises for current tenants but lets the rent be reset when a flat changes hands, and exempts newly built buildings."
        ],
        "a": 3,
        "e": "The passage mentions 'limiting increases for sitting tenants while letting rents reset between tenancies, or by exempting new construction'. Option A is the classic control the passage criticises."
      }
    ]
  },
  {
    "id": "rc17-microbiome",
    "genre": "Science",
    "title": "The bacteria that explain everything",
    "paras": [
      "Within a single decade, the trillions of microbes living in the human gut went from a footnote in physiology textbooks to a candidate explanation for almost everything. Studies linked the composition of gut bacteria to obesity, depression, autism, arthritis, allergies and the response to cancer drugs. Supplement shelves filled with probiotic capsules, and popular books promised that the right bacteria could cure anxiety or melt away fat. The science behind the excitement was real. The leap from that science to the promises was another matter. Part of the appeal was the sheer scale of the numbers. The bacteria in a single human gut were estimated to rival the body's own cells in number and to carry far more genes than the human genome. A world so vast and so recently explored seemed capable of explaining almost anything, and every new technique for sequencing microbial DNA produced another surge of associations. To journalists and investors, each association looked like a breakthrough waiting to be monetised.",
      "Much of the early evidence was correlational. Researchers compared the gut bacteria of people with and without a condition and found differences. But a difference in bacteria can be a cause of a disease, a consequence of it, or a by-product of something else entirely. People with depression often eat differently, sleep differently and take medicines that alter their gut flora; the bacteria may reflect the illness rather than produce it. Without experiments that change the bacteria and watch what follows, a correlation cannot say which way the arrow points. The problem is compounded by the size and complexity of the data. A typical study measures hundreds of bacterial species in a modest number of people and compares them across many possible outcomes. With so many comparisons, some differences will appear significant by chance alone, and the particular bacteria implicated often change from one study to the next. When findings fail to agree on which microbes matter, that is a warning that some of them reflect noise rather than biology.",
      "Animal studies seemed to supply the missing experiments. Germ-free mice, raised without any microbes, could be given bacteria from human donors, and in some studies mice given microbes from obese donors gained more weight than mice given microbes from lean ones. These results were striking, but their translation to humans is uncertain. Germ-free mice have abnormal immune systems and guts; the dose and conditions of transfer are artificial; and an effect that is visible in an animal with no microbes at all may be negligible in a person whose gut already holds a crowded, stable community. Human trials have so far been sobering. Many probiotic supplements, when tested in properly controlled studies, have shown little effect on the conditions they are marketed to treat, and the bacteria they contain often fail to settle permanently in the gut, passing through within days of the last capsule. Transplants of microbes from lean to obese people have produced only small and temporary metabolic changes. These results do not rule out future treatments, but they suggest that the gut ecosystem is more resilient, and harder to engineer, than the early excitement implied.",
      "None of this means the microbiome is unimportant. In at least one case the causal evidence in humans is overwhelming: transplants of stool from healthy donors cure recurrent infections with a dangerous gut bacterium in a large majority of patients where antibiotics had failed. The lesson is not scepticism about the field but discipline about its claims. A science in its early stages generates far more associations than it can yet explain, and the public, the market and sometimes the researchers themselves are tempted to treat each association as a discovered cause. The microbes have earned our attention; they have not yet earned our faith."
    ],
    "questions": [
      {
        "q": "The author's main point is that:",
        "o": [
          "microbiome research is important, but many popular claims run far ahead of the causal evidence.",
          "gut bacteria have been shown to cause depression and obesity.",
          "microbiome research is a fraud promoted by supplement makers.",
          "animal studies are useless for medical research."
        ],
        "a": 0,
        "e": "The author says the science is real but warns that 'the leap from that science to the promises was another matter', and ends that the microbes 'have not yet earned our faith'. Option B overstates the evidence, option C contradicts 'none of this means the microbiome is unimportant', and option D is too extreme."
      },
      {
        "q": "According to the passage, why can't a difference in gut bacteria between depressed and non-depressed people show that the bacteria cause depression?",
        "o": [
          "Because depressed people have no gut bacteria.",
          "Because such studies are never published.",
          "Because the difference might be a result of the illness or of factors linked to it, such as diet and medication.",
          "Because bacteria cannot affect the brain under any circumstances."
        ],
        "a": 2,
        "e": "Paragraph 2: depressed people 'often eat differently, sleep differently and take medicines that alter their gut flora; the bacteria may reflect the illness rather than produce it'. Option D goes beyond the passage."
      },
      {
        "q": "Which of the following is NOT given as a reason to doubt that the germ-free mouse results apply to humans?",
        "o": [
          "Germ-free mice have abnormal immune systems and guts.",
          "The dose and conditions of the bacterial transfer are artificial.",
          "Mice prefer different foods from humans.",
          "An effect in a microbe-free animal may be negligible in a gut that already has a stable community."
        ],
        "a": 2,
        "e": "Paragraph 3 gives options A, B and D as reasons. Food preferences are not mentioned."
      },
      {
        "q": "The example of stool transplants for recurrent gut infections is used to:",
        "o": [
          "prove that all microbiome claims are true.",
          "show that strong causal evidence for a microbiome treatment does exist in at least one case.",
          "argue that antibiotics are always useless.",
          "illustrate the dangers of the supplement industry."
        ],
        "a": 1,
        "e": "It is introduced with 'In at least one case the causal evidence in humans is overwhelming', supporting 'None of this means the microbiome is unimportant'. Option A overstates and option C misreads 'where antibiotics had failed'."
      },
      {
        "q": "The final sentence, 'The microbes have earned our attention; they have not yet earned our faith', suggests that the author recommends:",
        "o": [
          "abandoning microbiome research.",
          "buying probiotic supplements.",
          "trusting animal studies over human studies.",
          "continued research combined with caution about claims not yet supported by causal evidence."
        ],
        "a": 3,
        "e": "The passage calls for 'discipline about its claims' rather than 'scepticism about the field'. Attention means study; withholding faith means caution."
      }
    ]
  },
  {
    "id": "rc18-dark-ages",
    "genre": "History",
    "title": "How dark were the Dark Ages?",
    "paras": [
      "For centuries the period between the fall of the western Roman Empire and the revival of learning in Italy was known simply as the Dark Ages. The label was coined by Renaissance scholars who saw themselves as restoring the light of classical antiquity after a thousand years of ignorance, superstition and decline. It was flattering to them, and it proved remarkably durable, surviving in textbooks and popular speech long after historians had begun to dismantle it. The phrase did more than describe; it shaped how the period was studied. For generations, historians treated the centuries after Rome mainly as a gap between two peaks, worth attention chiefly for what was lost and later recovered. Medieval texts were read as degraded copies of classical ones, medieval art as a failed attempt at classical realism, and medieval science as superstition awaiting correction. A label that began as self-praise thus became a research programme, directing attention away from what the period was doing on its own terms.",
      "The case against the label rests partly on what was achieved during the supposedly dark centuries. Monasteries copied and preserved classical texts that would otherwise have been lost; scholars in the courts of Charlemagne reformed handwriting and education; agricultural innovations such as the heavy plough and the three-field system raised yields across northern Europe; and the period produced the great cathedrals, the first universities and much of the legal machinery that later states inherited. Beyond western Europe, the same centuries saw the flourishing of learning in Baghdad, Córdoba and Constantinople, where Greek philosophy and mathematics were studied, translated and extended. Even the image of a Church hostile to learning has been heavily revised. Many of the scholars who preserved and studied classical texts were clergy, and cathedral schools and monasteries were the main institutions of education for centuries. The universities that emerged in Bologna, Paris and Oxford grew out of this world, developing methods of disputation and commentary that trained generations of lawyers, physicians and theologians. The relationship between faith and inquiry was often tense, but it was rarely the simple opposition the old label implied.",
      "Some historians, however, warn against correcting one caricature with another. In parts of the former western empire, the archaeological record after the fifth century does show a real and steep decline: smaller and cruder pottery, fewer coins, shrinking towns, a collapse in long-distance trade, and in some places even a reduction in the size of cattle. Literacy contracted sharply outside the Church. To insist that nothing was lost is to replace the Renaissance's self-serving story of darkness with an equally convenient story of continuity, more agreeable to modern sensibilities but no more faithful to the evidence. The evidence for decline is uneven across regions. Southern Gaul, Italy and Spain retained more urban life and Roman administration than Britain, where towns collapsed almost entirely within a few generations. The eastern Mediterranean, under the continuing Roman Empire centred on Constantinople, experienced its own crises but nothing like the western collapse. Any account that generalises from the worst-affected regions to the whole of the former empire, or from the most fortunate to the rest, will mislead.",
      "The better question, then, is not whether the period was dark but for whom, where and when. A peasant in post-Roman Britain around the year 550 lived in a materially poorer world than his great-grandparents had; a scholar in Baghdad around 850 lived amid one of the richest intellectual cultures the world had seen; a monk in Northumbria around 700 might be producing manuscripts of extraordinary beauty in a society with almost no towns. A single label for a thousand years and a whole continent conceals more than it reveals, whether that label is darkness or light."
    ],
    "questions": [
      {
        "q": "Which of the following best states the main idea of the passage?",
        "o": [
          "A single label for the whole period obscures real variation: the era saw genuine decline in some places and times and real achievement in others.",
          "The Dark Ages were in fact a golden age of European civilisation.",
          "Renaissance scholars accurately described the medieval period.",
          "Nothing of value was lost after the fall of Rome."
        ],
        "a": 0,
        "e": "The last paragraph asks 'for whom, where and when' and concludes that a single label 'conceals more than it reveals, whether that label is darkness or light'. Options B and D are the 'equally convenient story' the author warns against; option C contradicts paragraph 1."
      },
      {
        "q": "According to the passage, the term 'Dark Ages' was attractive to Renaissance scholars because:",
        "o": [
          "it cast them as the restorers of a learning that had been lost.",
          "it accurately reflected archaeological evidence.",
          "it was used by medieval writers themselves.",
          "it honoured the monasteries that preserved classical texts."
        ],
        "a": 0,
        "e": "They 'saw themselves as restoring the light of classical antiquity', and the label 'was flattering to them'."
      },
      {
        "q": "The details about pottery, coins and cattle in the third paragraph are offered to show that:",
        "o": [
          "medieval farmers were better than Roman ones.",
          "trade expanded after the fall of Rome.",
          "the archaeological record is unreliable.",
          "there was a real material decline in parts of the former western empire."
        ],
        "a": 3,
        "e": "The paragraph says the record 'does show a real and steep decline', and lists these details as evidence."
      },
      {
        "q": "The author's attitude toward historians who insist that nothing was lost after Rome's fall is that they:",
        "o": [
          "have finally told the true story of the period.",
          "replace one convenient caricature with another that is no more faithful to the evidence.",
          "rely too heavily on archaeological evidence.",
          "agree with the Renaissance scholars."
        ],
        "a": 1,
        "e": "Paragraph 3: this view replaces the Renaissance story 'with an equally convenient story of continuity, more agreeable to modern sensibilities but no more faithful to the evidence'."
      },
      {
        "q": "The three examples in the final paragraph (the British peasant, the Baghdad scholar and the Northumbrian monk) primarily serve to:",
        "o": [
          "prove that the Islamic world was more advanced than Europe in every respect.",
          "show that monks were the only educated people in Europe.",
          "illustrate how experience of the period varied greatly by place and time.",
          "argue that the period should be called a golden age."
        ],
        "a": 2,
        "e": "They answer the question 'for whom, where and when', showing poverty, intellectual richness and artistic achievement side by side. The other options draw conclusions the passage does not make."
      }
    ]
  },
  {
    "id": "rc19-memory",
    "genre": "Psychology",
    "title": "Memory is not a recording",
    "paras": [
      "Most people imagine memory as a kind of recording: an experience is stored somewhere in the brain and later played back, perhaps faded or incomplete but essentially faithful. The image is intuitive and almost entirely wrong. Decades of research suggest that remembering is not retrieval but reconstruction. Each time we recall an event, we assemble it anew from fragments, filling the gaps with expectations, later information and what seems plausible, and the reassembled version is then stored in place of the old one. The reconstructive view was not entirely new. Early in the twentieth century, a psychologist asked British students to read a Native American folk tale and retell it at intervals over weeks and months. With each retelling the story became shorter, more conventional and more like the kind of story the students were used to: unfamiliar details dropped out or were transformed into familiar ones. Memory, the experiment suggested, bends experience toward what we already expect, smoothing away whatever does not fit.",
      "The consequences were demonstrated in a famous series of experiments. Participants watched a film of a car accident and were then asked how fast the cars were going when they 'smashed into' or 'hit' each other. Those given the word 'smashed' estimated higher speeds, and a week later they were more likely to report having seen broken glass, although there was none in the film. A single word in a question had altered not only a judgement but the memory itself. Later studies went further, using suggestion and doctored photographs to lead some participants to recall entire childhood events, such as being lost in a shopping centre, that had never happened. Such false memories are not signs of a damaged mind. They arise from the same processes that make normal memory efficient: the brain stores the gist of events and regenerates the details as needed, drawing on knowledge of how such events usually unfold. This economy works well most of the time, because the details it supplies are usually right. It fails when the supplied details come from suggestion, from later conversations or from imagination, and the person cannot tell where a remembered detail came from.",
      "These findings matter most where memory carries the most weight. Eyewitness testimony is among the most persuasive kinds of evidence a jury can hear, and witnesses are usually sincere; they are not lying. Yet when convictions have later been overturned by DNA evidence, mistaken eyewitness identification has been the single most common factor. A witness who was uncertain at the first identification may become confident by the trial, having seen the defendant's face repeatedly in the meantime. The confidence is genuine, and it is exactly what makes the error so dangerous. Identification procedures can make matters worse. A witness shown a single suspect, or a line-up in which the suspect stands out, or one conducted by an officer who knows which person is the suspect and may give unconscious cues, is more likely to pick the wrong person. Reforms have been proposed and in some places adopted: line-ups conducted by officers who do not know the suspect, fillers who match the witness's description, and the recording of a witness's confidence at the moment of first identification, before anything can inflate it.",
      "It would be a mistake to conclude that memory is generally unreliable. For the gist of events, and for things that matter to us and are recalled under neutral conditions, memory serves reasonably well; if it did not, ordinary life would be impossible. The lesson is narrower and more useful: memory is reliable in proportion to how carefully it is protected from contamination. Procedures that record a witness's first account, avoid leading questions and treat later confidence with caution are not expressions of distrust. They are ways of respecting what memory actually is."
    ],
    "questions": [
      {
        "q": "The passage is primarily concerned with:",
        "o": [
          "proving that eyewitnesses usually lie.",
          "arguing that memory is completely unreliable.",
          "explaining that memory is reconstructive and drawing out the implications, especially for eyewitness evidence.",
          "describing how the brain stores recordings of events."
        ],
        "a": 2,
        "e": "The passage explains reconstruction (paragraphs 1–2), applies it to eyewitness testimony (paragraph 3) and draws a measured lesson (paragraph 4). Option A contradicts 'they are not lying', option B contradicts paragraph 4, and option D is the view the author rejects."
      },
      {
        "q": "In the car-accident experiment, the reports of broken glass show that:",
        "o": [
          "participants were deliberately lying about the film.",
          "the film actually contained broken glass.",
          "people remember speeds more accurately than objects.",
          "the wording of a question can change what a person later remembers seeing."
        ],
        "a": 3,
        "e": "'A single word in a question had altered not only a judgement but the memory itself.' There was no broken glass in the film."
      },
      {
        "q": "According to the passage, a witness's confidence at trial can be misleading because:",
        "o": [
          "it may have grown through repeated exposure to the defendant's face rather than from the original event.",
          "confident witnesses are usually lying.",
          "juries ignore confident witnesses.",
          "confidence always decreases over time."
        ],
        "a": 0,
        "e": "A witness 'uncertain at the first identification may become confident by the trial, having seen the defendant's face repeatedly in the meantime'."
      },
      {
        "q": "Which of the following would the author most likely recommend?",
        "o": [
          "Refusing to allow any eyewitness testimony in court.",
          "Recording a witness's first account before any suggestive questions are asked.",
          "Showing witnesses the suspect's photograph several times before trial.",
          "Relying mainly on how confident a witness appears."
        ],
        "a": 1,
        "e": "The final paragraph recommends 'procedures that record a witness's first account, avoid leading questions and treat later confidence with caution'. Option A overstates; options C and D are the practices that cause errors."
      },
      {
        "q": "The author's claim that memory 'serves reasonably well' for the gist of events functions in the passage to:",
        "o": [
          "contradict the experiments described earlier.",
          "argue that research on memory is unnecessary.",
          "show that eyewitness testimony is always accurate.",
          "prevent the reader from drawing an exaggerated conclusion from the evidence of memory's errors."
        ],
        "a": 3,
        "e": "It opens with 'It would be a mistake to conclude that memory is generally unreliable', heading off an overreaction while keeping the narrower lesson."
      }
    ]
  },
  {
    "id": "rc20-restoration",
    "genre": "Art and music",
    "title": "Whose painting is it?",
    "paras": [
      "When a great painting is restored, the public usually expects to see it as its creator intended: centuries of grime and yellowed varnish removed, the colours returned to their first brilliance. Restorers themselves are far less certain that such a return is possible, or even coherent. A painting is not a fixed object frozen at the moment of completion. Its pigments have chemically changed, its canvas has stretched and shrunk, and earlier restorers have added, removed and repainted. The 'original' that a restoration aims at is partly an inference and partly a choice. Restoration has a long and sometimes alarming history. Earlier generations of restorers routinely repainted damaged areas in their own style, added fig leaves to nudes that offended contemporary taste, and coated paintings with varnishes that later yellowed and darkened. Some of what museum visitors admire today as an old master's work is in fact the work of these later hands. Modern restorers spend much of their effort undoing the interventions of their predecessors, which should make them humble about their own.",
      "Some of the fiercest controversies have arisen precisely when restorations were most successful by their own lights. When a famous fresco ceiling was cleaned in the late twentieth century, the sombre, smoky figures that generations had admired emerged in startling pinks, greens and oranges. Supporters argued that the dark tones had been dirt and soot from candles, and that the bright colours were what the painter had actually laid down. Critics replied that the painter might have added final shading layers on top of the dry plaster, and that the cleaning had removed them along with the grime, leaving a brighter but less finished work. Science has transformed the tools available to both sides of such disputes. Infrared imaging can reveal underdrawings beneath the paint; X-rays expose earlier versions of a composition; chemical analysis can identify pigments and binding media and sometimes date them. Yet these techniques rarely settle the decisive question, which is often not what is physically present but what the artist meant to be seen. A layer of shading may be detectable, but whether it was the painter's final intention or a later addition can remain a matter of argument.",
      "Behind such disputes lies a deeper disagreement about what a restoration should serve. One view treats the artist's intention as the standard, so that everything added later, including the patina of age, is an accretion to be stripped away. Another treats the painting's history as part of its identity: the cracks, the darkening and even old repairs record how the work has lived and been loved, and to remove them is to erase evidence. A third, now widely followed, tries to sidestep the choice by insisting that every intervention be reversible and documented, so that future restorers, with better knowledge, can undo what today's restorers get wrong. The patina view has deep roots. Some nineteenth-century critics argued that old buildings and objects should be maintained but never restored, because restoration was a kind of lie that destroyed the authentic marks of time and replaced them with a modern imitation of the past. Their position seemed extreme to many, but it influenced the conservation of buildings and monuments, where the aim is often to stabilise what survives rather than to recreate what has been lost.",
      "Reversibility is a wise principle, but it does not dissolve the dilemma. Cleaning cannot be undone: a layer that has been dissolved does not return. And every decision about how far to go embodies a judgement about which version of the painting matters. The honest restorer is therefore not a technician returning an object to an objective original state, but an interpreter, making choices that are informed by science yet shaped by taste. Visitors who stand before a restored masterpiece are seeing not simply the painter's work but a conversation between the painter and every person who has since taken responsibility for it."
    ],
    "questions": [
      {
        "q": "The central claim of the passage is that:",
        "o": [
          "all restorations damage paintings and should be stopped.",
          "restoring a painting involves interpretation and choice rather than a simple return to an objective original.",
          "the bright colours revealed by cleaning are always the artist's true intention.",
          "paintings do not change over time."
        ],
        "a": 1,
        "e": "The final paragraph calls the restorer 'an interpreter, making choices that are informed by science yet shaped by taste'. Option A is too extreme, option C takes one side of a dispute the author leaves open, and option D contradicts paragraph 1."
      },
      {
        "q": "In the fresco controversy, the critics' objection was that:",
        "o": [
          "the cleaning may have removed final shading the painter added on top of the dry plaster, along with the dirt.",
          "the colours revealed were painted by later restorers.",
          "the fresco should never have been cleaned because it was too old.",
          "candle soot had protected the paint from damage."
        ],
        "a": 0,
        "e": "Critics argued 'the painter might have added final shading layers on top of the dry plaster, and that the cleaning had removed them along with the grime'."
      },
      {
        "q": "Which view of restoration treats cracks, darkening and old repairs as worth preserving?",
        "o": [
          "The view that a painting's history is part of its identity.",
          "The view that the artist's intention is the only standard.",
          "The view that every intervention must be reversible.",
          "The view that paintings should be repainted in brighter colours."
        ],
        "a": 0,
        "e": "The second view says these features 'record how the work has lived and been loved, and to remove them is to erase evidence'. The intention-based view strips them away."
      },
      {
        "q": "According to the author, the principle of reversibility does not fully solve the restorer's dilemma because:",
        "o": [
          "no restorer follows the principle.",
          "documentation of restorations is usually lost.",
          "cleaning cannot be undone, and each decision still reflects a judgement about which version of the painting matters.",
          "future restorers will have less knowledge than today's."
        ],
        "a": 2,
        "e": "'Cleaning cannot be undone... And every decision about how far to go embodies a judgement about which version of the painting matters.' Option D contradicts 'future restorers, with better knowledge'."
      },
      {
        "q": "The description of a restored masterpiece as 'a conversation between the painter and every person who has since taken responsibility for it' implies that:",
        "o": [
          "restorers should sign their names on the paintings they restore.",
          "paintings should only be viewed in their original locations.",
          "the painter's work has been completely lost.",
          "what viewers see reflects the choices of later custodians as well as the original artist."
        ],
        "a": 3,
        "e": "The phrase stresses that later restorers' decisions shape what we see, alongside the painter's work. Option C overstates."
      }
    ]
  },
  {
    "id": "rc21-encryption",
    "genre": "Technology and ethics",
    "title": "A door only the good can open",
    "paras": [
      "Every few years, after a terrorist attack or a crime involving a locked phone, governments renew a familiar demand. Technology companies, they argue, must provide a way for police to read encrypted messages when a court authorises it. Nobody wants criminals to communicate beyond the reach of the law, and a warrant is a long-established safeguard. Why should a digital lock be treated differently from a physical one, which police can break open with the right authority? The debate is older than smartphones. In the 1990s the United States government proposed a chip that would encrypt telephone calls while holding a copy of each key in government escrow, available to investigators with a warrant. The scheme collapsed after researchers found a flaw that let users bypass the escrow mechanism, and after industry and civil-liberties groups objected. The episode is often cited by cryptographers as an early demonstration that exceptional access is harder to build than it sounds.",
      "Cryptographers answer that the analogy is misleading. A physical lock can be broken only by someone who is physically present, and breaking one does not weaken every other lock of the same model. A mechanism that lets authorised investigators decrypt messages, usually called exceptional access, is different in kind. It requires keys or procedures that can unlock anyone's communications, and those keys must be stored, protected and used by people. The history of security is a history of such secrets leaking, being stolen or being abused by insiders, and a key that opens millions of conversations would be among the most valuable targets in the world. Proposals to limit the danger by splitting keys among several parties, or by requiring multiple approvals before a key can be used, reduce some risks while adding others. Every additional party is another organisation that must be trusted, protected and audited, and another point where an error or a bribe can open the system. And because investigators will want access quickly, especially in emergencies, the procedures for using the key cannot be so cumbersome that they are rarely used, which limits how strongly they can be protected.",
      "The difficulty is not merely that a backdoor might fall into the wrong hands; it is that a system designed to be opened is harder to make secure at all. Modern encryption gains its strength from simplicity: the fewer the moving parts, the fewer the places where an error can hide. Exceptional access adds complexity, new code, new channels and new people, at exactly the point where complexity is most dangerous. There is also the question of jurisdiction. A mechanism built for one democratic government will be demanded by every government in whose markets the company operates, including those that use surveillance against journalists and dissidents. There is also the problem of determined criminals. Strong encryption software is freely available and can be written by any competent programmer, so serious criminal organisations could simply use tools without backdoors. A mandate that applied to mainstream services might therefore weaken the security of ordinary users, who rely on those services, while doing relatively little to hamper the most sophisticated targets, who would move to alternatives that law enforcement cannot reach.",
      "Defenders of exceptional access reply that absolute security is a fantasy, that companies already hold keys to many services, and that a society cannot accept spaces where serious crimes are invisible by design. These are serious points, and they deserve better than slogans. But they do not show that a secure backdoor is possible; they show only that its absence has costs. The honest form of the debate is therefore not a choice between safety and privacy, but a choice between two kinds of risk: the risk of crimes that strong encryption helps to hide, and the risk of the breaches, abuses and authoritarian uses that weakened encryption would invite."
    ],
    "questions": [
      {
        "q": "The author's main purpose in the passage is to:",
        "o": [
          "show that governments should never investigate encrypted communications.",
          "argue that the debate over exceptional access is really a choice between two kinds of risk, and explain why secure backdoors are so difficult.",
          "prove that encryption is used mainly by criminals.",
          "explain how physical locks are designed."
        ],
        "a": 1,
        "e": "The last paragraph reframes the debate as 'a choice between two kinds of risk', and paragraphs 2 and 3 explain the technical difficulties. Option A goes further than the author, who calls the defenders' points 'serious'."
      },
      {
        "q": "According to the passage, the analogy between digital and physical locks fails because:",
        "o": [
          "exceptional access requires keys that can unlock anyone's communications, unlike breaking one physical lock.",
          "physical locks are easier to break than encryption.",
          "courts do not issue warrants for physical searches.",
          "digital locks are used only by technology companies."
        ],
        "a": 0,
        "e": "Paragraph 2: breaking a physical lock 'does not weaken every other lock', whereas exceptional access 'requires keys or procedures that can unlock anyone's communications'."
      },
      {
        "q": "Why does the author say that 'simplicity' matters in the third paragraph?",
        "o": [
          "Because simple systems are cheaper to sell.",
          "Because encryption is stronger when there are fewer places for errors to hide, and backdoors add complexity.",
          "Because governments prefer simple laws.",
          "Because users cannot understand complex software."
        ],
        "a": 1,
        "e": "'Modern encryption gains its strength from simplicity: the fewer the moving parts, the fewer the places where an error can hide. Exceptional access adds complexity.'"
      },
      {
        "q": "The point about jurisdiction suggests that:",
        "o": [
          "only democratic governments can afford encryption.",
          "companies should operate in only one country.",
          "courts in different countries always agree.",
          "a mechanism built for one democratic government would likely be demanded by other governments, including repressive ones."
        ],
        "a": 3,
        "e": "The mechanism 'will be demanded by every government in whose markets the company operates, including those that use surveillance against journalists and dissidents'."
      },
      {
        "q": "How does the author respond to the defenders of exceptional access?",
        "o": [
          "By dismissing their arguments as slogans.",
          "By agreeing that backdoors should be built immediately.",
          "By granting that their points are serious but arguing that they show only that strong encryption has costs, not that a secure backdoor is possible.",
          "By claiming that absolute security has already been achieved."
        ],
        "a": 2,
        "e": "'These are serious points... But they do not show that a secure backdoor is possible; they show only that its absence has costs.' Option A contradicts 'they deserve better than slogans'."
      }
    ]
  },
  {
    "id": "rc22-precedent",
    "genre": "Law and society",
    "title": "Why courts follow their own mistakes",
    "paras": [
      "In legal systems descended from English common law, courts are expected to follow earlier decisions on the same question, a doctrine known as precedent. The rule produces a puzzle that troubles law students in their first term: if a court believes an earlier decision was wrong, why should it follow it? Surely justice requires deciding each case correctly rather than repeating an error simply because someone made it first. The doctrine has a Latin name, stare decisis, meaning roughly 'to stand by things decided'. Its strength varies between legal systems and between courts. Lower courts are usually bound by the decisions of higher courts in their own hierarchy, while the highest courts may treat their own earlier decisions as strongly persuasive but not absolutely binding. Systems in the civil-law tradition of continental Europe give precedent a less formal role, though in practice their judges also pay close attention to earlier rulings.",
      "The defence of precedent begins with what law is for. People arrange their lives, sign contracts, buy property and run businesses on the basis of what they understand the law to be. If every judge were free to reach a fresh view on every question, the law would become unpredictable, and unpredictability is itself a kind of injustice: it punishes those who relied in good faith on yesterday's rule. Precedent also constrains judges, who might otherwise decide cases according to their personal preferences, and it promises that like cases will be treated alike, which is among the oldest ideas of what fairness means. There is also an argument from humility. A judge who believes an earlier decision was wrong might be mistaken; the earlier court may have considered arguments that now seem weak but were then persuasive for good reasons, or may have understood the practical consequences better. Requiring judges to follow precedent unless the case for change is strong guards against the possibility that today's confident view is simply the error of a different generation, and it spreads the authority of the law across many judges over time rather than concentrating it in the opinions of a few.",
      "None of this makes precedent absolute. Higher courts can and do overrule earlier decisions, and the reasons they give are revealing. A precedent is more easily abandoned when it has proved unworkable in practice, when the facts or social conditions on which it rested have changed, or when it conflicts with other parts of the law that have developed since. It is more firmly protected when people have built expectations around it, especially in property and commercial law, where the cost of unsettling arrangements is high. Courts thus weigh the injustice of an error against the injustice of disrupting reliance, and the balance shifts with the kind of question involved. The method of distinguishing gives courts further flexibility. Rather than overruling a precedent, a court may decide that the case before it differs in some relevant respect, so that the earlier rule does not apply. Skilful distinguishing allows the law to develop gradually, confining a doubtful precedent to its facts without formally rejecting it. Critics complain that excessive distinguishing can make the law obscure, since a rule that is never overruled but never applied in practice offers little guidance to anyone trying to predict the outcome of a case.",
      "The doctrine is best understood not as a claim that the past is always right but as a claim about who should bear the burden of change. A court that departs from precedent must explain why the error is serious enough to justify the disruption; a court that follows it need not defend the original reasoning. This burden protects stability, but it can also shelter injustice for decades, as the long survival of decisions upholding discrimination shows. The challenge for any legal system is to keep the burden heavy enough to make the law dependable and light enough to let it correct itself."
    ],
    "questions": [
      {
        "q": "The passage is mainly concerned with:",
        "o": [
          "arguing that courts should never overrule earlier decisions.",
          "criticising English common law as unjust.",
          "describing how judges are appointed.",
          "explaining why courts follow precedent even when it may be wrong, and when they depart from it."
        ],
        "a": 3,
        "e": "The passage sets up the puzzle, gives the defence (paragraph 2), explains when precedent yields (paragraph 3) and states the underlying principle (paragraph 4). Option A contradicts 'None of this makes precedent absolute'."
      },
      {
        "q": "According to the passage, unpredictability in the law is 'a kind of injustice' because it:",
        "o": [
          "makes lawyers' work more expensive.",
          "penalises people who relied in good faith on the rule as it previously stood.",
          "allows judges to be lazy.",
          "favours the government over citizens."
        ],
        "a": 1,
        "e": "'Unpredictability is itself a kind of injustice: it punishes those who relied in good faith on yesterday's rule.'"
      },
      {
        "q": "Which of the following would most likely make a court MORE willing to overrule a precedent?",
        "o": [
          "The precedent has proved unworkable and the social conditions it assumed have changed.",
          "Many property owners have arranged their affairs in reliance on it.",
          "It concerns a long-established rule of commercial law.",
          "The current judges did not personally write it."
        ],
        "a": 0,
        "e": "Paragraph 3 lists unworkability and changed conditions as reasons to abandon a precedent. Options B and C describe cases where precedent is 'more firmly protected', and option D is no reason at all."
      },
      {
        "q": "The phrase 'who should bear the burden of change' implies that:",
        "o": [
          "the losing party must pay the court's costs.",
          "a court departing from precedent must justify the change, while a court following it need not defend the original reasoning.",
          "Parliament alone should change the law.",
          "precedents become binding only after many years."
        ],
        "a": 1,
        "e": "The author explains: 'A court that departs from precedent must explain why the error is serious enough to justify the disruption; a court that follows it need not defend the original reasoning.'"
      },
      {
        "q": "The author's reference to 'decisions upholding discrimination' serves to:",
        "o": [
          "prove that precedent should be abolished.",
          "show that courts never correct their mistakes.",
          "acknowledge that the stability precedent provides can also preserve injustice for a long time.",
          "illustrate the advantages of commercial law."
        ],
        "a": 2,
        "e": "It illustrates that the burden 'can also shelter injustice for decades'. The author still sees value in precedent, so option A overstates, and option B contradicts the point that courts do overrule."
      }
    ]
  },
  {
    "id": "rc23-translation",
    "genre": "Literature",
    "title": "The translator's impossible loyalty",
    "paras": [
      "An old Italian pun calls the translator a traitor, and every translator knows the feeling. Languages do not divide the world in the same places. A word in one may have no equivalent in another, or an equivalent that carries the wrong associations; a rhyme or a rhythm that is the soul of a line may be impossible to reproduce; a joke may depend on a double meaning that exists in only one tongue. To translate is to make choices among losses, and every choice is a kind of betrayal of something. These difficulties are not confined to poetry. Legal translators must render terms whose meaning depends on an entire legal system, such as a concept of property or of fault that has no exact counterpart elsewhere. Translators of philosophy struggle with words that carry centuries of technical debate in one language and none in another. Even everyday conversation resists exact translation, because forms of politeness, ways of addressing elders and degrees of directness differ so widely between cultures that a literal rendering can sound rude or absurdly formal.",
      "For a long time the debate was framed as a choice between two loyalties. A literal translation stays close to the words of the original, preserving its structure and its strangeness at the cost of sounding awkward in the new language. A free translation aims to produce the effect the original had on its first readers, rewriting freely so that the result reads as naturally as if it had been composed in the target language. The first is faithful to the text and unfaithful to its effect; the second is faithful to the effect and unfaithful to the text. Each approach has its famous defenders and its notorious failures. Literal translations of classical poetry have sometimes been praised for revealing the shape of the original thought, but they have also produced texts no one wants to read. Free translations have brought foreign works to wide audiences, yet some of the most popular have later been criticised for imposing the translator's own taste on the original, removing passages thought too strange or too offensive for readers at home, and in effect writing a different book under the author's name.",
      "More recent thinking has questioned whether the opposition is as stark as it appears. The 'effect' of a work on its first readers is not a single thing that can be measured and reproduced: a poem that sounded fresh in its own century may have sounded archaic, provocative or simply familiar to different readers. Meanwhile, a translation that smooths away every trace of foreignness risks a quieter betrayal, presenting another culture's work as if it were our own and hiding the very differences a reader might want to encounter. Some translators now argue that a degree of strangeness should be kept deliberately, as a reminder that the reader is crossing a border. The debate also has a political dimension. Translation has historically flowed most heavily from a few dominant languages into many others, so readers of major languages encounter relatively few works from smaller ones, and those few are often heavily domesticated. Critics argue that making foreign works sound entirely familiar reinforces the assumption that the dominant culture is the norm. Translators who preserve some strangeness, in this view, are not merely making an aesthetic choice; they are resisting a habit of treating other cultures as versions of one's own.",
      "What emerges is not a rule but a recognition that translation is a form of interpretation, like criticism or performance. Two translations of the same novel can differ as two performances of the same symphony do, each revealing aspects of the work that the other conceals. The proliferation of translations of great books is therefore not a sign that translators keep failing, but a sign that the originals are inexhaustible. The translator's betrayal, if it is one, is also an act of hospitality, offering a work a second life in a language that its author never spoke."
    ],
    "questions": [
      {
        "q": "Which of the following best captures the author's view of translation?",
        "o": [
          "A literal translation is always superior to a free one.",
          "Translation is a form of interpretation in which losses are unavoidable, and multiple translations reveal different aspects of a work.",
          "A good translation reproduces the original's effect exactly.",
          "Translation is impossible and should not be attempted."
        ],
        "a": 1,
        "e": "The last paragraph calls translation 'a form of interpretation' and says many translations show that originals are 'inexhaustible'. Option A takes a side the author does not, option C is questioned in paragraph 3, and option D contradicts the 'act of hospitality' framing."
      },
      {
        "q": "According to the passage, a free translation is:",
        "o": [
          "faithful to the original's words but awkward in the new language.",
          "a word-for-word copy of the original.",
          "a translation that keeps the original's strangeness.",
          "faithful to the original's effect but unfaithful to its exact words."
        ],
        "a": 3,
        "e": "'The second is faithful to the effect and unfaithful to the text.' Option A describes literal translation."
      },
      {
        "q": "The author questions the idea of reproducing the 'effect' of a work on its first readers because:",
        "o": [
          "first readers left no records of their reactions.",
          "translators cannot read the original language.",
          "that effect was not a single, measurable thing, since different readers responded differently.",
          "the effect of a work never changes over time."
        ],
        "a": 2,
        "e": "'The effect of a work on its first readers is not a single thing that can be measured and reproduced', since it may have struck different readers in different ways."
      },
      {
        "q": "The 'quieter betrayal' mentioned in the third paragraph refers to:",
        "o": [
          "removing all foreignness so that another culture's work seems like our own, hiding real differences.",
          "translating a work too literally.",
          "adding the translator's own name to the book.",
          "refusing to translate jokes."
        ],
        "a": 0,
        "e": "A translation that 'smooths away every trace of foreignness' risks 'presenting another culture's work as if it were our own and hiding the very differences a reader might want to encounter'."
      },
      {
        "q": "The comparison between translations and performances of a symphony suggests that:",
        "o": [
          "translations should be read aloud.",
          "only one translation of a work can be correct.",
          "different translations can each bring out aspects of the original that others miss.",
          "music is easier to translate than literature."
        ],
        "a": 2,
        "e": "Two translations 'can differ as two performances of the same symphony do, each revealing aspects of the work that the other conceals'. Option B contradicts this."
      }
    ]
  },
  {
    "id": "rc24-offsets",
    "genre": "Environment",
    "title": "Paying someone else to be green",
    "paras": [
      "Carbon offsets promise an appealingly simple bargain. An airline passenger, a company or a whole country that cannot yet avoid emitting greenhouse gases pays someone else to reduce emissions, or to remove carbon from the air, by an equivalent amount. A tonne emitted here is balanced by a tonne avoided there, and the buyer can claim to be carbon neutral. Markets for such offsets have grown into a multi-billion-dollar industry, and many corporate promises of net zero depend heavily on them. Offsets come in several forms. Some pay for projects that avoid emissions, such as building renewable energy instead of coal plants or distributing cleaner cooking stoves. Others pay to protect forests that might otherwise be cut, on the grounds that standing trees keep carbon out of the atmosphere. A smaller and more expensive category pays for removing carbon that has already been emitted, through new forests or through technologies that capture carbon from the air and store it underground. These categories differ greatly in how easily their benefits can be verified.",
      "The bargain works only if the reduction being paid for is real, and real in a specific sense. The central requirement is additionality: the reduction must be one that would not have happened without the payment. If a forest that was never going to be cut is 'protected' and sold as an offset, nothing has been gained; the buyer's emissions remain in the atmosphere, balanced by a saving that was never in danger. Investigations of large offset programmes have repeatedly found projects of this kind, with credits issued for forests under no real threat or for wind farms that were already profitable and would have been built anyway. Additionality matters because offsets are used to justify emissions that actually occur. When a company burns a tonne of fuel, that tonne is unquestionably in the atmosphere; the offset claims that a tonne has been kept out elsewhere. If the claimed saving is not real, the company's reported neutrality is a fiction, and the overall effect of the offset market may be to increase emissions by giving buyers a reason to delay cutting their own. A weak offset is therefore not merely useless but potentially harmful.",
      "Additionality is hard to verify because it requires comparing what happened with a counterfactual, a world in which the project was not funded, that can never be observed. Project developers, who are paid by the tonne, have every incentive to imagine a gloomy counterfactual in which the forest would have been levelled and the coal plant built. Certifiers are often paid by the same developers. Further problems compound the first: permanence, since a protected forest may later burn or be cleared, releasing its carbon; and leakage, since protecting one patch of forest may simply push logging to the next valley. Permanence is especially troubling for forest offsets because carbon emitted by burning fossil fuels stays in the atmosphere for centuries, whereas a forest may survive only decades. Some programmes try to address this with buffer pools, holding back a share of credits as insurance against losses from fire or disease. But recent wildfires have burned through forests that had been sold as offsets, and analysts have questioned whether the buffers are large enough, given that a warming climate itself makes fires more frequent and severe.",
      "None of this implies that every offset is worthless or that paying to cut emissions elsewhere is wrong in principle. Some projects, especially those that destroy powerful industrial gases or capture methane from landfills, are measurable and plainly additional. The danger lies in using offsets as a substitute for reducing one's own emissions rather than as a supplement to it. A company that keeps burning fuel at the same rate while buying cheap credits of doubtful quality has changed its accounts, not the atmosphere. The more honest claim, increasingly urged by critics, is not neutrality but contribution: 'we are cutting what we can and paying to support reductions elsewhere', with no pretence that the two cancel exactly."
    ],
    "questions": [
      {
        "q": "The author's central concern about carbon offsets is that:",
        "o": [
          "offsets are always fraudulent and should be banned.",
          "offset markets are too small to matter.",
          "many offsets may not represent real additional reductions, so relying on them in place of cutting one's own emissions can change accounts rather than the atmosphere.",
          "airlines are the only buyers of offsets."
        ],
        "a": 2,
        "e": "The author doubts the additionality of many offsets and warns against using them 'as a substitute for reducing one's own emissions'. Option A contradicts 'None of this implies that every offset is worthless'."
      },
      {
        "q": "According to the passage, 'additionality' means that:",
        "o": [
          "the emission reduction would not have happened without the payment.",
          "the project adds new trees to a forest.",
          "the buyer pays an additional fee to certifiers.",
          "the reduction is larger than the buyer's emissions."
        ],
        "a": 0,
        "e": "'The reduction must be one that would not have happened without the payment.'"
      },
      {
        "q": "Why, according to the passage, is additionality difficult to verify?",
        "o": [
          "It requires comparison with an unobservable counterfactual, and those who estimate it have incentives to exaggerate.",
          "Forests are too large to measure.",
          "Governments refuse to share data.",
          "Carbon dioxide cannot be measured accurately."
        ],
        "a": 0,
        "e": "The counterfactual 'can never be observed', developers 'have every incentive to imagine a gloomy counterfactual', and certifiers are often paid by the same developers."
      },
      {
        "q": "Which of the following is an example of 'leakage' as the passage uses the term?",
        "o": [
          "A protected forest is destroyed by fire years later.",
          "Logging stopped in a protected forest moves to an unprotected forest nearby.",
          "A certifier is paid by the project developer.",
          "A wind farm would have been built without offset money."
        ],
        "a": 1,
        "e": "Leakage is when 'protecting one patch of forest may simply push logging to the next valley'. Option A is a permanence problem, option C a conflict of interest, and option D an additionality failure."
      },
      {
        "q": "The 'more honest claim' recommended at the end of the passage differs from a claim of carbon neutrality in that it:",
        "o": [
          "promises to stop all emissions immediately.",
          "rejects the idea of paying for reductions elsewhere.",
          "relies only on forest-protection projects.",
          "presents offsets as support for reductions elsewhere rather than as exactly cancelling one's own emissions."
        ],
        "a": 3,
        "e": "The claim is 'contribution', 'with no pretence that the two cancel exactly'. It still involves paying for reductions elsewhere, so option B is wrong."
      }
    ]
  },
  {
    "id": "rc25-gift",
    "genre": "Mythology and culture",
    "title": "There is no free gift",
    "paras": [
      "We like to think of a gift as the opposite of a transaction. A sale is calculated and impersonal; a gift is spontaneous, generous and free of obligation. A century ago, the anthropologist Marcel Mauss argued that this picture was almost exactly backwards. Surveying gift practices from Polynesia to the Pacific Northwest, he concluded that gifts in most societies create powerful obligations: to give, to receive and, above all, to return. A gift that cannot be reciprocated is not a kindness but a burden, and sometimes a humiliation. Mauss drew on a wide range of reports from anthropologists and travellers, including accounts of the kula ring of the western Pacific, in which shell necklaces and armbands circulated in opposite directions around a ring of islands. The objects had little practical use and were never meant to be kept; their value lay in being passed on, and in the relationships and reputations built along the route. Holding an object too long earned a person a reputation for meanness, which could cost far more than the object was worth.",
      "The most dramatic examples came from feasts in which chiefs competed to give away, or even destroy, enormous quantities of goods. These displays were not acts of indifference to wealth but strategies for converting it into prestige and authority. The recipient who could not match the gift lost standing, and the giver who out-gave his rivals rose above them. Generosity, in such systems, was a form of power, and the line between a gift and a challenge was thin. Such systems also distribute wealth in ways that markets do not. In some societies, a person who accumulates goods is expected to share them, and the pressure to give can level differences that would otherwise grow. The successful hunter shares his catch, and in return receives a share when others succeed. What looks like generosity is also insurance: in an uncertain environment, a network of obligations protects each household against bad luck in a way that individual saving could not.",
      "The same logic, Mauss suggested, survives in societies that think of themselves as governed by markets. People keep mental accounts of dinner invitations owed and favours returned; a wedding present is calibrated to the relationship and to what was once received; a colleague who never buys a round soon finds himself excluded. Even charity, the gift that expects no return, is shadowed by the question of what the recipient owes in gratitude, deference or good behaviour, which is one reason why being an object of charity can feel diminishing. The pure gift, freely given and creating no tie, turns out to be extraordinarily rare. Modern institutions often try to separate gifts from their obligations, sometimes for good reasons. Many organisations forbid officials from accepting gifts precisely because gifts create a sense of obligation that can shade into corruption. A gift to a doctor from a drug company, or to a judge from a litigant, is suspect not because it is a bribe in the crude sense but because it creates the very feeling of indebtedness that Mauss described, a feeling that may influence judgement without the recipient being aware of it.",
      "Mauss did not conclude that gifts are disguised self-interest. His point was rather that the obligation to return is what makes gifts socially productive. Debts that are never quite settled keep people bound to one another; a relationship in which every account is closed at once, as in a cash sale, leaves the parties free to walk away as strangers. The open ledger of gifts is a way of saying that the relationship will continue. What looks, from a narrowly economic angle, like inefficiency is in fact the point: the gift economy trades in ties, and its currency is the very obligation that the ideal of the free gift wishes away."
    ],
    "questions": [
      {
        "q": "The main idea of the passage is that:",
        "o": [
          "gifts are simply disguised forms of self-interest.",
          "market societies have abolished the obligation to return gifts.",
          "gifts create obligations to return, and these obligations are what bind people into continuing relationships.",
          "chiefs in traditional societies were wasteful with their wealth."
        ],
        "a": 2,
        "e": "The final paragraph explains that 'the obligation to return is what makes gifts socially productive' and keeps people 'bound to one another'. Option A is explicitly rejected ('Mauss did not conclude that gifts are disguised self-interest'), and option B contradicts paragraph 3."
      },
      {
        "q": "According to the passage, the competitive feasts in which chiefs gave away or destroyed goods were:",
        "o": [
          "signs that the chiefs did not value wealth.",
          "strategies for converting wealth into prestige and power.",
          "religious rituals with no social meaning.",
          "ways of paying taxes to rival chiefs."
        ],
        "a": 1,
        "e": "'These displays were not acts of indifference to wealth but strategies for converting it into prestige and authority.'"
      },
      {
        "q": "The examples of dinner invitations, wedding presents and buying rounds are used to show that:",
        "o": [
          "the logic of reciprocal obligation persists in market-based societies.",
          "people in modern societies are less generous than in the past.",
          "most social events involve the exchange of money.",
          "only traditional societies keep track of favours."
        ],
        "a": 0,
        "e": "Paragraph 3 begins 'The same logic, Mauss suggested, survives in societies that think of themselves as governed by markets.' Option D contradicts the examples."
      },
      {
        "q": "According to the passage, why can being an object of charity feel diminishing?",
        "o": [
          "Because charity is always given in public.",
          "Because charitable gifts are usually small.",
          "Because the recipient may be felt to owe gratitude, deference or good behaviour in return.",
          "Because the giver expects to be repaid in money."
        ],
        "a": 2,
        "e": "Even charity 'is shadowed by the question of what the recipient owes in gratitude, deference or good behaviour, which is one reason why being an object of charity can feel diminishing'."
      },
      {
        "q": "The contrast between gift relationships and a cash sale in the final paragraph suggests that a cash sale:",
        "o": [
          "creates stronger relationships than gifts do.",
          "is a more generous form of exchange.",
          "is impossible in traditional societies.",
          "settles every account at once, leaving the parties free of any continuing tie."
        ],
        "a": 3,
        "e": "In a cash sale 'every account is closed at once', which 'leaves the parties free to walk away as strangers', unlike the open ledger of gifts."
      }
    ]
  },
  {
    "id": "rc26-prescriptivism",
    "genre": "Linguistics",
    "title": "Who decides what is correct?",
    "paras": [
      "Few things provoke readers' letters as reliably as a misused word. When people use 'literally' to mean 'figuratively', as in 'I literally died of embarrassment', or say 'less' where a stickler would insist on 'fewer', a certain kind of reader feels that the language is being degraded. On the other side stand most professional linguists, who regard such complaints as a confusion between describing a language and policing it. Their job, they say, is to record how people actually speak and write, not to issue rules about how they ought to. The quarrel is old. In the eighteenth century, English writers worried that their language was unstable and proposed an academy, on the model of the French and Italian ones, to fix its rules. No such academy was founded, and authority instead passed to dictionaries and grammar books, many written by individuals with strong opinions and little evidence. Their pronouncements, repeated by teachers for generations, acquired an authority that their origins hardly justified.",
      "The linguists' case rests on history. Every language is constantly changing, and many of today's correct usages were yesterday's errors. 'Nice' once meant 'foolish'; 'awful' meant 'inspiring awe'; and the singular 'they', now condemned by some as a modern corruption, was used by respected writers for centuries before grammarians decided it was wrong. Several famous rules, such as the ban on splitting an infinitive or ending a sentence with a preposition, were invented by eighteenth-century writers who modelled English on Latin, a language in which such constructions are impossible. To treat these rules as the natural law of English is to mistake a historical fashion for a principle. Linguists add that judgements of correctness often track the social standing of speakers rather than any feature of the language itself. Constructions used by prestigious groups tend to be accepted, while identical constructions used by stigmatised groups are condemned as sloppy or ignorant. Double negatives, for example, were common in the English of educated writers centuries ago and remain standard in many languages, yet in modern English they are treated as a marker of poor education, a judgement that reflects who uses them now rather than any loss of clarity.",
      "Yet the purely descriptive position has its own weakness. Speakers and writers do not experience language as a neutral catalogue of variants; they experience it as a set of choices with consequences. A job applicant whose letter breaks conventions that employers care about will be judged, fairly or not, and telling him that all variants are equally valid in the eyes of linguistics does not help him. Standard forms exist because they serve a function: they let people from different regions and backgrounds understand one another across distance and time, and they carry social weight whether linguists approve of it or not. Linguists themselves acknowledge this in practice. They write their own books in standard academic prose, follow the conventions of their journals and correct students' essays for clarity and appropriateness. Their objection is not to the existence of standards but to the claim that standard forms are inherently more logical or correct than others. A standard, on this view, is a useful convention, like driving on one side of the road, rather than a discovery about the nature of language.",
      "A more defensible view treats usage advice not as a set of laws about correctness but as practical guidance about effect. Using 'literally' as an intensifier is not an error in any deep sense; it is an old and widespread usage. But a writer who wants to be understood precisely, or who is addressing readers likely to object, may sensibly avoid it, just as one avoids slang in a legal document. On this view the stickler is wrong to call such usages mistakes, and the descriptivist is wrong to call all advice meaningless. What matters is knowing the audience, which is exactly what good writers have always done."
    ],
    "questions": [
      {
        "q": "The author's own position is best described as:",
        "o": [
          "all usages are equally appropriate in every context.",
          "traditional grammar rules represent the natural law of English.",
          "linguists should issue rules about correct English.",
          "usage advice is best seen as practical guidance about effect and audience rather than as laws of correctness."
        ],
        "a": 3,
        "e": "The final paragraph presents this 'more defensible view': advice is 'practical guidance about effect', and 'what matters is knowing the audience'. Option A is the descriptivist extreme the author criticises, and option B the stickler view."
      },
      {
        "q": "The examples of 'nice', 'awful' and the singular 'they' are used to show that:",
        "o": [
          "English has become less precise over time.",
          "usages once considered wrong, or once meaning something else, can become accepted, so change is normal.",
          "these words should be avoided in formal writing.",
          "grammarians have always been right about English."
        ],
        "a": 1,
        "e": "They support the claim that 'every language is constantly changing, and many of today's correct usages were yesterday's errors'."
      },
      {
        "q": "According to the passage, why are the rules against split infinitives and ending sentences with prepositions questionable?",
        "o": [
          "They were invented by writers who modelled English on Latin, where such constructions are impossible.",
          "They were never followed by any respected writer.",
          "They make sentences harder to understand.",
          "They were created by modern linguists."
        ],
        "a": 0,
        "e": "They 'were invented by eighteenth-century writers who modelled English on Latin, a language in which such constructions are impossible'."
      },
      {
        "q": "The example of the job applicant is used to illustrate:",
        "o": [
          "that employers should ignore grammar.",
          "that linguists are usually unemployed.",
          "that standard English is a recent invention.",
          "a weakness of the purely descriptive position, since conventions have real social consequences."
        ],
        "a": 3,
        "e": "It comes in the paragraph that opens 'Yet the purely descriptive position has its own weakness', showing that choices have consequences."
      },
      {
        "q": "Which of the following actions would the author most likely regard as sensible?",
        "o": [
          "Correcting a friend's casual use of 'literally' as a grammatical error.",
          "Claiming that standard forms serve no purpose.",
          "Avoiding 'literally' as an intensifier in a formal report for readers who are likely to object to it.",
          "Refusing to give any writing advice because all usages are valid."
        ],
        "a": 2,
        "e": "The author says a writer 'addressing readers likely to object, may sensibly avoid it'. Option A calls it an error, which the author rejects, and options B and D are the descriptivist errors."
      }
    ]
  },
  {
    "id": "rc27-falsifiability",
    "genre": "Philosophy of science",
    "title": "The test that cannot be clean",
    "paras": [
      "The philosopher Karl Popper proposed a famous criterion for separating science from non-science. A theory is scientific, he argued, not because it can be confirmed, since almost any theory can find confirming instances, but because it can be falsified: it forbids certain observations, and if those observations occur, the theory must be abandoned. Astrology and certain grand theories of history, he complained, could accommodate any outcome and therefore told us nothing. A good scientific theory sticks its neck out. Popper developed his criterion partly in reaction to the theories that dominated intellectual life in early twentieth-century Vienna. He noticed that followers of certain psychological and historical theories could interpret any event as confirming their views, and he contrasted this with Einstein's theory of relativity, which made a risky prediction about the bending of starlight that could easily have turned out false. Its survival of that test, Popper argued, was what made it impressive, not the many observations that merely fitted it.",
      "The criterion captured something important, and it remains popular among scientists. But philosophers soon pointed to a difficulty, often associated with the names of Pierre Duhem and Willard Quine. A theory never meets an observation alone. To derive a prediction from it, one needs auxiliary assumptions: that the instruments work, that no unknown factor interferes, that the background theories used to interpret the data are correct. When a prediction fails, logic tells us only that something in this whole bundle is wrong. It does not tell us which part. Quine pushed the point further than Duhem. He argued that our beliefs form a web in which any statement can be held true in the face of contrary evidence, provided we make enough adjustments elsewhere, even to logic or mathematics. Most scientists regard this as an extreme position in practice, since some adjustments are far more costly than others. But the core insight, that evidence bears on whole systems of belief rather than on isolated hypotheses, is widely accepted among philosophers of science.",
      "History offers a striking illustration. In the nineteenth century, the orbit of Uranus departed from what Newton's theory predicted. Astronomers did not conclude that Newton was falsified. Instead, they hypothesised an unseen planet whose gravity was disturbing Uranus, calculated where it should be, and found Neptune. Later, a similar anomaly in the orbit of Mercury prompted a similar hypothesis, an undiscovered planet called Vulcan, which was searched for and never found. The anomaly was finally explained only when Newton's theory was replaced by Einstein's. In both cases scientists protected the theory by adjusting an auxiliary assumption; in one case this was brilliant, in the other mistaken, and logic alone could not have told them which in advance. The Vulcan episode shows how reasonable the mistaken choice was at the time. The hypothesis of an unseen planet had just triumphed spectacularly with Neptune, and it would have seemed perverse to abandon a theory as successful as Newton's over a small discrepancy in one orbit. Astronomers even reported sightings of Vulcan, which later proved to be errors. Only in hindsight, once Einstein's theory explained Mercury's orbit without any extra planet, did the search look like a case of protecting a theory beyond its limits.",
      "The lesson is not that falsifiability is useless, but that it cannot work as a mechanical rule. Deciding whether to abandon a theory or revise an assumption requires judgement about which adjustments are reasonable and which are desperate, and that judgement draws on track record, simplicity and the fertility of the alternatives. A theory that survives by inventing a new excuse for every failure is in trouble, as Popper insisted. But the line between a fruitful rescue and a desperate one is drawn by the practice of science over time, not by a single crucial experiment."
    ],
    "questions": [
      {
        "q": "The main point of the passage is that:",
        "o": [
          "Popper's criterion is completely mistaken and should be abandoned.",
          "astrology is as scientific as physics.",
          "falsifiability captures something important about science but cannot operate as a mechanical rule, because failed predictions do not show which assumption is wrong.",
          "Newton's theory was falsified by the discovery of Neptune."
        ],
        "a": 2,
        "e": "The last paragraph says falsifiability 'cannot work as a mechanical rule', building on the point that logic does not tell us 'which part' of the bundle is wrong. Option A contradicts 'the criterion captured something important', and option D misreads the Neptune episode, which confirmed Newton."
      },
      {
        "q": "According to the passage, when a prediction fails, logic tells us that:",
        "o": [
          "the main theory must be abandoned.",
          "the instruments must have been faulty.",
          "the observation should be ignored.",
          "something in the combination of theory and auxiliary assumptions is wrong, but not which part."
        ],
        "a": 3,
        "e": "'When a prediction fails, logic tells us only that something in this whole bundle is wrong. It does not tell us which part.'"
      },
      {
        "q": "The contrast between the discovery of Neptune and the search for Vulcan shows that:",
        "o": [
          "Newton's theory was correct in all cases.",
          "astronomers in the nineteenth century were careless.",
          "Einstein's theory was falsified by Mercury's orbit.",
          "protecting a theory by adjusting an auxiliary assumption can be either brilliant or mistaken, and logic alone cannot tell which in advance."
        ],
        "a": 3,
        "e": "'In one case this was brilliant, in the other mistaken, and logic alone could not have told them which in advance.' Option C reverses what happened: Einstein's theory explained Mercury's orbit."
      },
      {
        "q": "According to the final paragraph, deciding whether to abandon a theory or revise an assumption depends on:",
        "o": [
          "a single crucial experiment.",
          "judgement informed by factors such as track record, simplicity and the fertility of alternatives.",
          "the personal preferences of individual scientists.",
          "the rules of formal logic alone."
        ],
        "a": 1,
        "e": "The judgement 'draws on track record, simplicity and the fertility of the alternatives', and the line is drawn 'by the practice of science over time, not by a single crucial experiment'."
      },
      {
        "q": "With which of the following statements would the author most likely agree?",
        "o": [
          "A theory that keeps surviving only by inventing a new excuse for each failure should be regarded with suspicion.",
          "Every anomaly should lead to the immediate rejection of a theory.",
          "Theories should never be modified in the light of evidence.",
          "Philosophy has nothing to contribute to understanding science."
        ],
        "a": 0,
        "e": "'A theory that survives by inventing a new excuse for every failure is in trouble, as Popper insisted.' Option B contradicts the Neptune example, and option C contradicts the whole discussion."
      }
    ]
  },
  {
    "id": "rc28-gentrification",
    "genre": "Urban studies",
    "title": "Who loses when a neighbourhood improves?",
    "paras": [
      "Gentrification is one of those words that settles an argument before it begins. To its critics it names a process in which wealthier newcomers move into a poorer neighbourhood, prices rise and long-standing residents are pushed out, taking with them the shops, institutions and social ties that made the place a community. To others the same changes look like investment arriving where it was long absent: safer streets, renovated buildings, new businesses and a tax base that pays for better services. Each side tends to treat its own description as the whole story. The term itself was coined in the 1960s by a sociologist describing how middle-class households were buying and renovating working-class homes in parts of London, a process she likened to the arrival of a new gentry. Since then the word has spread to cities across the world and has come to cover a wide range of changes, from artists moving into old warehouses to large redevelopment projects backed by governments. Its very breadth makes it hard to study, since different researchers measure different things under the same name.",
      "The image at the centre of the critique is displacement: the family forced out by a rent increase it cannot meet. Such cases are real and painful. Yet when researchers have tracked residents of gentrifying neighbourhoods over time, the findings have often been more complicated than the image suggests. In several large studies, low-income residents of gentrifying areas were no more likely to move away than similar residents of neighbourhoods that did not gentrify, and those who stayed sometimes benefited from falling crime and better job access. Poor neighbourhoods have high turnover in any case; what changes with gentrification is less who leaves than who replaces them. There are reasons why staying put might be easier than critics assume. Many low-income residents in gentrifying areas live in social housing, in rent-regulated flats or in homes they own, all of which shield them from market rent increases. Homeowners may even gain from rising property values. And some residents who would have left anyway, because of a new job or a growing family, simply move as they would have in any neighbourhood, which makes it harder to identify departures caused specifically by gentrification.",
      "That last point is where the critique regains its force. If the people moving in are wealthier than those moving out, the neighbourhood can be transformed without dramatic evictions, simply by the slow replacement of one population with another. Families with modest incomes who would once have moved into the area can no longer afford to, and the neighbourhood's character changes even if no individual is visibly expelled. Meanwhile those who stay may find that the shops, churches and associations they relied on have closed or changed to serve a different clientele, a form of loss that migration statistics do not capture. Cultural displacement is particularly hard to measure because it concerns meanings rather than movements. Long-standing residents sometimes describe feeling like strangers in their own neighbourhood: new arrivals complain to the police about street life that was once normal, familiar places are renamed or rebranded, and decisions about local parks and schools come to reflect the preferences of newcomers with more time and connections. None of this appears in housing data, but residents consistently report it as one of the most painful aspects of the change.",
      "The disagreement, then, is partly about evidence and partly about what counts as harm. If harm means forced removal, gentrification may cause less of it than its critics claim. If harm includes being priced out of a place one might have lived, or watching a community's institutions dissolve around one, the costs are larger and harder to measure. Policies that follow from either view look different: the first suggests protecting existing tenants from sharp rent increases, while the second points toward building enough affordable housing that newcomers and old residents need not compete for the same scarce homes. The two are not exclusive, and the most sensible responses combine them."
    ],
    "questions": [
      {
        "q": "The author's main purpose is to:",
        "o": [
          "prove that gentrification always benefits poor residents.",
          "argue that wealthy newcomers should be prevented from moving into poor areas.",
          "show that the gentrification debate turns partly on evidence about displacement and partly on what counts as harm.",
          "describe the history of a particular neighbourhood."
        ],
        "a": 2,
        "e": "The final paragraph says 'The disagreement, then, is partly about evidence and partly about what counts as harm'. Option A overstates the research findings, and option B is not the author's proposal."
      },
      {
        "q": "According to the research described in the second paragraph, low-income residents of gentrifying neighbourhoods:",
        "o": [
          "were almost always evicted within a few years.",
          "never benefited from any of the changes.",
          "moved away at twice the usual rate.",
          "were often no more likely to move away than similar residents of neighbourhoods that did not gentrify."
        ],
        "a": 3,
        "e": "'Low-income residents of gentrifying areas were no more likely to move away than similar residents of neighbourhoods that did not gentrify.' Options A and C contradict this, and option B contradicts 'sometimes benefited'."
      },
      {
        "q": "The statement that what changes 'is less who leaves than who replaces them' implies that gentrification:",
        "o": [
          "stops people from leaving poor neighbourhoods.",
          "can transform a neighbourhood mainly through who moves in, even without unusual numbers of departures.",
          "causes no change in a neighbourhood's population.",
          "is caused by high crime rates."
        ],
        "a": 1,
        "e": "Paragraph 3 explains that the neighbourhood 'can be transformed without dramatic evictions, simply by the slow replacement of one population with another'."
      },
      {
        "q": "Which kind of loss does the author say 'migration statistics do not capture'?",
        "o": [
          "The closing or changing of shops and institutions that remaining residents relied on.",
          "The number of families who move away.",
          "The rise in rents for new tenants.",
          "The fall in crime rates."
        ],
        "a": 0,
        "e": "Those who stay 'may find that the shops, churches and associations they relied on have closed or changed to serve a different clientele, a form of loss that migration statistics do not capture'."
      },
      {
        "q": "Which policy approach does the author regard as most sensible?",
        "o": [
          "Combining protection for existing tenants against sharp rent rises with building enough affordable housing.",
          "Relying only on protecting existing tenants.",
          "Relying only on attracting wealthier residents.",
          "Banning new construction in poor neighbourhoods."
        ],
        "a": 0,
        "e": "'The two are not exclusive, and the most sensible responses combine them': tenant protection plus enough affordable housing. Option D runs against building affordable housing."
      }
    ]
  }
];

export default RC_PASSAGES;
