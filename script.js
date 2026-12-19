/*
 * LinkLens - script.js
 * Student mini-project frontend demonstration.
 *
 * Main functions:
 * go()        - switch between screens
 * demoAuth()  - fake login/sign-up demonstration (does NOT save passwords)
 * mode()      - choose the message or URL input
 * check()     - find some simple phishing warning signs
 * quiz()      - show quiz feedback
 * toggleLarge()- make text larger for accessibility
 *
 * IMPORTANT: This is NOT a live security checker.
 * It has no backend, database, real authentication, or reputation API.
 */

'use strict';

// ---------- 1. APP STATE AND SAFE SAMPLE MESSAGES ----------
let active = 'welcome';
let currentMode = 'message';
let guestName = 'Guest explorer';

// Reserved .example domains are used only for classroom demonstration.
const examples = [
  'Urgent! Your bank account will be blocked today. Verify your password and OTP at https://bank-verify.example/now',
  'Congratulations! You won a special cash prize. Enter card number now at http://claim-prize.example',
  'Your delivery is delayed. Please confirm address at https://parcel-check.example',
  'Hi, our class starts at 10 AM tomorrow.'
];

// ---------- 2. NAVIGATION BETWEEN PAGES ----------
function go(id) {
  // Show the requested screen and hide all other screens.
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.toggle('active', screen.id === id);
  });

  active = id;

  // Do not show the bottom navigation on welcome, login, or sign-up.
  const tabs = document.getElementById('tabs');
  tabs.classList.toggle('visible', !['welcome', 'login', 'signup'].includes(id));

  // Highlight the currently selected bottom tab.
  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.toggle('selected', tab.dataset.id === id);
  });

  // When a new page opens, start at the top.
  document.getElementById(id).scrollTop = 0;
}

// ---------- 3. GUEST ACCESS AND DEMO AUTHENTICATION ----------
function enterGuest() {
  // Continue without creating an account.
  guestName = 'Guest explorer';
  document.getElementById('profileTitle').textContent = guestName;
  document.getElementById('profileSub').textContent = 'No account needed to check messages';
  go('home');
}

function demoAuth(event, type) {
  // Stop the form from reloading the browser page.
  event.preventDefault();

  // This is a UI simulation only; no credentials are sent to a server.
  const name = type === 'signup'
    ? document.getElementById('full').value.trim()
    : 'Demo learner';

  guestName = name || 'Demo learner';
  document.getElementById('profileTitle').textContent = guestName;
  document.getElementById('profileSub').textContent = 'Demonstration account · not stored';

  // Clear values so that typed passwords are not left in these fields.
  document.getElementById('signupForm').reset();
  document.getElementById('loginForm').reset();

  go('home');
  toast('Demo access enabled. No account or password was created.');
}

// ---------- 4. MESSAGE / URL INPUT SELECTION ----------
function mode(selectedMode) {
  currentMode = selectedMode;

  document.getElementById('modeMessage').classList.toggle('chosen', selectedMode === 'message');
  document.getElementById('modeUrl').classList.toggle('chosen', selectedMode === 'url');
  document.getElementById('inputLabel').textContent = selectedMode === 'message'
    ? 'Suspicious message'
    : 'Suspicious website URL';
  document.getElementById('scanInput').placeholder = selectedMode === 'message'
    ? 'Paste text, without opening the link...'
    : 'Paste the URL only; do not open it.';

  // Put a non-working example domain into the URL input for the demo.
  if (selectedMode === 'url') {
    document.getElementById('scanInput').value = 'https://bank-verify.example/now';
  }
}

function example(index) {
  // Load one of the prepared sample messages into the checker.
  mode('message');
  document.getElementById('scanInput').value = examples[index];
}

