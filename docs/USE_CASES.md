# Use Cases

## UC-01: Visitor browses the portfolio

**Actor:** Recruiter, client, or developer  
**Flow:**
1. Lands on the home page
2. Reads the hero section and bio
3. Scrolls through stats, skills, services, featured projects, and experience
4. Clicks a featured project to view the detail page
5. Views screenshots, tech stack, features, and live demo link

---

## UC-02: Visitor views all projects

**Actor:** Recruiter or developer  
**Flow:**
1. Navigates to `/projects/all`
2. Searches by keyword or filters by tag
3. Switches between grid and list view
4. Sorts by newest, oldest, trending
5. Clicks a project card to open the detail page

---

## UC-03: Visitor reads a blog article

**Actor:** Developer or tech enthusiast  
**Flow:**
1. Navigates to `/blog`
2. Reads the featured post
3. Filters by tag or searches by keyword
4. Clicks an article card to open the article modal
5. Optionally clicks the external link to read on Dev.to or Medium

---

## UC-04: Visitor contacts the developer

**Actor:** Client or recruiter  
**Flow:**
1. Navigates to `/contact`
2. Fills in the contact form (name, email, message)
3. Submits the form
4. Receives a success toast notification

---

## UC-05: Visitor switches language

**Actor:** Arabic-speaking visitor  
**Flow:**
1. Clicks the language toggle in the navbar
2. All UI text switches to Arabic
3. Layout direction switches to RTL
4. Sidebar repositions to the left side

---

## UC-06: Visitor installs the PWA

**Actor:** Mobile or desktop user  
**Flow:**
1. Browser shows "Add to Home Screen" / install prompt
2. User accepts
3. App installs as a standalone app
4. App works offline using cached assets

---

## UC-07: Visitor views project on mobile

**Actor:** Mobile user  
**Flow:**
1. Opens the portfolio on a phone
2. Profile sidebar is hidden (desktop-only)
3. Mobile hero section shows contact and CV buttons
4. Social icons are shown inline
5. All pages are fully responsive

---

## UC-08: Developer forks and customizes the portfolio

**Actor:** Developer  
**Flow:**
1. Forks the repository
2. Edits `src/data/personal.ts` with their own name, bio, socials
3. Replaces images in `public/attachments/` and `public/projects/`
4. Edits `src/data/projects.ts` with their own projects
5. Runs `npm run dev` to preview
6. Runs `npm run build` and deploys to Netlify/Vercel

---

## UC-09: Visitor shares a project

**Actor:** Any visitor  
**Flow:**
1. Opens a project detail page
2. Clicks the Share button
3. Chooses Twitter, LinkedIn, Facebook, WhatsApp, or Copy Link
4. Link is shared or copied to clipboard with a toast confirmation

---

## UC-10: Visitor likes a project

**Actor:** Any visitor  
**Flow:**
1. Opens a project detail page
2. Clicks the heart (like) button
3. Like count increments
4. Toast notification confirms the like
5. Clicking again removes the like
