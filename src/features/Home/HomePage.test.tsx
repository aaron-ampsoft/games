import '@testing-library/jest-dom';
import '@testing-library/jest-dom/vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, test, expect, vi, beforeEach } from 'vitest';

import HomePage, { Games } from './HomePage';
import { COMPANY } from '@utils/constants';
import { HOMEPAGE_TEST_ID, HomePageTestIds } from '@test/constants'
import { stubIntersectionObserver } from '@test/MockIntersectionObserver';

describe('Home Page', () => {
  beforeEach(() => {
    stubIntersectionObserver()

    render(<MemoryRouter><HomePage /></MemoryRouter>);
  });

  test.for(HomePageTestIds)('renders %s', (testId) => {
    const container = screen.getByTestId(testId)
    expect(container).toBeInTheDocument()
  });

  test('renders footer github button', () => {
    const button = screen.getByTestId(HOMEPAGE_TEST_ID.FOOTER_GITHUB_BUTTON);
    expect(button).toBeInTheDocument();
    expect(button.onclick).not.toBeNull();

    const mockWindowOpen = vi.fn();
    window.open = mockWindowOpen;

    // click button
    fireEvent.click(button);

    // verify window.open was called with expected url
    expect(mockWindowOpen).toHaveBeenCalledWith(COMPANY.GITHUB, '_blank');
  });

  test.for(Games)('test game section for $title', async (game) => {
    const container = screen.getByTestId(game.testId)
    expect(container).toBeInTheDocument()

    const mockWindowOpen = vi.fn();
    window.open = mockWindowOpen;

    // test play button
    const playButton = within(container).getByTestId(HOMEPAGE_TEST_ID.GAME_PLAY_BUTTON)
    fireEvent.click(playButton);
    expect(mockWindowOpen).toHaveBeenCalledWith(game.path, '_self');
  });
});