const idioms = [
  // ═══════════════════════════════════════
  // Everyday
  // ═══════════════════════════════════════
  { topic: "Everyday", idiom: "break the ice", meaning: "To initiate conversation in an awkward or tense situation", example: "The host told a joke to break the ice at the networking event.", tag: "general" },
  { topic: "Everyday", idiom: "a piece of cake", meaning: "Something very easy to do", example: "The certification exam was a piece of cake after all that preparation.", tag: "general" },
  { topic: "Everyday", idiom: "hit the nail on the head", meaning: "To describe exactly what is causing a situation or problem", example: "You hit the nail on the head — the issue is poor communication.", tag: "general" },
  { topic: "Everyday", idiom: "under the weather", meaning: "Feeling slightly ill or not at your best", example: "I'm feeling a bit under the weather, so I'll work from home today.", tag: "general" },
  { topic: "Everyday", idiom: "the best of both worlds", meaning: "A situation where you can enjoy two different advantages", example: "Working remotely gives me the best of both worlds — flexibility and productivity.", tag: "general" },
  { topic: "Everyday", idiom: "once in a blue moon", meaning: "Very rarely", example: "We only get a day off like this once in a blue moon.", tag: "general" },
  { topic: "Everyday", idiom: "burn the midnight oil", meaning: "To work late into the night", example: "The team burned the midnight oil to meet the deadline.", tag: "general" },
  { topic: "Everyday", idiom: "bite off more than you can chew", meaning: "To take on more responsibility than you can handle", example: "I think I bit off more than I could chew by accepting three projects at once.", tag: "general" },
  { topic: "Everyday", idiom: "call it a day", meaning: "To decide to stop working on something", example: "We've been at this for hours — let's call it a day.", tag: "general" },
  { topic: "Everyday", idiom: "get the hang of it", meaning: "To learn how to do something properly", example: "It took me a week, but I finally got the hang of the new software.", tag: "general" },
  { topic: "Everyday", idiom: "in the long run", meaning: "Over a long period of time; eventually", example: "This investment will pay off in the long run.", tag: "general" },
  { topic: "Everyday", idiom: "cut corners", meaning: "To do something in the cheapest or easiest way, often sacrificing quality", example: "We can't afford to cut corners on safety.", tag: "general" },
  { topic: "Everyday", idiom: "the elephant in the room", meaning: "An obvious problem that no one wants to discuss", example: "The budget deficit is the elephant in the room at every board meeting.", tag: "general" },
  { topic: "Everyday", idiom: "a blessing in disguise", meaning: "Something that seems bad at first but turns out to be beneficial", example: "Losing that client was a blessing in disguise — it freed us to pursue better opportunities.", tag: "business" },

  // ═══════════════════════════════════════
  // Work
  // ═══════════════════════════════════════
  { topic: "Work", idiom: "get the ball rolling", meaning: "To start a process or activity", example: "Let's get the ball rolling on the new marketing campaign.", tag: "business" },
  { topic: "Work", idiom: "think outside the box", meaning: "To think creatively or unconventionally", example: "We need to think outside the box to solve this supply chain issue.", tag: "business" },
  { topic: "Work", idiom: "move the needle", meaning: "To make a noticeable difference or impact", example: "This strategy should move the needle on customer retention.", tag: "business" },
  { topic: "Work", idiom: "back to square one", meaning: "To start again from the beginning after a setback", example: "The client rejected the proposal, so we're back to square one.", tag: "business" },
  { topic: "Work", idiom: "raise the bar", meaning: "To set a higher standard", example: "Their new product has really raised the bar for the industry.", tag: "business" },
  { topic: "Work", idiom: "on the same page", meaning: "In agreement; having the same understanding", example: "Let's make sure we're all on the same page before the presentation.", tag: "business" },
  { topic: "Work", idiom: "go the extra mile", meaning: "To make more effort than is expected", example: "She always goes the extra mile for her clients.", tag: "business" },
  { topic: "Work", idiom: "a steep learning curve", meaning: "A situation where you need to learn a lot very quickly", example: "The new role has a steep learning curve, but I'm adapting.", tag: "business" },
  { topic: "Work", idiom: "wear many hats", meaning: "To have many different responsibilities or roles", example: "In a startup, everyone wears many hats.", tag: "business" },
  { topic: "Work", idiom: "up to speed", meaning: "Fully informed about the latest developments", example: "Can you bring me up to speed on the project status?", tag: "business" },
  { topic: "Work", idiom: "keep someone in the loop", meaning: "To keep someone informed about what is happening", example: "Please keep me in the loop on any changes to the schedule.", tag: "business" },
  { topic: "Work", idiom: "touch base", meaning: "To briefly make contact or communicate with someone", example: "Let's touch base next week to review progress.", tag: "business" },
  { topic: "Work", idiom: "the bottom line", meaning: "The most important factor; the final result (often financial)", example: "The bottom line is we need to increase revenue by 15%.", tag: "business" },
  { topic: "Work", idiom: "hit the ground running", meaning: "To start something and proceed at a fast pace immediately", example: "The new hire hit the ground running on her first day.", tag: "business" },
  { topic: "Work", idiom: "a game changer", meaning: "Something that significantly alters the situation", example: "AI automation has been a game changer for our operations.", tag: "business" },

  // ═══════════════════════════════════════
  // Emotions
  // ═══════════════════════════════════════
  { topic: "Emotions", idiom: "on cloud nine", meaning: "Extremely happy or elated", example: "She was on cloud nine after getting the promotion.", tag: "general" },
  { topic: "Emotions", idiom: "blow off steam", meaning: "To release pent-up energy or frustration", example: "After the stressful meeting, I went for a run to blow off steam.", tag: "general" },
  { topic: "Emotions", idiom: "keep your chin up", meaning: "To remain cheerful in difficult circumstances", example: "Keep your chin up — the restructuring won't last forever.", tag: "general" },
  { topic: "Emotions", idiom: "a bitter pill to swallow", meaning: "Something unpleasant that must be accepted", example: "The pay cut was a bitter pill to swallow, but it saved jobs.", tag: "general" },
  { topic: "Emotions", idiom: "get cold feet", meaning: "To become nervous and hesitant about a decision", example: "He got cold feet right before signing the partnership agreement.", tag: "general" },
  { topic: "Emotions", idiom: "have a lot on your plate", meaning: "To have many tasks or responsibilities to deal with", example: "I've had a lot on my plate this quarter with the merger.", tag: "general" },
  { topic: "Emotions", idiom: "at the end of your tether", meaning: "At the limit of one's patience or endurance", example: "After months of delays, the client was at the end of their tether.", tag: "general" },
  { topic: "Emotions", idiom: "see the light at the end of the tunnel", meaning: "To begin to see signs that a difficult situation is improving", example: "After a tough year, we're finally seeing the light at the end of the tunnel.", tag: "general" },
  { topic: "Emotions", idiom: "take it with a grain of salt", meaning: "To not take something too seriously or literally", example: "Take the early projections with a grain of salt — the data is still limited.", tag: "general" },
  { topic: "Emotions", idiom: "lose your cool", meaning: "To lose your composure or become angry", example: "He lost his cool during the negotiation and it cost us the deal.", tag: "general" },

  // ═══════════════════════════════════════
  // Success / Failure
  // ═══════════════════════════════════════
  { topic: "Success / Failure", idiom: "knock it out of the park", meaning: "To do something exceptionally well", example: "The marketing team knocked it out of the park with that campaign.", tag: "business" },
  { topic: "Success / Failure", idiom: "miss the boat", meaning: "To miss an opportunity by being too slow", example: "We missed the boat on investing in that market early.", tag: "business" },
  { topic: "Success / Failure", idiom: "back to the drawing board", meaning: "To start planning something again because the previous attempt failed", example: "The prototype didn't work, so it's back to the drawing board.", tag: "business" },
  { topic: "Success / Failure", idiom: "strike while the iron is hot", meaning: "To take advantage of an opportunity immediately", example: "The competitor just pulled out — let's strike while the iron is hot.", tag: "business" },
  { topic: "Success / Failure", idiom: "a hard pill to swallow", meaning: "A fact or situation that is difficult to accept", example: "Losing the contract was a hard pill to swallow for the whole team.", tag: "business" },
  { topic: "Success / Failure", idiom: "hit rock bottom", meaning: "To reach the lowest possible point", example: "Sales hit rock bottom in Q3, but we've recovered since.", tag: "business" },
  { topic: "Success / Failure", idiom: "the sky's the limit", meaning: "There is no upper limit to what can be achieved", example: "With this new technology, the sky's the limit for growth.", tag: "business" },
  { topic: "Success / Failure", idiom: "come up short", meaning: "To fail to reach a goal or standard", example: "We came up short on our annual targets by just 2%.", tag: "business" },
  { topic: "Success / Failure", idiom: "turn the tide", meaning: "To reverse a situation from negative to positive", example: "The new CEO's strategy helped turn the tide for the company.", tag: "business" },
  { topic: "Success / Failure", idiom: "fall flat", meaning: "To fail completely to produce the intended effect", example: "The product launch fell flat due to poor timing.", tag: "business" },

  // ═══════════════════════════════════════
  // Communication
  // ═══════════════════════════════════════
  { topic: "Communication", idiom: "beat around the bush", meaning: "To avoid speaking directly about a topic", example: "Stop beating around the bush and tell me the real issue.", tag: "general" },
  { topic: "Communication", idiom: "get straight to the point", meaning: "To speak directly without unnecessary detail", example: "Let me get straight to the point — we need to restructure.", tag: "business" },
  { topic: "Communication", idiom: "read between the lines", meaning: "To understand a hidden or implied meaning", example: "If you read between the lines of his email, he's clearly unhappy.", tag: "general" },
  { topic: "Communication", idiom: "put someone in the picture", meaning: "To inform someone about a situation", example: "Can you put the new manager in the picture about the project?", tag: "business" },
  { topic: "Communication", idiom: "speak your mind", meaning: "To say what you honestly think", example: "She's not afraid to speak her mind in meetings.", tag: "general" },
  { topic: "Communication", idiom: "on the tip of my tongue", meaning: "Almost able to remember something", example: "His name is on the tip of my tongue — give me a second.", tag: "general" },
  { topic: "Communication", idiom: "actions speak louder than words", meaning: "What people do is more important than what they say", example: "He promised to change the process, but actions speak louder than words.", tag: "general" },
  { topic: "Communication", idiom: "let the cat out of the bag", meaning: "To accidentally reveal a secret", example: "Someone let the cat out of the bag about the acquisition.", tag: "general" },
  { topic: "Communication", idiom: "play devil's advocate", meaning: "To argue against something for the sake of debate", example: "Let me play devil's advocate — what if the market doesn't grow?", tag: "business" },
  { topic: "Communication", idiom: "take it at face value", meaning: "To accept something as it appears without questioning", example: "Don't take the report at face value — dig into the methodology.", tag: "business" },
  { topic: "Communication", idiom: "put it in a nutshell", meaning: "To summarize something very briefly", example: "To put it in a nutshell, we need more funding.", tag: "general" },
];

export default idioms;
