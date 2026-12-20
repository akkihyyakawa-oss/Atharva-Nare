import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  CERTIFICATES,
  PROFILE,
} from './portfolio-data';
import {
  filterProjects,
  filterCertificates,
  validateContactForm,
  hasContactErrors,
  buildMailtoHref,
} from './validation';

test('filterProjects returns all items for All and narrows by category', () => {
  const all = filterProjects(PROJECTS, 'All');
  assert.equal(all.length, PROJECTS.length);

  const webProjects = filterProjects(PROJECTS, 'Website Development');
  assert.equal(webProjects.length, 3);
  assert.ok(webProjects.every((p) => p.category === 'Website Development'));

  const aiVideo = filterProjects(PROJECTS, 'AI Video Creation');
  assert.equal(aiVideo.length, 1);
  assert.equal(aiVideo[0].channelHandle, '@atharvacreates1');

  const affiliate = filterProjects(
    PROJECTS,
    'Product Ranking & Affiliate Marketing'
  );
  assert.equal(affiliate.length, 1);
  assert.equal(affiliate[0].id, 'product-hunt-affiliate');
});

test('filterCertificates accurately splits uploaded files and resume declarations', () => {
  const uploaded = filterCertificates(CERTIFICATES, 'Climate & Leadership');
  assert.equal(uploaded.length, 2);
  assert.ok(uploaded.every((c) => c.availableAsFile && c.pdfPath));

  const resumeOnly = filterCertificates(CERTIFICATES, 'Listed on Resume');
  assert.equal(resumeOnly.length, 2);
  assert.ok(resumeOnly.every((c) => !c.availableAsFile));
});

test('validateContactForm rejects empty and malformed inputs', () => {
  const emptyErrors = validateContactForm({
    name: '   ',
    email: '',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(hasContactErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const badEmailErrors = validateContactForm({
    name: 'Riya',
    email: 'not-an-email',
    subject: 'Website enquiry',
    message: 'I would like to talk about a portfolio site.',
  });
  assert.equal(Boolean(badEmailErrors.email), true);
  assert.equal(badEmailErrors.name, undefined);
});

test('validateContactForm accepts valid input and builds clean mailto URI', () => {
  const values = {
    name: 'Riya Kulkarni',
    email: 'riya@example.com',
    subject: 'Website Collaboration',
    message: 'Hello Atharva, I saw your work and would love to discuss a project.',
  };
  const errors = validateContactForm(values);
  assert.equal(hasContactErrors(errors), false);

  const href = buildMailtoHref(PROFILE.email, values);
  assert.ok(href.startsWith('mailto:usualatharva@gmail.com?'));
  assert.ok(href.includes('subject=Website%20Collaboration'));
  assert.ok(!href.includes('+'), 'spaces must use %20 rather than +');
});

test('personal and Atharva AI Studio social links remain strictly distinct', () => {
  assert.notEqual(
    PROFILE.personalSocials.instagram.url,
    PROFILE.studioSocials.instagram.url
  );
  assert.notEqual(
    PROFILE.personalSocials.facebook.url,
    PROFILE.studioSocials.facebook.url
  );
  assert.equal(PROFILE.personalSocials.instagram.handle, '@atharva.696');
  assert.equal(PROFILE.studioSocials.instagram.handle, '@darkblackai696');
});
