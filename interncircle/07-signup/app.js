import { $ } from '../ui.js';
const fields = [...document.querySelectorAll('#join input')],
  seen = new Set();
const rules = {
  name: (v) =>
    /^[\p{L}\p{M}][\p{L}\p{M} ’'.-]*$/u.test(v.trim()) && (v.match(/\p{L}/gu) || []).length >= 2
      ? ''
      : 'Enter a name with at least two letters.',
  email: (v) =>
    /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(v) && $('#email').validity.valid
      ? ''
      : 'Enter a complete address such as name@example.org.',
  password: (v) =>
    v.length >= 8 && /\p{L}/u.test(v) && /\d/.test(v)
      ? ''
      : 'Include at least eight characters, a letter and a digit.',
  confirm: (v) => (v && v === $('#password').value ? '' : 'Repeat the same password.'),
};
function check(input) {
  const message = rules[input.id](input.value);
  $('#' + input.id + 'Error').textContent = message;
  input.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}
for (const input of fields) {
  input.onblur = () => {
    seen.add(input);
    check(input);
  };
  input.oninput = () => {
    $('#summary').textContent = '';
    if (seen.has(input)) check(input);
    if (input.id === 'password') {
      const v = input.value;
      const score = v
        ? Math.min(
            4,
            1 +
              Number(!rules.password(v)) +
              Number(v.length >= 12) +
              Number(/[^a-z0-9]/i.test(v) && !rules.password(v)),
          )
        : 0;
      $('meter').value = score;
      $('#strength').textContent = ['Strength not measured', 'Weak', 'Fair', 'Good', 'Strong'][
        score
      ];
      if (seen.has($('#confirm'))) check($('#confirm'));
    }
  };
}
$('#join').onsubmit = (e) => {
  e.preventDefault();
  const invalid = fields.filter((field) => {
    seen.add(field);
    return !check(field);
  });
  $('#summary').textContent = invalid.length
    ? 'Fields to correct: ' + invalid.length + '.'
    : 'All checks passed. This demo did not create an account.';
  invalid[0]?.focus();
};
