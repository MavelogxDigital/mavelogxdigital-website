---
client: Mavel's Corner
descriptor: Publication, podcast infrastructure and brand voice for a faith-lifestyle ministry
sector: In-house venture, faith lifestyle
services: [Web Design & Development, Podcast Production & Distribution, Brand Voice, Content Strategy]
year: "2026"
live: https://mavelscorner.blog
inHouse: true
order: 4
hero: /img/mavels-corner-v2-1280.webp
heroAlt: The Mavel's Corner homepage, a featured Christmas message beside a nativity scene and the verse Luke 2:10, set on cream under a deep teal masthead
lead: >
  Mavel's Corner is a faith-lifestyle publication. The problem here was editorial before it was
  visual. The work was a voice that could carry sustained writing without drifting, and a
  structure that made publishing a routine rather than a decision each time.
brief:
  - >
    Mavel's Corner is our own ministry brand, which is why it carries the hardest brief we
    have taken on. In-house there is no client to negotiate the scope down with and nothing
    to escalate to. You either solve it properly or you do not ship.
  - >
    The ask was deliberately unreasonable. Give an independent one-person ministry the same
    reach and the same product quality as a funded one. Three properties rather than one: a
    publication, a podcast with genuine distribution, and a native app on both stores. Built
    to a standard we would put a client's name on.
challenge:
  - >
    Independent ministries fail at digital for predictable reasons, and none of them are
    talent. Podcasting assumes a studio, a microphone, editing time and a monthly hosting
    fee. A mobile app assumes a development team, a backend, and running costs that climb
    with every new reader. Bible text assumes licensing written for organisations with legal
    departments.
  - >
    Each of those is a wall. Most ministries meet the first one and stop there.
  - >
    So the constraint was not treated as something to work around. It became the brief. Every
    architectural decision started from one question: what does this cost at scale, and can it
    cost nothing instead?
strategy:
  - >
    Offline first, not offline as a fallback. Anything that could run on the reader's own
    device was built to run there, as the primary path rather than a degraded mode when the
    signal drops. That one decision removed the running costs, the latency and the privacy
    problem at the same time.
  - >
    Automate the labour, never the voice. The ministry writes. Everything downstream of the
    writing happens without a human touching it, and no part of the automation touches the
    message itself.
  - >
    Design to the ceiling on purpose. Where a paid service was unavoidable, its free limit was
    treated as a hard architectural constraint from day one rather than something to discover
    in production. That shaped the navigation model, the caching and the feature boundaries
    across the whole Bible module.
  - >
    What we ruled out matters as much as what we shipped. One major translation was
    investigated and dropped: its licence excludes commercial use and a direct publisher
    agreement was not viable at this scale. A build log that lists only wins is a brochure.
identity:
  note: >
    A serif masthead against a sans interface, which signals publication rather than product.
    The ground alternates between a deep teal and a warm cream so a long read is never set on
    black. Gold carries the scripture bands and the editorial marks. The cyan is reserved for
    the two actions that matter, reading and asking for prayer.
  palette:
    - { name: Deep Teal, hex: "#0D2C31" }
    - { name: Near Black, hex: "#060F11" }
    - { name: Warm Cream, hex: "#FBF8F2" }
    - { name: Gold, hex: "#C8973A" }
    - { name: Cyan, hex: "#1B9AAA" }
  type:
    - Serif for the masthead, titles and scripture
    - Sans for navigation, body and controls
shots:
  - src: /img/mavels-corner-home-complete-960.webp
    w: 960
    h: 4738
    device: full
    alt: The complete Mavel's Corner homepage on a computer, from the featured message through the latest writing, the podcast, messages sorted by season, seven start-here messages and a closing invitation to ask for prayer
    caption: On a computer. The whole homepage, top to bottom. One featured message, the latest writing, the podcast, then a way in for every season.
  - src: /img/mavels-corner-blog-archive-desktop-1600.webp
    w: 1600
    h: 1380
    device: desktop
    alt: The blog on a computer, filters for all articles, Faith and Discipleship and Christian Living and Lifestyle with a search box, above a grid of six article cards each with a picture, category, title, excerpt, date, read time and an audio marker
    caption: On a computer. The blog archive, with category filters, search and a grid of articles, each one marked when it can be heard.
  - src: /img/mavels-corner-article-tablet-complete-600.webp
    w: 600
    h: 4524
    device: tablet
    scroll: true
    alt: A complete post on a tablet, The Silence Broke At Bethlehem, from the title and picture through the message to a row of related articles and the footer with links to listen on seven platforms
    caption: On a tablet. A whole post, top to bottom, with the title and picture first and related reading after.
  - src: /img/mavels-corner-podcast-phone-complete-271.webp
    w: 271
    h: 8000
    device: mobile
    scroll: true
    alt: The complete podcast page on a phone, from the show artwork and listen buttons through the latest episode and a choice of platforms to a list of earlier episodes and the footer
    caption: On a phone. The whole podcast page, top to bottom, from the latest episode to the full list.
decisions:
  - title: Writing becomes a podcast without anyone recording it
    body: >
      A devotional published on the site becomes a narrated episode and appears across seven
      listening platforms. No microphone was bought, no studio was booked, and no episode has
      been edited by hand. For a solo publisher that is the difference between a podcast
      being a weekly production commitment and a podcast being a byproduct of writing.
  - title: The prayer journal never leaves the phone
    body: >
      A prayer journal holds the most sensitive thing a faith app can hold. People write
      things in it they have told no one. The usual answer is to keep it on a server, encrypt
      it, and publish a policy explaining the encryption. We kept it on the device instead.
      There is no server copy to breach and no document asking anyone to take our word for
      it. That only works because it was decided before the architecture, not bolted on after.
  - title: Two Bible translations work with no signal at all
    body: >
      Five translations in total, two of them carried inside the app so they work with no
      connection whatsoever. Full text search and the random verse run against those two
      only, so the features a reader uses most can never depend on a network or a quota.
  - title: A positioning line that sets the editorial boundary
    body: >
      "Faith. Hope. Second Chances." sits inside the logo, so it is on every page without being
      repeated in the copy. Three words that tell a reader what the publication is about and,
      more usefully for the writer, what it is not. That is what keeps a personal blog from
      becoming a diary.
  - title: Reading and listening given equal weight
    body: >
      The homepage leads with one message and offers two ways in, "Read the message" and "Listen
      instead". The podcast has its own page with a choice of platform. Treating hearing as a
      peer of reading, rather than a footer link, is the editorial decision the design encodes.
  - title: A serif masthead against a sans body
    body: >
      The display type is set in a serif while the interface stays sans. That signals publication rather than product,
      the right register for writing meant to be read slowly.
outcome:
  - >
    The publication and the podcast are live. Writing goes up on a routine rather than as a
    decision each time, and every piece reaches seven listening platforms without anyone
    recording or editing anything.
  - >
    The app is not launched. Seven of ten build phases are complete, with device testing and
    store submission still ahead, and one feature waiting on a third party outside our
    control. We are publishing this while it is still in build because the decisions are the
    case study. Download numbers, when they come, will be the less interesting part.
pending:
  - "08 The build: app screenshots once the store build is ready. The captures here are the publication only."
  - "10 Outcome: numbers for the publication and the podcast, once there are any worth stating."
---
