## Automation Anywhere UI & API Testing

An end-to-end automated testing suite for **Automation Anywhere Community Edition**, built using **Playwright** and structured with the **Page Object Model (POM)** design pattern.

This project demonstrates UI automation, iframe handling, custom drag-and-drop automation, and authenticated API validation—covering both functional and integration testing scenarios.

---

##  Overview

This repository contains automated tests covering **three critical workflows** in Automation Anywhere Community Edition:

1. **Task Bot creation**
2. **Form building with file upload**
3. **Learning Instance API validation**

The framework is designed with **maintainability, scalability, and real-world automation challenges** in mind, following industry best practices.

---

##  Technology Stack

* **Playwright** v1.40.0
* **JavaScript (Node.js)**
* **Page Object Model (POM)** architecture
* **Node.js** v16+

---

##  Setup

### Prerequisites

* Node.js (v16 or higher)
* Valid Automation Anywhere Community Edition account

### Installation

```bash
npm install
npx playwright install chromium
```

---

### Configuration

Update credentials in `utils/config.js`:

```javascript
module.exports = {
    baseURL: 'https://community.cloud.automationanywhere.digital/#/home',
    username: 'your-email@example.com',
    password: 'your-password',
    timeout: 30000
};
```

Create a sample file required for file-upload testing:

```bash
mkdir test-files
echo "Sample test content" > test-files/sample.txt
```

---

##  Project Structure

```
aa-automation-test/
├── tests/
│   ├── useCase1.spec.js
│   ├── useCase2.spec.js
│   └── useCase3.spec.js
├── pages/
│   ├── LoginPage.js
│   ├── AutomationPage.js
│   └── FormPage.js
├── utils/
│   └── config.js
└── test-files/
    └── sample.txt
```

---

##  Running Tests

```bash
# Run all tests
npx playwright test

# Run individual test cases
npx playwright test useCase1
npx playwright test useCase2
npx playwright test useCase3

# Run tests in headed mode
npx playwright test --headed

# Generate HTML test report
npx playwright test --reporter=html
npx playwright show-report
```

---

##  Test Cases

###  Use Case 1: Message Box Task Bot

**Status: Complete**

This test automates the creation of a **Task Bot** with a **Message Box** action. It validates:

* Successful user authentication
* Navigation to the Automation section
* Bot creation workflow
* Action selection and configuration
* Successful save operation

All assertions pass consistently, making this test fully stable and reliable.

---

###  Use Case 2: Form with File Upload

**Status: Partially Reliable (Intermittent Drag-Drop)**

This test automates **form creation** and adds **Text Box** and **File Upload** components using **drag-and-drop interactions** inside an iframe-based form editor.

Key highlights:

* Proper iframe context handling
* Coordinate-based drag-drop using low-level mouse events
* Validation through form preview, data entry, and file upload
* Successful form save when drag-drop completes correctly

Due to the **custom drag-drop framework** used by Automation Anywhere, reliability may vary based on rendering and timing—an expected challenge with heavily customized UIs.

---

###  Use Case 3: Learning Instance API Validation

**Status: Complete**

This test validates the **Learning Instance API** by:

* Logging in via UI
* Capturing the authentication token from network requests
* Performing authenticated API calls
* Verifying HTTP status and response schema

The test confirms the correctness of authentication flow and response data structure, including `id`, `name`, `provider`, `language`, and `domainObjects`.

---

##  Design Approach

### Page Object Model (POM)

Each application page is abstracted into its own class:

* **LoginPage** – Authentication logic
* **AutomationPage** – Task Bot creation workflow
* **FormPage** – Form builder interactions and iframe handling

This architecture improves readability, maintainability, and test scalability.

---

### Drag-and-Drop Strategy

To handle custom UI behavior, the framework uses:

* Bounding box calculations
* Low-level mouse events (`move`, `down`, `up`)
* Gradual movement with step control
* Strategic waits to allow UI state transitions

This approach enables automation where native drag-drop APIs fail.

---

### Selector Strategy

Selectors are chosen based on stability and clarity:

* Data attributes (where available)
* Text-based selectors for actions
* CSS selectors for structure
* Label-based selectors for form fields
* Combined selectors for precise targeting

---

### Wait Handling

Multiple wait strategies are applied:

* Network-idle waits for page loads
* Explicit waits for dynamic elements
* Fixed delays for animations
* Strategic pauses during drag-drop execution

This ensures reliability across asynchronous UI operations.

---

##  Technical Highlights

### Iframe Context Handling

The form editor runs inside an iframe:

```javascript
const frameElement = this.page.frameLocator('iframe');
this.frame = frameElement;
```

All interactions with the form builder are scoped to this frame.

---

### Authentication Token Capture

For API testing, authentication tokens are captured from network headers:

```javascript
page.on('request', request => {
    const headers = request.headers();
    if (headers['x-authorization'] && !capturedToken) {
        capturedToken = headers['x-authorization'];
    }
});
```

The token is then reused for authenticated API requests.

---

### Coordinate-Based Automation

Drag-drop actions rely on precise coordinate movement:

```javascript
const textBoxBox = await textBoxButton.boundingBox();
const canvasBox = await canvas.boundingBox();

await this.page.mouse.move(textBoxBox.x + 10, textBoxBox.y + 10);
await this.page.mouse.down();
await this.page.mouse.move(canvasBox.x + 200, canvasBox.y + 100, { steps: 10 });
await this.page.mouse.up();
```

---

##  Test Results Summary

| Test Case  | Status                      |
| ---------- | --------------------------- |
| Use Case 1 | ✅ Consistently Passing      |
| Use Case 2 | ⚠️ Intermittent (Drag-Drop) |
| Use Case 3 | ✅ Consistently Passing      |

Two test cases are fully stable. The form builder test demonstrates advanced automation techniques and succeeds when timing conditions align.

---
