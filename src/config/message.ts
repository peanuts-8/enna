/**
 * Personal Romantic Message Configuration
 * ----------------------------------------
 * Edit the fields below to customize the message shown after the
 * sunflower bouquet finishes blooming.
 *
 * You can add as many paragraphs as you like inside `paragraphs`.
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
    '[YOUR PERSONAL MESSAGE WILL GO HERE]',
  ],
  closing: 'With love ❤️',
};
