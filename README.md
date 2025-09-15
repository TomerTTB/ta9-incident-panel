# TA9 Incident Panel Automation

<div align="left">

[![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat&logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Testing](https://img.shields.io/badge/Testing-E2E-FF6B6B?style=flat&logo=testinglibrary&logoColor=white)](https://testing-library.com/)
[![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat&logo=github-actions&logoColor=white)](https://github.com/features/actions)

</div>

## 🎯 Overview

A QA automation framework built with **Playwright** and **TypeScript** for testing Adobe XD prototype pages. This project demonstrates professional test automation practices using the **Page Object Model** pattern, providing reliable cross-browser testing with detailed reporting and CI/CD integration.

## �  Table of Contents

- [Prerequisites](#-prerequisites)
- [Installation](#️-installation)
- [Running Tests](#-running-tests)
- [Project Structure](#-project-structure)
- [Test Cases](#-test-cases)
- [Configuration](#-configuration)
- [CI/CD Pipeline](#-cicd-pipeline)
- [Architecture](#️-architecture)
- [Extending the Framework](#-extending-the-framework)
- [Performance and Monitoring](#-performance-and-monitoring)
- [Debugging](#-debugging)
- [License](#-license)

## 📋 Prerequisites

- Node.js (version 18.x or 20.x)
- npm or yarn package manager

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/TomerTTB/ta9-incident-panel-automation.git
cd ta9-incident-panel-automation
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npm run install:browsers
```

## 🧪 Running Tests

### Local Development

Run all tests:
```bash
npm test
```

Run tests in headed mode (visible browser):
```bash
npm run test:headed
```

Run tests in debug mode:
```bash
npm run test:debug
```

Run tests with UI mode:
```bash
npm run test:ui
```

### View Test Reports

After running tests locally, view the HTML report:
```bash
npm run test:report
```

### GitHub Actions Reports

This project runs automated tests on **GitHub Actions** for every push and pull request. Test results and reports are automatically generated and stored as artifacts:

1. **Navigate to Actions tab** in your GitHub repository
2. **Click on any workflow run** to view the execution details
3. **Download artifacts** - Look for the "playwright-report" artifact at the bottom of the workflow run page
4. **Extract and view** - Download the artifact ZIP file and extract it to view the detailed HTML reports locally

The artifacts include:
- HTML test reports with screenshots
- Test execution videos (for failed tests)
- Trace files for debugging
- Performance metrics and logs

## 📁 Project Structure

```
├── .github/
│   └── workflows/
│       └── test.yml                     # GitHub Actions CI/CD pipeline
├── fixtures/
│   └── pageFixtures.ts                  # Custom Playwright fixtures
├── pages/
│   ├── BasePage.ts                      # Base page object class
│   └── AdobeXDPage.ts                   # Adobe XD specific page object
├── tests/
│   ├── adobe-xd-page-loading.spec.ts    # Page loading tests
│   ├── adobe-xd-content.spec.ts         # Content validation tests
│   ├── adobe-xd-interactions.spec.ts    # Interactive elements tests
│   └── adobe-xd-responsive.spec.ts      # Responsive design tests
├── utils/
│   └── TestHelpers.ts                   # Utility functions and helpers
├── playwright.config.ts                 # Playwright configuration
├── tsconfig.json                        # TypeScript configuration
└── package.json                         # Project dependencies and scripts
```

## 🎯 Test Cases

The test suite is organized into **4 focused test files** with **13 individual tests** for better maintainability and debugging:

### 1. Page Loading Tests (`adobe-xd-page-loading.spec.ts`)
- **Page loads successfully** - Verifies the prototype loads without errors
- **Valid URL structure** - Ensures correct Adobe XD domain and prototype ID
- **Valid page title** - Confirms meaningful title for SEO and accessibility

### 2. Content Validation Tests (`adobe-xd-content.spec.ts`)
- **Has page content** - Verifies visible text and content for users
- **Has interactive elements** - Ensures buttons, links, and interactive components exist
- **Has content elements** - Confirms structural content like divs and sections
- **Overall content validation** - Comprehensive check of all content components

### 3. Interactive Elements Tests (`adobe-xd-interactions.spec.ts`)
- **Identify interactive elements** - Detects clickable buttons and links
- **Visible and enabled elements** - Ensures interactive elements are usable
- **Hover interactions** - Tests mouse hover effects and responses

### 4. Responsive Design Tests (`adobe-xd-responsive.spec.ts`)
- **Desktop viewport (1920x1080)** - Validates display on large screens
- **Tablet viewport (768x1024)** - Ensures usability on tablet devices
- **Mobile viewport (375x667)** - Confirms functionality on mobile phones

## 🔧 Configuration

### Playwright Configuration
The `playwright.config.ts` file contains:
- Multi-browser testing setup (Chrome, Firefox, Safari)
- HTML, JSON, and JUnit reporting
- Screenshot and video capture settings
- Base URL configuration for Adobe XD

### TypeScript Configuration
The `tsconfig.json` includes:
- Path mapping for clean imports
- Strict type checking
- ES2020 target for modern JavaScript features

## 📊 CI/CD Pipeline

The GitHub Actions workflow (`/.github/workflows/test.yml`) provides:
- **Automated testing** on push and pull requests
- **Single Node.js version** testing (20.x LTS)
- **Chrome browser testing** (other browsers can be enabled)
- **Artifact storage** for test reports and results

### Accessing CI Reports
All test executions in GitHub Actions generate downloadable artifacts containing detailed reports. These artifacts are preserved for 90 days and include HTML reports, screenshots, videos, and trace files for thorough analysis of test results.

## 🏗️ Architecture

### Page Object Model
- **BasePage**: Abstract base class with common functionality
- **AdobeXDPage**: Specific implementation for Adobe XD prototype testing
- **Fixtures**: Custom Playwright fixtures for dependency injection
- **Utilities**: Reusable helper functions and validation methods

### Key Design Principles
- **Separation of Concerns**: Page objects, test logic, and utilities are separated
- **Focused Testing**: Each test file covers a specific feature area for better maintainability
- **Single Responsibility**: Each test validates one specific functionality
- **Reusability**: Common functionality is abstracted into base classes
- **Maintainability**: TypeScript provides type safety and better refactoring
- **Scalability**: Modular structure allows easy addition of new page objects and tests

## 🧩 Extending the Framework

### Adding New Page Objects
1. Create a new class extending `BasePage`
2. Define page-specific locators and methods
3. Add corresponding test fixtures if needed

### Adding New Test Cases
1. Create focused test files in the `tests/` directory (e.g., `adobe-xd-feature.spec.ts`)
2. Use the custom fixtures for page objects
3. Follow the established patterns with concise test names and detailed JSDoc comments
4. Group related tests in `describe` blocks for better organization

### Adding Utility Functions
1. Add new methods to `TestHelpers` class
2. Create new utility classes as needed
3. Maintain TypeScript type definitions

## 📈 Performance and Monitoring

The framework includes:
- **Performance metrics** collection (load time, DOM content loaded, paint metrics)
- **Screenshot capture** for visual validation
- **Video recording** for debugging failed tests
- **Trace collection** for detailed debugging information

## 🔍 Debugging

### Local Debugging
- Use `npm run test:debug` for step-by-step debugging
- Use `npm run test:ui` for interactive test development
- Screenshots and videos are automatically captured

### CI Debugging
- Check GitHub Actions logs for detailed error information
- Download test artifacts for local analysis
- Download and review HTML reports from GitHub Actions artifacts

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.