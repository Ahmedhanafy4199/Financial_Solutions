import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('Application Data & Config Validation Tests', () => {
  test('servicesData.ts file exists and contains essential business sections', () => {
    const dataFilePath = path.resolve('src/data/servicesData.ts');
    assert.ok(fs.existsSync(dataFilePath), 'servicesData.ts should exist');
    
    const content = fs.readFileSync(dataFilePath, 'utf-8');
    assert.ok(content.includes('SERVICES_DATA'), 'SERVICES_DATA must be exported');
    assert.ok(content.includes('COMPANY_TYPES_DATA'), 'COMPANY_TYPES_DATA must be exported');
    assert.ok(content.includes('FAQ_DATA'), 'FAQ_DATA must be exported');
    assert.ok(content.includes('TESTIMONIALS_DATA'), 'TESTIMONIALS_DATA must be exported');
  });

  test('verifies all expected core services exist', () => {
    const content = fs.readFileSync(path.resolve('src/data/servicesData.ts'), 'utf-8');
    const expectedServiceIds = [
      'accounting-services',
      'auditing-services',
      'tax-services',
      'company-formation',
      'consulting-services'
    ];

    for (const id of expectedServiceIds) {
      assert.ok(
        content.includes(`id: '${id}'`),
        `Expected service ID '${id}' not found in servicesData.ts`
      );
    }
  });

  test('verifies all 4 company formation types exist', () => {
    const content = fs.readFileSync(path.resolve('src/data/servicesData.ts'), 'utf-8');
    const expectedTypes = ['llc', 'opc', 'jsc', 'sole'];

    for (const type of expectedTypes) {
      assert.ok(
        content.includes(`id: '${type}'`),
        `Expected company type '${type}' not found in servicesData.ts`
      );
    }
  });

  test('verifies contact channels in components match office details', () => {
    const footerContent = fs.readFileSync(path.resolve('src/components/Footer.tsx'), 'utf-8');
    assert.ok(footerContent.includes('+201093865290'), 'Phone number should be present');
    assert.ok(footerContent.includes('financialsoluation1919@gmail.com'), 'Email should be present');
    assert.ok(footerContent.includes('الدقي'), 'Office location should be present');
    assert.ok(footerContent.includes('SocialLinks'), 'SocialLinks should be rendered in Footer');
  });

  test('verifies social media links include facebook, instagram, linkedin, tiktok, and google', () => {
    const dataContent = fs.readFileSync(path.resolve('src/data/servicesData.ts'), 'utf-8');
    assert.ok(dataContent.includes('SOCIAL_LINKS'), 'SOCIAL_LINKS must be exported');
    for (const id of ['facebook', 'instagram', 'linkedin', 'tiktok', 'google']) {
      assert.ok(dataContent.includes(`id: '${id}'`), `Expected social link '${id}' in servicesData.ts`);
    }
  });
});