// ---------- 5. SIMPLE PHISHING WARNING-SIGN CHECKER ----------
function check() {
  const value = document.getElementById('scanInput').value.trim();

  // Input validation: empty or unusually long messages are not accepted.
  if (!value) {
    toast('Please paste a message or a link first.');
    return;
  }
  if (value.length > 5000) {
    toast('This demo supports up to 5,000 characters.');
    return;
  }

  const text = value.toLowerCase();
  const reasons = [];
  let risk = 0;

  // Each regular expression looks for one common warning sign.
  // These patterns are NOT enough to prove that a website is safe or fake.
  const hasUrl = /https?:\/\/\S+|\b[a-z0-9-]+\.(?:com|net|org|lk|example|xyz|info)(?:\/\S*)?/i.test(value);
  const asksForSecrets = /password|otp|pin code|cvv|card number|bank details|bank account|security code|login/i.test(text);
  const hasUrgency = /urgent|immediately|blocked|suspend|within|today|act now|hurry|expire|verify now/i.test(text);
  const promisesPrize = /prize|won|congratulations|lottery|claim your reward/i.test(text);
  const unusualLink = /\.example\b|bank-verify|claim-prize|parcel-check|http:\/\//i.test(text);

  // Add points and explanations for the signs that were found.
  if (asksForSecrets) {
    reasons.push('It mentions passwords, OTP codes or financial details.');
    risk += 2;
  }
  if (hasUrgency) {
    reasons.push('It pressures you to act quickly.');
    risk++;
  }
  if (promisesPrize) {
    reasons.push('It promises an unexpected reward.');
    risk++;
  }
  if (hasUrl) {
    reasons.push('A link is included. Its owner has not been verified.');
    risk++;
  }
  if (unusualLink && hasUrl) {
    reasons.push('The example link is unusual or uses an insecure pattern.');
    risk++;
  }

  // Three UI states: high, medium and low warning-sign count.
  const level = risk >= 3 ? 'high' : risk >= 1 ? 'medium' : 'low';

  // Apply the correct red/yellow/green styling to the result card.
  const resultBox = document.getElementById('riskBox');
  const resultName = document.getElementById('riskName');

  resultBox.className = 'alert' + (level === 'medium' ? ' yellow' : level === 'low' ? ' green' : '');
  resultName.className = 'risk ' + (level === 'high' ? 'red' : level === 'medium' ? 'orange' : 'green');
  resultName.textContent = level === 'high'
    ? 'High risk'
    : level === 'medium'
      ? 'Check carefully'
      : 'No clear warning signs';

  document.getElementById('riskCaption').textContent = level === 'high'
    ? 'Several phishing warning signs were found in the text.'
    : level === 'medium'
      ? 'There are signs that need further checking.'
      : 'This text has no common warning signs, but it is not verified as safe.';

  if (!reasons.length) {
    reasons.push('No common warning signs were found in the supplied text.');
  }

  // Build the on-screen list using textContent, not unsafe HTML injection.
  const reasonElements = reasons.map(reason => {
    const row = document.createElement('div');
    row.className = 'reason';
    const icon = document.createElement('i');
    icon.textContent = '!';
    const label = document.createElement('span');
    label.textContent = reason;
    row.append(icon, label);
    return row;
  });
  document.getElementById('reasonList').replaceChildren(...reasonElements);

  // Data categories are examples of what could be at risk, not actual leaks.
  const dataCategories = asksForSecrets
    ? ['Passwords / OTP', 'Bank details', 'Account access']
    : promisesPrize
      ? ['Card details', 'Contact information']
      : hasUrl
        ? ['Contact details', 'Account information']
        : ['No specific data identified'];

  const chips = dataCategories.map(category => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = category;
    return chip;
  });
  document.getElementById('dataChips').replaceChildren(...chips);

  // Give practical safety advice. A low score is never a safety guarantee.
  document.getElementById('safeNext').textContent = level === 'low'
    ? 'Be careful. No warning signs does not prove that a message is trustworthy.'
    : 'Avoid using the message link. Open the official app yourself, or contact the company through a known trusted number.';

  // Finally show the result screen.
  go('result');
}

// ---------- 6. LEARNING QUIZ ----------
function quiz(correct) {
  document.getElementById('quizFeedback').textContent = correct
    ? '✓ Correct. Open the verified official app or website.'
    : 'Not quite. A message link can lead to a fake sign-in page.';
}

// ---------- 7. ACCESSIBILITY / PROFILE ----------
function toggleLarge() {
  // The CSS has special rules for body.large.
  document.body.classList.toggle('large');
  document.getElementById('textModeLabel').textContent = document.body.classList.contains('large')
    ? 'On ✓'
    : 'Off ○';
}

function logout() {
  // Reset the forms and return to the welcome screen.
  document.getElementById('signupForm').reset();
  document.getElementById('loginForm').reset();
  go('welcome');
}

// ---------- 8. SMALL ON-SCREEN NOTIFICATIONS ----------
let timer;
function toast(message) {
  const notification = document.getElementById('toast');
  notification.textContent = message;
  notification.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => notification.classList.remove('show'), 4200);
}

// ---------- 9. MAKE FUNCTIONS AVAILABLE TO HTML BUTTONS ----------
// The HTML uses onclick="go('home')", etc. This exposes the functions.
window.go = go;
window.mode = mode;
window.example = example;
window.check = check;
window.enterGuest = enterGuest;
window.quiz = quiz;
window.toggleLarge = toggleLarge;
window.demoAuth = demoAuth;
window.logout = logout;
window.toast = toast;
