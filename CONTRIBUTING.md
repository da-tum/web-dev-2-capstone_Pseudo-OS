# Contributing to Pseudo-OS

Thank you for your interest in contributing to Pseudo-OS! We welcome contributions from the community to help make this web-based operating system simulator even better.

By contributing to this project, you agree to abide by our code of conduct and engineering guidelines.

## How to Contribute

### 1. Fork and Clone
1. Fork the repository on GitHub.
2. Clone your fork to your local machine:
   ```bash
   git clone https://github.com/your-username/Pseudo-OS.git
   cd Pseudo-OS
   ```
3. Create a new branch for your work:
   ```bash
   git checkout -b feature/your-feature-name
   # or for bug fixes:
   git checkout -b bugfix/your-bugfix-name
   ```

### 2. Developing & Coding Standards
- **Styling:** We use Vanilla CSS for maximum performance and visual precision. Do not introduce TailwindCSS or other styling libraries unless explicitly agreed upon.
- **Code Style:** Keep code modular, clean, and well-documented. Do not remove existing docstrings or comments.
- **Linting:** Ensure your code complies with our linting rules. Run the linter before committing:
   ```bash
   npm run lint
   ```
   All ESLint errors and warnings must be resolved prior to submission.

### 3. Unit Test Mandates
- **Tests Required:** While the core app is a lightweight prototype, any new utility logic, custom hooks, or state managers must be accompanied by comprehensive unit tests.
- **Verification:** Ensure all tests pass successfully before committing. If adding test suites, configure them using standard testing tools (e.g., Vitest or Jest).

### 4. Committing Changes
We enforce the [Conventional Commits](https://www.conventionalcommits.org/) specification for clear, readable project history. Please structure your commit messages as follows:

- `feat:` A new feature
- `fix:` A bug fix
- `docs:` Documentation-only changes
- `style:` Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc.)
- `refactor:` A code change that neither fixes a bug nor adds a feature
- `perf:` A code change that improves performance
- `test:` Adding missing tests or correcting existing tests
- `chore:` Changes to the build process or auxiliary tools and libraries

**Example:**
```bash
git commit -m "feat: add drag-and-drop support for desktop icons"
```

### 5. Submitting a Pull Request
1. Push your changes to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```
2. Open a Pull Request (PR) against our `master` branch.
3. Provide a clear description of the changes, what problem they solve, and how they were tested.
4. Ensure your PR passes all static analysis and linting checks.
