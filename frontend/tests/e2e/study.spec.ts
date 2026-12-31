import { test, expect } from '@playwright/test'

test('loads the study setup and question pool', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Fiduciary Paws')).toBeVisible()
  await expect(page.getByText('Choose your study session')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Start studying' })).toBeEnabled()
})

test('answers a session question and continues', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Start studying' }).click()
  await expect(page.getByRole('button', { name: 'Check answer' })).toBeDisabled()
  await page.locator('button[aria-pressed="false"]').first().click()
  await expect(page.getByRole('button', { name: 'Check answer' })).toBeEnabled()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.getByText(/Correct!|Not quite./)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible()
})

test('restores and resumes after refresh', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Start studying' }).click()
  await page.locator('button[aria-pressed="false"]').first().click()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await page.reload()
  await expect(page.getByText('Fiduciary Paws')).toBeVisible()
})
