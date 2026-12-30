export const HOMEPAGE_TEST_ID = {
  COMPANY_SECTION: 'company-section',
  MISSION_SECTION: 'mission-section',
  GAME_SECTION: 'game-section',
  HIGHLIGHTS_SECTION: 'highlights-section',
  FOOTER_SECTION: 'footer-section',

  GAME_PLAY_BUTTON: 'game-play-button',

  FOOTER_GITHUB_BUTTON: 'footer-github-button',

  DIALOG_CLOSE_BUTTON: 'dialog-close-button',
} as const;

export const HomePageTestIds: Array<string> = [
  HOMEPAGE_TEST_ID.COMPANY_SECTION,
  HOMEPAGE_TEST_ID.GAME_SECTION,
  HOMEPAGE_TEST_ID.FOOTER_SECTION,
] as const;