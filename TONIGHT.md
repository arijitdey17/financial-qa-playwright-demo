# Tonight, 20:15 block — 15-minute version

You do not need to write code tonight. The starter files are ready; your job is create, commit, push.

1. On github.com: New repository → name `financial-qa-playwright-demo` → Public → do NOT tick "Add a README" (one is included) → Create.
2. Unzip the starter kit, open a terminal in that folder, then:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: IBAN + payment status tests, Playwright setup, CI"
   git branch -M main
   git remote add origin https://github.com/<your-username>/financial-qa-playwright-demo.git
   git push -u origin main
   ```
3. Check the Actions tab — CI should go green. That green tick is the proof point your CV line points to.
4. Optional if energy remains (21:30 block): run `npm install && npm test` locally and screenshot the passing run for your notes.

If Git asks who you are: `git config --global user.name "Arijit Dey"` and `git config --global user.email "<your GitHub email>"`.
