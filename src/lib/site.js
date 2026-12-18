// Site-wide settings. Fill in the blanks below; anything left empty is simply hidden.
export const site = {
  name: 'Aletheia Study Center',
  tagline: 'A path toward covenantal formation',
  description:
    'Teaching on how to think and live more covenantally as followers of Jesus. Philosophical in places, practical always.',
  // Full address of the site once it is live, e.g. 'https://example.org' (no trailing slash). Used in the RSS feed.
  siteUrl: '',
  // Public email for the contact line on the Gather and Room pages. Leave empty to hide it.
  contactEmail: '',
  // Newsletter signup. Paste the form address your email service gives you. Leave empty to hide the form.
  newsletter: {
    action: '',
    method: 'post',
    emailField: 'email'
  }
};

export const nav = [
  { label: 'Writing', href: '/writing' },
  { label: 'The Atlas', href: '/atlas' },
  { label: 'Gather', href: '/gather' },
  { label: 'The Room', href: '/the-room' },
  { label: 'About', href: '/about' }
];
