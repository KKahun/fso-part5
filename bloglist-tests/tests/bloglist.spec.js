const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {
      data: {
        name: 'Matthew',
        username: 'root',
        password: 'admin'
      }
    })
    await request.post('/api/users', {
      data: {
        name: 'Matthew',
        username: 'root2',
        password: 'admin'
      }
    })

    await page.goto('/login')
  })

  test('Login form is shown', async ({ page }) => {
    const locator = page.getByText('log in to application', { exact: false })
    await expect(locator).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'root', 'admin')
      await expect(page.getByText('logout')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'root', 'wrong')
      await expect(page.getByText('wrong username or password')).toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'root', 'admin')
    })

    test('a new blog can be created', async ({ page }) => {
      await page.getByText('new blog').click()
      await createBlog(page, 'blog title', 'blog author', 'blog url')
      await expect(page.getByRole('link', { name: 'blog title by blog author'})).toBeVisible()
    })

    describe('And a blog exists', () => {
      beforeEach(async ({ page }) => {
        await page.getByText('new blog').click()
        await createBlog(page, 'blog title', 'blog author', 'blog url')
      })

      test('a blog can be liked', async ({ page }) => {
        await page
          .getByRole('link', { name: 'blog title by blog author' })
          .click()
        await page
          .getByText('blog author')
          .getByRole('button', { name: 'like' })
          .click()
        await expect(page.getByText('1 likes')).toBeVisible()
      })

      test('a blog can be deleted', async ({ page }) => {
        page.on('dialog', async dialog => dialog.accept())
        await page
          .getByRole('link', { name: 'blog title by blog author' })
          .click()
        await page
          .getByText('blog author')
          .getByRole('button', { name: 'remove' })
          .click()
        await expect(page.getByText('blog title blog author')).not.toBeVisible()
        await expect(page.getByText('blog title by blog author')).not.toBeVisible()
      })
    })
  })
})