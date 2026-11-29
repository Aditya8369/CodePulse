import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PhoneInputMobileViewportService } from './phone-input-mobile-viewport.service.ts';

test('PhoneInputMobileViewportService [L2-FORMS-FEEDBACK-015]', async (t) => {
  const service = new PhoneInputMobileViewportService();

  await t.test('provides bottom-sheet picker and taller inputs on mobile', () => {
    const mobile = service.formatMobilePhone('1234567890', 'US', 375);
    assert.equal(mobile.isValid, true);
    assert.equal(mobile.pickerPresentation, 'bottom-sheet');
    assert.equal(mobile.inputHeightClass, 'h-12 text-base');
  });

  await t.test('uses dropdown on desktop', () => {
    const desktop = service.formatMobilePhone('1234567890', 'US', 1024);
    assert.equal(desktop.pickerPresentation, 'dropdown');
    assert.equal(desktop.inputHeightClass, 'h-10 text-sm');
  });
});
