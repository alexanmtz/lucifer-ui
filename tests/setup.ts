import chalk from 'chalk';

// Ensure ANSI styles apply under vitest (non-TTY)
chalk.level = 3;
process.env.FORCE_COLOR = '3';
