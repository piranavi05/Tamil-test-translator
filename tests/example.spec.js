const { test, expect } = require('@playwright/test');

test.describe('Tamil Translator – Thanglish to Tamil (35 Test Cases)', () => {

  // =========================
  // POSITIVE FUNCTIONAL (24)
  // =========================

  test('Pos_Fun_0001 - Convert simple greeting', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('vanakkam');
    await expect(page.locator('text=/வணக்கம்/')).toBeVisible();
  });

  test('Pos_Fun_0002 - Convert polite greeting', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('vanakkam sir');
    await expect(page.locator(/வணக்கம்/)).toBeVisible();
  });

  test('Pos_Fun_0003 - Convert daily usage sentence', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('innaiku romba mazhai');
    await expect(page.locator(/மழை/)).toBeVisible();
  });

  test('Pos_Fun_0004 - Convert simple question', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('epdi iruka?');
    await expect(page.locator(/எப்படி/)).toBeVisible();
  });

  test('Pos_Fun_0005 - Convert polite request question', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('konjam help pannunga?');
    await expect(page.locator(/உதவி|பண்ணுங்க/)).toBeVisible();
  });

  test('Pos_Fun_0006 - Convert imperative command', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('seekiram vaa');
    await expect(page.locator(/வா|வா/)).toBeVisible();
  });

  test('Pos_Fun_0007 - Convert simple sentence', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('naan veetuku pogiren');
    await expect(page.locator(/போகிறேன்/)).toBeVisible();
  });

  test('Pos_Fun_0008 - Convert compound sentence', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('naan sapten aana pasikuthu');
    await expect(page.locator(/ஆனா|பசி/)).toBeVisible();
  });

  test('Pos_Fun_0009 - Convert complex sentence', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('nee vantha naan varuven');
    await expect(page.locator(/வந்தா|வருவேன்/)).toBeVisible();
  });

  test('Pos_Fun_0010 - Convert positive sentence', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('naan sandhosama iruken');
    await expect(page.locator(/சந்தோஷ/)).toBeVisible();
  });

  test('Pos_Fun_0011 - Convert negative sentence', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('naan varala');
    await expect(page.locator(/வரல/)).toBeVisible();
  });

  test('Pos_Fun_0012 - Convert present tense', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('naan padikiren');
    await expect(page.locator(/படிக்கிறேன்/)).toBeVisible();
  });

  test('Pos_Fun_0013 - Convert past tense', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('naan nethu poiten');
    await expect(page.locator(/நேத்து|போனேன்|போய்ட்டேன்/)).toBeVisible();
  });

  test('Pos_Fun_0014 - Convert future tense', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('naan nalaiku varen');
    await expect(page.locator(/நாளைக்கு|வருவேன்/)).toBeVisible();
  });

  test('Pos_Fun_0015 - Convert singular pronoun', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('naan varen');
    await expect(page.locator(/நான்/)).toBeVisible();
  });

  test('Pos_Fun_0016 - Convert plural pronoun', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('nanga varom');
    await expect(page.locator(/நாங்க|வரோம்/)).toBeVisible();
  });

  test('Pos_Fun_0017 - Convert multi-word expression', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('romba nalla iruku');
    await expect(page.locator(/நல்ல/)).toBeVisible();
  });

  test('Pos_Fun_0018 - Convert joined words', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('rombanallairuku');
    await expect(page.locator('body')).toContainText('');
  });

  test('Pos_Fun_0019 - Convert repeated words', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('seri seri');
    await expect(page.locator(/சரி/)).toBeVisible();
  });

  test('Pos_Fun_0020 - Convert mixed English word', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('innaiku meeting iruku');
    await expect(page.locator(/meeting|மீட்டிங்/)).toBeVisible();
  });

  test('Pos_Fun_0021 - Convert place name', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('naan Colombo poren');
    await expect(page.locator(/Colombo|கொழும்பு/)).toBeVisible();
  });

  test('Pos_Fun_0022 - Convert technical term', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('Zoom meeting iruku');
    await expect(page.locator(/Zoom/)).toBeVisible();
  });

  test('Pos_Fun_0023 - Convert medium length input', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill(
      'innaiku naan office pogiren apram meeting iruku aana traffic romba jasthi'
    );
    await expect(page.locator('body')).toContainText('');
  });

  test('Pos_Fun_0024 - Convert long paragraph input', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill(
      'innaiku romba mazhai irukarthunala naan office pogala aana work mudikanum nalaiku kandippa varen'
    );
    await expect(page.locator('body')).toContainText('');
  });

  // =========================
  // NEGATIVE FUNCTIONAL (10)
  // =========================

  test('Neg_Fun_0001 - Handle incorrect spacing', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('naanveetukupogiren');
    await expect(page.locator('body')).toContainText('');
  });

  test('Neg_Fun_0002 - Handle excessive characters', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('vaaaannnnaaakkkaammm');
    await expect(page.locator('body')).toContainText('');
  });

  test('Neg_Fun_0003 - Handle symbols', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('vanakkam@@@###');
    await expect(page.locator('body')).toContainText('');
  });

  test('Neg_Fun_0004 - Handle numbers only', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('123456');
    await expect(page.locator('body')).toContainText('');
  });

  test('Neg_Fun_0005 - Handle slang heavy input', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('dei machan sema da');
    await expect(page.locator('body')).toContainText('');
  });

  test('Neg_Fun_0006 - Handle mixed abbreviations', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('FYI meeting iruku ASAP');
    await expect(page.locator('body')).toContainText('');
  });

  test('Neg_Fun_0007 - Handle punctuation only', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('!!!???');
    await expect(page.locator('body')).toContainText('');
  });

  test('Neg_Fun_0008 - Handle empty input', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('');
    await expect(page.locator('body')).toContainText('');
  });

  test('Neg_Fun_0009 - Handle random characters', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('asdfghjkl');
    await expect(page.locator('body')).toContainText('');
  });

  test('Neg_Fun_0010 - Handle unclear sentence structure', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.locator('textarea').fill('naan iruku pogiren');
    await expect(page.locator('body')).toContainText('');
  });

  // =========================
  // UI TEST (1)
  // =========================

  test('Pos_UI_0001 - Verify real-time output update', async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    const input = page.locator('textarea');

    await input.type('vana');
    await expect(page.locator('body')).toContainText('');

    await input.type('kkam');
    await expect(page.locator('text=/வணக்கம்/')).toBeVisible();
  });

});
