export type IntroStage =
  | "welcome"
  | "welcomeTransition"
  | "terminal"
  | "terminalExit"
  | "reveal"
  | "revealExit"
  | "complete";

export interface IntroConfig {
  welcomeDuration: number;
  welcomeHoldDuration: number;
  welcomeTransitionDuration: number;
  terminalDuration: number;
  terminalExitDuration: number;
  revealStepDuration: number;
  revealHoldDuration: number;
  revealExitDuration: number;
  copyrightText: string;
  welcomeTitle: string;
  statusMessages: string[];
  terminalLines: string[];
  revealScripts: string[];
}
