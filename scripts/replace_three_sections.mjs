import fs from 'fs';

const f = 'src/content/dra-pages.ts';
const src = fs.readFileSync(f, 'utf8');

// Locate the credit-resources html string
const keyIdx = src.indexOf('"credit-resources":');
const htmlMarker = src.indexOf('html:', keyIdx);
const qStart = src.indexOf("'", htmlMarker);
// Find closing ',\n  },
const htmlContent = src.slice(qStart + 1);
const closeRel = htmlContent.indexOf("',\n  },");
const html = htmlContent.slice(0, closeRel);

// Boundaries: replace from cr-what section start to cr-client-band start
const replaceStart = html.indexOf('<section class="cr-what"');
const replaceEnd = html.indexOf('<section class="cr-client-band"', replaceStart);

if (replaceStart < 0 || replaceEnd < 0) {
  console.error('Cannot locate replacement boundaries');
  process.exit(1);
}

// The supplied CSS + HTML for the three sections
const newContent = `<style>  .dra-founder {
    --ink: #081a33;
    --ivory: #f5efe3;
    --gold: #c89c51;
    --dark-gold: #80591f;
    display: grid;
    grid-template-columns: 39% minmax(0, 1fr);
    background: var(--ivory);
    color: var(--ink);
    font: 1rem/1.5 Arial, sans-serif;
  }
  .dra-founder *, .dra-founder *::before { box-sizing: border-box; }
  .dra-founder__portrait { margin: 0; position: relative; min-height: 22rem; }
  .dra-founder__portrait img {
    display: block;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 33%;
  }
  .dra-founder__nameplate {
    position: absolute;
    inset: auto 1rem 1rem;
    width: fit-content;
    max-width: calc(100% - 2rem);
    padding: .65rem 1rem;
    border-radius: .8rem;
    background: #fffaf0;
    box-shadow: 0 2px 10px #081a3312;
    font-size: .82rem;
  }
  .dra-founder__nameplate strong {
    display: block;
    font: bold 1.35rem/1.2 Georgia, serif;
  }
  .dra-founder__copy {
    align-self: center;
    margin-block: 2rem;
    border-inline-start: 1px solid var(--gold);
    padding: .25rem clamp(1.5rem, 4vw, 4rem);
  }
  .dra-founder__label {
    margin: 0 0 .85rem;
    color: var(--dark-gold);
    font-weight: 700;
    letter-spacing: .16em;
    text-transform: uppercase;
  }
  .dra-founder__label::after {
    content: "";
    display: block;
    width: 3.5rem;
    height: 2px;
    margin-top: .45rem;
    background: var(--gold);
  }
  .dra-founder h2 {
    margin: 0 0 .55rem;
    font: 600 clamp(2rem, 4vw, 4.25rem)/1.06 Georgia, serif;
    letter-spacing: -.04em;
  }
  .dra-founder__description {
    margin: 0;
    font-size: clamp(1rem, 1.5vw, 1.3rem);
  }
  .dra-founder__signature {
    width: fit-content;
    max-width: 100%;
    margin: .9rem 0 .4rem;
    border-bottom: 2px solid var(--gold);
    padding-right: 1.25rem;
    font: italic clamp(1.9rem, 3.7vw, 3.8rem)/1.25 "Segoe Script", "Brush Script MT", cursive;
  }
  .dra-founder__title {
    margin: 0;
    font-size: clamp(.7rem, 1.05vw, .95rem);
    letter-spacing: .065em;
    text-transform: uppercase;
  }
  @media (max-width: 690px) {
    .dra-founder { grid-template-columns: 1fr; }
    .dra-founder__portrait { min-height: clamp(16rem, 75vw, 25rem); }
    .dra-founder__copy { margin: 0; padding: 1.5rem; border-inline-start: 0; border-top: 1px solid var(--gold); }
  }


    .dra-diy-steps {
      --dra-navy: #0a192e;
      --dra-gold: #d3b483;
      --dra-ivory: #f6f2e7;
      color: var(--dra-navy);
      background: var(--dra-ivory);
      padding: clamp(.7rem, 1.4vw, 1rem) clamp(1rem, 3.8vw, 3rem);
      font: 1rem/1.5 Arial, sans-serif;
    }
    .dra-diy-steps *, .dra-diy-steps *::after { box-sizing: border-box; }
    .dra-diy-steps__heading {
      display: flex;
      align-items: center;
      gap: clamp(.75rem, 2vw, 1.65rem);
      margin: 0 auto .65rem;
      max-width: 76rem;
      text-align: center;
      font: 800 clamp(1.25rem, 2.35vw, 1.875rem)/1.12 Arial, sans-serif;
    }
    .dra-diy-steps__heading::before, .dra-diy-steps__heading::after {
      content: "";
      flex: 1 1 1rem;
      height: 1px;
      background: var(--dra-gold);
    }
    .dra-diy-steps__list {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 2.5rem;
      max-width: 76rem;
      margin: 0 auto;
      padding: 0;
      list-style: none;
    }
    .dra-diy-steps__card {
      position: relative;
      display: flex;
      align-items: center;
      padding: .55rem .75rem .55rem 2.05rem;
      min-height: 4.5rem;
      border: 1px solid #e5d9c5;
      border-radius: .75rem;
      background: #fffdf8;
      box-shadow: 0 3px 7px #0a192e12;
    }
    .dra-diy-steps__number {
      position: absolute;
      top: .35rem;
      left: .4rem;
      display: grid;
      place-items: center;
      width: 1.25rem;
      height: 1.25rem;
      border-radius: 50%;
      background: var(--dra-navy);
      color: #f6f2e7;
      font-size: .72rem;
      font-weight: 700;
    }
    .dra-diy-steps__card h3 {
      margin: 0 0 .25rem;
      font: 800 1.05rem/1.1 Arial, sans-serif;
    }
    .dra-diy-steps__card p {
      margin: 0;
      font-size: .79rem;
      line-height: 1.24;
    }
    .dra-diy-steps__arrow {
      position: absolute;
      top: 50%;
      left: calc(100% + 1.25rem);
      transform: translate(-50%, -50%);
      font-size: 1.35rem;
    }
    @media (max-width: 790px) {
      .dra-diy-steps__list { grid-template-columns: 1fr; gap: .85rem; }
      .dra-diy-steps__card { min-height: 4.5rem; }
      .dra-diy-steps__arrow { display: none; }
    }
  

.dra-credit-options {
  --navy: #0a192e;
  --gold: #d3b483;
  --ivory: #f6f2e7;
  background: var(--ivory);
  color: var(--navy);
  padding: clamp(1.5rem, 3vw, 2.75rem) clamp(1rem, 3vw, 2.5rem);
  font: 1rem/1.45 Arial, sans-serif;
}
.dra-credit-options *, .dra-credit-options *::before, .dra-credit-options *::after {
  box-sizing: border-box;
}
.dra-credit-options__layout {
  display: grid;
  grid-template-columns: minmax(0, 2.1fr) minmax(0, 1fr);
  gap: clamp(1rem, 2vw, 1.75rem);
  align-items: center;
  max-width: 86rem;
  margin-inline: auto;
}
.dra-credit-options h2, .dra-credit-options h3, .dra-credit-options p { margin: 0; }
.dra-credit-options__heading {
  display: flex;
  align-items: center;
  gap: .7rem;
  font-size: clamp(1.4rem, 2.5vw, 2.25rem);
  line-height: 1.12;
  text-align: center;
}
.dra-credit-options__heading::before, .dra-credit-options__heading::after {
  content: "";
  flex: 1 1 1rem;
  height: 1px;
  background: var(--gold);
}
.dra-credit-options__columns {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr)) minmax(0, 1.15fr);
  margin-top: 1.15rem;
}
.dra-credit-options__item { padding: .2rem clamp(.65rem, 1.2vw, 1.15rem); }
.dra-credit-options__item + .dra-credit-options__item { border-inline-start: 1px solid var(--gold); }
.dra-credit-options__item h3 { font-size: clamp(1rem, 1.35vw, 1.25rem); line-height: 1.13; }
.dra-credit-options__item p, .dra-credit-options__service p {
  margin-top: .55rem;
  font-size: .92rem;
}
.dra-credit-options__item .dra-credit-options__price {
  margin-top: .3rem;
  font-size: 1rem;
  font-weight: 700;
}
.dra-credit-options__service {
  border: 1px solid var(--gold);
  border-radius: .85rem;
  padding: clamp(1rem, 2vw, 1.6rem);
  background: #fbf7ef;
}
.dra-credit-options__service h2 { font-size: clamp(1.25rem, 2vw, 1.85rem); line-height: 1.12; }
.dra-credit-options .dra-credit-options__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .4rem;
  margin-top: .85rem;
  padding: .65rem .85rem;
  min-height: 44px;
  border-radius: .55rem;
  background: var(--gold);
  color: var(--navy);
  font-size: .875rem;
  line-height: 1.2;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
}
.dra-credit-options .dra-credit-options__button--service {
  background: var(--navy);
  color: #fff;
}
.dra-credit-options .dra-credit-options__button:hover { text-decoration: underline; }
.dra-credit-options .dra-credit-options__button:focus-visible {
  outline: 2px solid var(--navy);
  outline-offset: 3px;
}
@media (max-width: 1000px) {
  .dra-credit-options__layout { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 580px) {
  .dra-credit-options__columns { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 1rem; }
  .dra-credit-options__item:nth-child(odd) { border-inline-start: 0; padding-inline-start: 0; }
}

</style>
<section class="dra-founder" aria-labelledby="dra-founder-heading">
  <figure class="dra-founder__portrait">
    <img src="data:image/webp;base64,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" alt="Deneshia Renee, founder of DRA Tax &amp; Financial Solutions">
    <figcaption class="dra-founder__nameplate">
      <strong>Deneshia Renee</strong>
      Founder, DRA Tax &amp; Financial Solutions
    </figcaption>
  </figure>
  <div class="dra-founder__copy">
    <p class="dra-founder__label">What We Do</p>
    <h2 id="dra-founder-heading">Credit guidance without judgment.</h2>
    <p class="dra-founder__description">I\u2019ll help you understand your credit and figure out where to start.</p>
    <p class="dra-founder__signature" aria-hidden="true">Deneshia Renee</p>
    <p class="dra-founder__title" aria-hidden="true">Founder, DRA Tax &amp; Financial Solutions</p>
  </div>
</section>
<section class="dra-diy-steps" aria-labelledby="dra-diy-steps-heading">
    <h2 class="dra-diy-steps__heading" id="dra-diy-steps-heading">How Our DIY Program Works</h2>
    <ol class="dra-diy-steps__list" role="list">
      <li class="dra-diy-steps__card">
        <span class="dra-diy-steps__number" aria-hidden="true">1</span>
        <div>
          <h3>Learn</h3>
          <p>Get the tools and knowledge to understand your credit.</p>
        </div>
        <span class="dra-diy-steps__arrow" aria-hidden="true">\u2192</span>
      </li>
      <li class="dra-diy-steps__card">
        <span class="dra-diy-steps__number" aria-hidden="true">2</span>
        <div>
          <h3>Plan</h3>
          <p>Create a personalized credit repair plan that fits your goals.</p>
        </div>
        <span class="dra-diy-steps__arrow" aria-hidden="true">\u2192</span>
      </li>
      <li class="dra-diy-steps__card">
        <span class="dra-diy-steps__number" aria-hidden="true">3</span>
        <div>
          <h3>Take Action</h3>
          <p>Use proven steps to dispute, update, and improve your credit.</p>
        </div>
      </li>
    </ol>
  </section>
<section class="dra-credit-options" aria-labelledby="dra-credit-options-heading">
  <div class="dra-credit-options__layout">
    <div>
      <h2 class="dra-credit-options__heading" id="dra-credit-options-heading">Why Choose DIY Credit Repair?</h2>
      <div class="dra-credit-options__columns">
        <div class="dra-credit-options__item">
          <h3>Keep More of Your Money</h3>
          <p>A budget-friendly way to take control of your credit.</p>
        </div>
        <div class="dra-credit-options__item">
          <h3>Learn It, Own It</h3>
          <p>Gain the knowledge and confidence to manage your credit for the long term.</p>
        </div>
        <div class="dra-credit-options__item">
          <h3>A Clear Path, Step by Step</h3>
          <p>Follow a guided process that shows you what to do next.</p>
        </div>
        <div class="dra-credit-options__item">
          <h3>DIY Credit Repair Kit</h3>
          <p class="dra-credit-options__price">$77/month</p>
          <p>Get the tools, resources, and guidance to get started.</p>
          <a class="dra-credit-options__button" href="/credit-repair.html">Get the DIY Kit <span aria-hidden="true">\u2192</span></a>
        </div>
      </div>
    </div>
    <div class="dra-credit-options__service">
      <h2>Prefer We Handle It All For You?</h2>
      <p>Let our team take care of the credit restoration process from start to finish.</p>
      <a class="dra-credit-options__button dra-credit-options__button--service" href="/full-service-credit-repair.html">Explore Full-Service Credit Restoration <span aria-hidden="true">\u2192</span></a>
    </div>
  </div>
</section>
`;

