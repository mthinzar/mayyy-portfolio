# May's Portfolio (React + Vite)

The code version of the "PD" page in the **Mayyy** Figma file: Loading intro, Home, About, Portfolio, Achievements and Contact.

## Run it on your laptop

You need Node.js 18 or newer.

```bash
npm install      # first time only
npm run dev      # opens http://localhost:5173
```

The loading animation plays once per browser tab. Open a new tab to see it again.

Pages use hash links: `#/about`, `#/portfolio`, `#/achievements`, `#/contact`.

## Where to edit things

| I want to change…                               | Edit this file                         |
| ----------------------------------------------- | -------------------------------------- |
| Resume link, email, LinkedIn, GitHub            | `src/config.js`                        |
| Project text, tech tags, "My contribution"      | `src/data/projects.js`                 |
| Achievements, the 17 "Spin the Arc" cards       | `src/data/achievements.js`             |
| Story book chapters                             | `src/components/about/StoryBook.jsx`   |
| Timeline milestones (replace the `20XX` years)  | `src/components/about/Timeline.jsx`    |
| Skill folders                                   | `src/components/about/SkillsFolder.jsx`|
| Colours and fonts                               | `src/styles/global.css` (top of file)  |
| Images                                          | `public/assets/` (keep the same names) |

Anything that still says **"Add …"** or **"20XX"** shows up in gold so it's easy to spot and fill in.

## Folder guide

```
public/assets/            all images (exported from Figma)
src/
  App.jsx                 loading intro + page switching
  router.js               tiny hash router (#/about …)
  config.js               links + resume + form settings
  data/                   projects + achievements content
  components/
    Nav, Footer, Loading, Modal, ProjectCard, CaseStudyModal
    home/                 Hero (flapping butterfly), Expertise, FeaturedProjects
    about/                StoryBook (page turn), Timeline (scroll box), SkillsFolder (tabs)
    achievements/         SpinArc (17-card wheel: arrows, drag, keyboard, click a card)
  pages/                  Home, About, Portfolio, Achievements, Contact
```

## Contact form

The form works without a server. By default it opens the visitor's email app with their message filled in. To receive messages directly:

1. Make a free form at formspree.io.
2. Paste its URL into `FORM_ENDPOINT` in `src/config.js`.

The form then sends in the background and shows the "Message sent" pop-up.

## Put it online (free)

1. Push this folder to a GitHub repo.
2. On vercel.com, choose **Add New Project**, import the repo, then click **Deploy**. Vercel detects Vite automatically.
