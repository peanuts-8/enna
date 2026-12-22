/**
 * Personal Romantic Message Configuration
 * ----------------------------------------
 * Edit the fields below to customize the message shown after the
 * sunflower bouquet finishes blooming.
 *
 * Wrap any line in **double asterisks** to give it warm golden emphasis.
 */
export interface RomanticMessageConfig {
  smallHeading: string;
  mainHeading: string;
  paragraphs: string[];
  closing: string;
}

export const ROMANTIC_MESSAGE: RomanticMessageConfig = {
  smallHeading: 'A little something for you',
  mainHeading: 'To my favourite person',
  paragraphs: [
    "I want you to know that you have every right to get upset, to disagree with me, and to express how you feel. And I know I was wrong in the way I spoke to you today. I shouldn't have let my emotions take over, and I especially shouldn't have spoken about fighting or hurting anyone. That's not how I want to handle things with you.",
    "I know that relationships aren't always perfect. They have their ups and downs, their misunderstandings, their difficult moments, and sometimes we end up hurting each other even when that's the last thing we want.",
    "But I wish you could understand what's going on inside my head sometimes.",
    "When I think about someone trying to disrespect you, get too close to you, or cross a boundary with you, I get overwhelmed by the thought of it. Sometimes I imagine situations that haven't even happened, and I get angry just thinking about the possibility of someone making you uncomfortable or hurting you.",
    "I know you can take care of yourself. I know you have your boundaries, and I know you understand how important it is to respect them. That's why I've never wanted to question your loyalty or make you feel like I don't trust you.",
    "It's not about doubting you. It's about how much you mean to me.",
    "Maybe sometimes I don't know how to express my fears properly. Maybe instead of explaining that I'm worried, I become angry, and instead of making you feel protected, I make you feel pressured. And I'm sorry for that.",
    "I want you to understand something: I'm not looking for someone to control, someone to change, or someone who has to prove herself to me every day.",
    "I'm looking for someone to build with. Someone I can grow with, start from zero with, face life's difficulties with, and hopefully share a whole future with.",
    "And when I look at you, that's what I see.",
    "You're the girl I want beside me through the good days and the difficult ones. I don't expect us to always agree, but I do hope that even when we disagree, we never forget that we're on the same side.",
    "I want us to learn each other and from each other , understand each other, and become better together. I want you to feel free to tell me when I'm wrong, just as I want to be able to tell you when something hurts me.",
    "I'm not perfect, and I don't expect you to be either.",
    "I just want us to choose each other, respect each other, and never let a misunderstanding become bigger than the love and the future we're trying to build.",
    "**And if there's one thing I hope you never question, it's that I see you as much more than just my girlfriend. I see you as the person I want to start a life with.**",
    "I love you, and I'm learning how to love you better, even on the days when I don't get everything right. ❤️",
  ],
  closing: 'With love ❤️',
};