// Build the new html string
const newHtml = html.slice(0, replaceStart) + newContent + html.slice(replaceEnd);

// Verify prefix and suffix outside the replaced range are identical
const oldPrefix = html.slice(0, replaceStart);
const oldSuffix = html.slice(replaceEnd);
const newPrefix = newHtml.slice(0, replaceStart);
const newSuffix = newHtml.slice(replaceStart + newContent.length);

if (oldPrefix !== newPrefix) {
  console.error('PREFIX MISMATCH — aborting');
  process.exit(1);
}
if (oldSuffix !== newSuffix) {
  console.error('SUFFIX MISMATCH — aborting');
  process.exit(1);
}

console.log('Prefix/suffix verified identical');
console.log('Old range length:', replaceEnd - replaceStart);
console.log('New content length:', newContent.length);

// Write back — escape single quotes in the new content only
const escapedNewHtml = newHtml.replace(/'/g, "\\'");
const newSrc = src.slice(0, qStart + 1) + escapedNewHtml + src.slice(qStart + 1 + html.length);

// Verify the closing pattern is intact
if (!newSrc.includes("',\n  },", qStart)) {
  console.error('Closing pattern broken — aborting');
  process.exit(1);
}

fs.writeFileSync(f, newSrc);
console.log('File written successfully');
console.log('Has dra-founder:', newHtml.includes('dra-founder'));
console.log('Has dra-diy-steps:', newHtml.includes('dra-diy-steps'));
console.log('Has dra-credit-options:', newHtml.includes('dra-credit-options'));
console.log('Has cr-what:', newHtml.includes('cr-what'));
console.log('Has diy-easy-section:', newHtml.includes('diy-easy-section'));
console.log('Has dra-why-section:', newHtml.includes('dra-why-section'));
console.log('Has dra-conv-sec:', newHtml.includes('dra-conv-sec'));