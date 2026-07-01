// VAK Learning Styles Questionnaire Data
// Sourced from: https://www.pmaccess.ro/download/2020/04/VAKLearningStylesSelfAssessmentQuestionnaire.pdf
// Option mappings:
// a) -> V (Visual)
// b) -> A (Auditory)
// c) -> K (Kinaesthetic)
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

window.VAK_QUESTIONS = [
  {
    id: 1,
    question: "When I operate new equipment I generally:",
    options: [
      { text: "read the instructions first", type: "V" },
      { text: "listen to an explanation from someone who has used it before", type: "A" },
      { text: "go ahead and have a go, I can figure it out as I use it", type: "K" }
    ]
  },
  {
    id: 2,
    question: "When I need directions for travelling I usually:",
    options: [
      { text: "look at a map", type: "V" },
      { text: "ask for spoken directions", type: "A" },
      { text: "follow my nose and maybe use a compass", type: "K" }
    ]
  },
  {
    id: 3,
    question: "When I cook a new dish, I like to:",
    options: [
      { text: "follow a written recipe", type: "V" },
      { text: "call a friend for an explanation", type: "A" },
      { text: "follow my instincts, testing as I cook", type: "K" }
    ]
  },
  {
    id: 4,
    question: "If I am teaching someone something new, I tend to:",
    options: [
      { text: "write instructions down for them", type: "V" },
      { text: "give them a verbal explanation", type: "A" },
      { text: "demonstrate first and then let them have a go", type: "K" }
    ]
  },
  {
    id: 5,
    question: "I tend to say:",
    options: [
      { text: "watch how I do it", type: "V" },
      { text: "listen to me explain", type: "A" },
      { text: "you have a go", type: "K" }
    ]
  },
  {
    id: 6,
    question: "During my free time I most enjoy:",
    options: [
      { text: "going to museums and galleries", type: "V" },
      { text: "listening to music and talking to my friends", type: "A" },
      { text: "playing sport or doing DIY", type: "K" }
    ]
  },
  {
    id: 7,
    question: "When I go shopping for clothes, I tend to:",
    options: [
      { text: "imagine what they would look like on", type: "V" },
      { text: "discuss them with the shop staff", type: "A" },
      { text: "try them on and test them out", type: "K" }
    ]
  },
  {
    id: 8,
    question: "When I am choosing a holiday I usually:",
    options: [
      { text: "read lots of brochures", type: "V" },
      { text: "listen to recommendations from friends", type: "A" },
      { text: "imagine what it would be like to be there", type: "K" }
    ]
  },
  {
    id: 9,
    question: "If I was buying a new car, I would:",
    options: [
      { text: "read reviews in newspapers and magazines", type: "V" },
      { text: "discuss what I need with my friends", type: "A" },
      { text: "test-drive lots of different types", type: "K" }
    ]
  },
  {
    id: 10,
    question: "When I am learning a new skill, I am most comfortable:",
    options: [
      { text: "watching what the teacher is doing", type: "V" },
      { text: "talking through with the teacher exactly what I'm supposed to do", type: "A" },
      { text: "giving it a try myself and work it out as I go", type: "K" }
    ]
  },
  {
    id: 11,
    question: "If I am choosing food off a menu, I tend to:",
    options: [
      { text: "imagine what the food will look like", type: "V" },
      { text: "talk through the options in my head or with my partner", type: "A" },
      { text: "imagine what the food will taste like", type: "K" }
    ]
  },
  {
    id: 12,
    question: "When I listen to a band, I can't help:",
    options: [
      { text: "watching the band members and other people in the audience", type: "V" },
      { text: "listening to the lyrics and the beats", type: "A" },
      { text: "moving in time with the music", type: "K" }
    ]
  },
  {
    id: 13,
    question: "When I concentrate, I most often:",
    options: [
      { text: "focus on the words or the pictures in front of me", type: "V" },
      { text: "discuss the problem and the possible solutions in my head", type: "A" },
      { text: "move around a lot, fiddle with pens and pencils and touch things", type: "K" }
    ]
  },
  {
    id: 14,
    question: "I choose household furnishings because I like:",
    options: [
      { text: "their colours and how they look", type: "V" },
      { text: "the descriptions the sales-people give me", type: "A" },
      { text: "their textures and what it feels like to touch them", type: "K" }
    ]
  },
  {
    id: 15,
    question: "My first memory is of:",
    options: [
      { text: "looking at something", type: "V" },
      { text: "being spoken to", type: "A" },
      { text: "doing something", type: "K" }
    ]
  },
  {
    id: 16,
    question: "When I am anxious, I:",
    options: [
      { text: "visualise the worst-case scenarios", type: "V" },
      { text: "talk over in my head what worries me most", type: "A" },
      { text: "can't sit still, fiddle and move around constantly", type: "K" }
    ]
  },
  {
    id: 17,
    question: "I feel especially connected to other people because of:",
    options: [
      { text: "how they look", type: "V" },
      { text: "what they say to me", type: "A" },
      { text: "how they make me feel", type: "K" }
    ]
  },
  {
    id: 18,
    question: "When I have to revise for an exam, I generally:",
    options: [
      { text: "write lots of revision notes and diagrams", type: "V" },
      { text: "talk over my notes, alone or with other people", type: "A" },
      { text: "imagine making the movement or creating the formula", type: "K" }
    ]
  },
  {
    id: 19,
    question: "If I am explaining to someone I tend to:",
    options: [
      { text: "show them what I mean", type: "V" },
      { text: "explain to them in different ways until they understand", type: "A" },
      { text: "encourage them to try and talk them through my idea as they do it", type: "K" }
    ]
  },
  {
    id: 20,
    question: "I really love:",
    options: [
      { text: "watching films, photography, looking at art or people watching", type: "V" },
      { text: "listening to music, the radio or talking to friends", type: "A" },
      { text: "taking part in sporting activities, eating fine foods and wines or dancing", type: "K" }
    ]
  },
  {
    id: 21,
    question: "Most of my free time is spent:",
    options: [
      { text: "watching television", type: "V" },
      { text: "talking to friends", type: "A" },
      { text: "doing physical activity or making things", type: "K" }
    ]
  },
  {
    id: 22,
    question: "When I first contact a new person, I usually:",
    options: [
      { text: "arrange a face to face meeting", type: "V" },
      { text: "talk to them on the telephone", type: "A" },
      { text: "try to get together whilst doing something else, such as an activity or a meal", type: "K" }
    ]
  },
  {
    id: 23,
    question: "I first notice how people:",
    options: [
      { text: "look and dress", type: "V" },
      { text: "sound and speak", type: "A" },
      { text: "stand and move", type: "K" }
    ]
  },
  {
    id: 24,
    question: "If I am angry, I tend to:",
    options: [
      { text: "keep replaying in my mind what it is that has upset me", type: "V" },
      { text: "raise my voice and tell people how I feel", type: "A" },
      { text: "stamp about, slam doors and physically demonstrate my anger", type: "K" }
    ]
  },
  {
    id: 25,
    question: "I find it easiest to remember:",
    options: [
      { text: "faces", type: "V" },
      { text: "names", type: "A" },
      { text: "things I have done", type: "K" }
    ]
  },
  {
    id: 26,
    question: "I think that you can tell if someone is lying if:",
    options: [
      { text: "they avoid looking at you", type: "V" },
      { text: "their voices changes", type: "A" },
      { text: "they give me funny vibes", type: "K" }
    ]
  },
  {
    id: 27,
    question: "When I meet an old friend:",
    options: [
      { text: "I say \"it's great to see you!\"", type: "V" },
      { text: "I say \"it's great to hear from you!\"", type: "A" },
      { text: "I give them a hug or a handshake", type: "K" }
    ]
  },
  {
    id: 28,
    question: "I remember things best by:",
    options: [
      { text: "writing notes or keeping printed details", type: "V" },
      { text: "saying them aloud or repeating words and key points in my head", type: "A" },
      { text: "doing and practising the activity or imagining it being done", type: "K" }
    ]
  },
  {
    id: 29,
    question: "If I have to complain about faulty goods, I am most comfortable:",
    options: [
      { text: "writing a letter", type: "V" },
      { text: "complaining over the phone", type: "A" },
      { text: "taking the item back to the store or posting it to head office", type: "K" }
    ]
  },
  {
    id: 30,
    question: "I tend to say:",
    options: [
      { text: "I see what you mean", type: "V" },
      { text: "I hear what you are saying", type: "A" },
      { text: "I know how you feel", type: "K" }
    ]
  }
];
