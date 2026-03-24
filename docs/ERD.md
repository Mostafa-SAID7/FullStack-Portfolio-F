# Data Models (ERD)

This is a static site — all data is defined in TypeScript files under `src/data/`. There is no database. The models below describe the shape of the data.

---

## Project

```
Project {
  id:              number          -- unique identifier
  slug:            string          -- URL slug (/projects/:slug)
  title:           LocalizedString -- { en, ar }
  description:     LocalizedString -- short description
  longDescription: LocalizedString -- full detail text
  tech:            string[]        -- tech tags shown on cards
  techStack: {
    frontend:      string[]
    backend:       string[]
    devops:        string[]
  }
  categories:      LocalizedString[] -- e.g. Frontend, FullStack
  status:          LocalizedString -- Completed | In Progress
  year:            string
  phase:           LocalizedString -- Production | Beta | Initial
  type:            LocalizedString -- OpenSource | Client | Personal
  githubUrl:       string
  liveUrl:         string
  image:           string          -- path relative to public/
  gallery:         string[]        -- array of image paths
  featured:        boolean
  badge?:          "Trending" | "Featured" | "Latest"
  likes:           number
  views:           number
  comments:        number
}
```

---

## BlogPost

```
BlogPost {
  id:        number
  title:     LocalizedString
  excerpt:   LocalizedString
  content:   LocalizedString        -- full article body
  date:      string                 -- "YYYY-MM-DD"
  readTime:  string                 -- e.g. "5 min read"
  tags:      string[]
  source:    "Dev.to" | "Medium"
  sourceUrl: string
}
```

---

## Experience

```
Experience {
  id:      number
  title:   LocalizedString          -- job title
  company: LocalizedString
  period:  string                   -- e.g. "2023 – Present"
  tags:    string[]                 -- location / type tags
  isNew:   boolean
}
```

---

## Education

```
Education {
  id:          number
  degree:      LocalizedString
  institution: LocalizedString
  year:        string
  description: LocalizedString
  skills:      LocalizedString      -- array when getLocalized() called
  icon:        "graduation-cap" | "book" | "code"
}
```

---

## Reference

```
Reference {
  id:     number
  name:   LocalizedString
  title:  LocalizedString           -- job title of referee
  text:   LocalizedString           -- quote
  avatar: string                    -- 2-letter initials
}
```

---

## Skill

```
Skill {
  name:    LocalizedString
  iconKey: string                   -- key into SKILL_ICONS map
}
```

---

## Service

```
Service {
  title:       LocalizedString
  description: LocalizedString
}
```

---

## LocalizedString (shared type)

```
LocalizedString {
  en: string
  ar: string
}
```

---

## Relationships

```
Project  1──* ProjectComment   (PROJECT_COMMENTS[project.id])
Project  1──* KeyFeature       (KEY_FEATURES[project.slug])
Project  1──* ChangelogEntry   (CHANGELOG[project.slug])
Project  1──* UpdateEntry      (UPDATES[project.slug])
Project  1──1 WireframeData    (WIREFRAME_DATA[project.slug])
```
