import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { industries, industryImg, problems, solutions, track, CAL_URL, contact } from './content.js'

const Arrow = ({ to, children }) => <Link to={to} className="arrow">{children} <span>→</span></Link>

// Image that fades from blurred to sharp once loaded (som.com "preload" effect).
function Img({ className = '', ...p }) {
  const r = useRef(null)
  const [ld, setLd] = useState(false)
  useEffect(() => { if (r.current?.complete) setLd(true) }, [])
  return <img ref={r} className={`bu ${ld ? 'ld' : ''} ${className}`} onLoad={() => setLd(true)} {...p} />
}

// slides: [{ label, title, cta: [to, text] }] — crossfading headlines with dots, like som.com's hero.
function Hero({ label, title, children, video, img, slides, scrub, pin }) {
  const v = useRef(null)
  const sec = useRef(null)
  // som.com-style: hero stays fixed while the page scrolls over it; --h (0→1) dims it and fades its text.
  useEffect(() => {
    if (!pin) return
    const el = sec.current
    let raf = 0
    const f = () => { raf = 0; el.style.setProperty('--h', Math.min(1, scrollY / (innerHeight * 0.55)).toFixed(4)) }
    const on = () => { raf ||= requestAnimationFrame(f) }
    f()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [pin])
  // Mercury-style: hero stays pinned while scroll drives --p (0→1): image pushes in, text fades out.
  useEffect(() => {
    if (!scrub || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = sec.current
    let raf = 0
    const f = () => {
      raf = 0
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight)))
      el.style.setProperty('--p', p.toFixed(4))
    }
    const on = () => { raf ||= requestAnimationFrame(f) }
    f()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [scrub])
  const [playing, setPlaying] = useState(true)
  const [cur, setCur] = useState(0)
  // phones get the 720p file, everything else 1080p (<source media> isn't supported on <video>)
  const [src] = useState(() => (matchMedia('(max-width: 860px)').matches ? '/hero-720.mp4' : '/hero-1080.mp4'))
  const list = slides || [{ label, title }]
  useEffect(() => {
    if (!playing || list.length < 2) return
    const t = setInterval(() => setCur((c) => (c + 1) % list.length), 7000)
    return () => clearInterval(t)
  }, [playing, list.length])
  // Sound on from the start. Browsers block sound on autoplay for first-time visitors, so if that
  // happens the video plays muted and the sound switches on at the first click/tap/key press.
  useEffect(() => {
    const el = v.current
    if (!el) return
    el.muted = false
    el.play().catch(() => { el.muted = true; el.play().catch(() => {}) })
    const unlock = () => { if (el.muted) { el.muted = false; el.play().catch(() => {}) } }
    const ev = ['pointerdown', 'keydown', 'touchstart', 'wheel']
    ev.forEach((e) => addEventListener(e, unlock, { once: true, passive: true }))
    return () => ev.forEach((e) => removeEventListener(e, unlock))
  }, [])
  const toggle = () => { const el = v.current; if (el) el.paused ? el.play() : el.pause(); setPlaying(!playing) }
  return (
    <section ref={sec} className={`hero ${video ? 'hero-video' : ''} ${scrub ? 'scrub' : ''} ${pin ? 'pin' : ''}`}>
     <div className="hero-in">
      {video && <video ref={v} src={src} loop playsInline preload="auto" poster="/poster.jpg" />}
      {img && <Img className="hero-img" src={`/img/${img}.jpg`} alt="" fetchpriority="high" />}
      {scrub && <div className="hero-vig" />}
      {scrub && <div className="hero-fog" />}
      <div className="hero-shade" />
      {pin && <div className="hero-dim" />}
      <div className="wrap hero-txt">
        <div className="slides">
          {list.map((s, i) => (
            <div className={`slide ${i === cur ? 'on' : ''}`} key={i} aria-hidden={i !== cur}>
              <div className="label">{s.label}</div>
              <h1 {...(i !== cur && { 'aria-hidden': true })}>{s.title}</h1>
              {s.cta ? <Arrow to={s.cta[0]}>{s.cta[1]}</Arrow> : i === 0 && children}
            </div>
          ))}
        </div>
        {list.length > 1 && (
          <div className="dots">{list.map((_, i) => <button key={i} className={i === cur ? 'on' : ''} onClick={() => setCur(i)} aria-label={`Slide ${i + 1}`} />)}</div>
        )}
      </div>
      {video && <button className="pause" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>{playing ? '❚❚' : '▶'}</button>}
     </div>
    </section>
  )
}

const Statement = ({ n, label, children }) => (
  <section className="sec"><div className="wrap rv">
    <div className="num">{n}/ <span>{label}</span></div>
    <p className="statement">{children}</p>
  </div></section>
)

// Illustrative dashboard shown on the laptop screen (sample figures, not real data).
function Dash() {
  const kpis = [['Received', '100.0 t', 'raw material in'], ['Used in production', '91.4 t', '91% of intake'], ['Wasted', '1.8 t', 'within tolerance'], ['In stock', '6.8 t', 'matches the count']]
  const stock = [['Maize', '6.9 t', '6.8 t', '0.1 t'], ['Bran', '2.1 t', '2.1 t', '—'], ['Packaging', '4,200', '4,200', '—']]
  const owed = [['Customer A', 'KES 1.2M', '14 days'], ['Customer B', 'KES 640K', '9 days'], ['Customer C', 'KES 310K', '3 days']]
  return (
    <div className="dash">
      <div className="d-top"><b>DIGISRUPT</b><span>Factory overview · Today</span><i>Sample data</i></div>
      <div className="d-kpis">{kpis.map(([a, b, c]) => <div className="d-card" key={a}><small>{a}</small><strong>{b}</strong><em>{c}</em></div>)}</div>
      <div className="d-row">
        <div className="d-card"><h4>Production output</h4><div className="bars">{[62, 80, 55, 90, 72, 84, 68].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}</div></div>
        <div className="d-card"><h4>Stock: system vs counted</h4>
          {stock.map(([n, a, b, d]) => <div className="d-line" key={n}><span>{n}</span><span>{a}</span><span>{b}</span><span className={d === '—' ? '' : 'flag'}>{d}</span></div>)}
        </div>
      </div>
      <div className="d-row">
        <div className="d-card"><h4>Orders to cash</h4>
          {[['Dispatched', 100], ['Invoiced', 96], ['Paid', 71]].map(([n, v]) => <div className="d-prog" key={n}><span>{n}</span><i><b style={{ width: `${v}%` }} /></i><span>{v}%</span></div>)}
        </div>
        <div className="d-card"><h4>Who owes you</h4>
          {owed.map(([n, a, d]) => <div className="d-line d-owed" key={n}><span>{n}</span><span>{a}</span><span>{d}</span></div>)}
        </div>
      </div>
    </div>
  )
}

// Mercury-style journey: pinned misty landscape, a laptop on a desk; scrolling pushes in until the
// laptop screen (the dashboard) fills the page and becomes the next thing you see.
function LaptopScene() {
  const sec = useRef(null), lap = useRef(null), txt = useRef(null), bg = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const s = sec.current, l = lap.current, t = txt.current, b = bg.current
    const clamp = (x) => Math.min(1, Math.max(0, x))
    let raf = 0
    const f = () => {
      raf = 0
      const vh = innerHeight, vw = innerWidth, mob = vw <= 860
      const p = clamp(-s.getBoundingClientRect().top / (s.offsetHeight - vh))
      const s0 = (mob ? vw * 0.74 : Math.min(vw * 0.46, 760)) / l.offsetWidth
      const e = clamp((p - 0.06) / 0.78); const k = e * e * (3 - 2 * e)
      const F = Math.min(1, (1.65 * vh) / vw) // wide, short windows: stop slightly short of full-bleed so the dashboard isn't cropped
      l.style.transform = `translate3d(0,${(mob ? 0.07 : 0.06) * vh * (1 - k)}px,0) scale(${s0 + (F - s0) * k})`
      l.style.setProperty('--k', k.toFixed(3))
      t.style.opacity = clamp(1 - p / 0.2); t.style.transform = `translateY(${-p * 80}px)`
      b.style.transform = `scale(${1 + 0.16 * p})`
      s.style.setProperty('--p', p.toFixed(4))
    }
    const on = () => { raf ||= requestAnimationFrame(f) }
    f()
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])
  return (
    <section className="lapscene" ref={sec} aria-label="Your factory on one screen">
      <div className="lap-stage">
        <div className="lap-bg" ref={bg} />
        <div className="lap-shade" />
        <div className="hero-fog" />
        <div className="lap-mist" />
        <div className="lap-desk" />
        <div className="lap-txt wrap" ref={txt}>
          <div className="label">Reliable information</div>
          <h2>See your whole factory from one screen.</h2>
        </div>
        <div className="lap" ref={lap}>
          <div className="screen"><Dash /><div className="glare" /></div>
          <div className="lap-base" />
        </div>
      </div>
    </section>
  )
}

// Cards that scroll up over the pinned hero (som.com's news row): label, photo, title, rule, text.
function Featured() {
  const list = useRef(null)
  const go = (d) => { const l = list.current; l.scrollBy({ left: d * l.firstElementChild.offsetWidth, behavior: 'smooth' }) }
  return (
    <section className="feat">
      <div className="wrap">
        <div className="feat-list" ref={list}>
          {[0, 4, 2, 7].map((i) => (
            <Link to="/industries" className="fcard rv" key={i}>
              <Img src={`/img/${industryImg[i]}.jpg`} alt={industries[i][0]} loading="lazy" />
              <div className="label">Industry</div>
              <h3>{industries[i][0]}</h3>
              <hr />
              <p>{industries[i][1].split('. ')[0]}.</p>
            </Link>
          ))}
        </div>
        <div className="feat-nav">
          <button onClick={() => go(-1)} aria-label="Previous">←</button>
          <button onClick={() => go(1)} aria-label="Next">→</button>
        </div>
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <Hero video pin slides={[
        { label: 'Manufacturing software', title: "You shouldn't have to be at the factory every day to know what's going on.", cta: ['/book', "Let's talk about your business"] },
        { label: 'The problem', title: "Things don't always add up. And sometimes, nobody can tell you why.", cta: ['/solutions', 'See how we help'] },
        { label: "The owner's freedom", title: "What's happening in your factory when you're not there?", cta: ['/book', 'Book a discovery call'] },
      ]} />

      <Featured />

      <Statement n="01" label="What we do">
        Digisrupt Technologies is a software development firm that specializes in <u>manufacturing businesses</u>, helping them run better and stay in control as they grow.
        <small>We work with factories, mills and processing businesses to improve how they manage production, stock, purchasing, sales and finances. Our work helps business owners get reliable information, reduce costly mistakes and spend less time chasing answers from their teams.</small>
      </Statement>

      <LaptopScene />

      <section className="sec dark"><div className="wrap">
        <div className="num rv">02/ <span>The problems</span></div>
        <h2 className="h2 rv">Things don't always add up. And sometimes, nobody can tell you why.</h2>
        <div className="grid4">
          {problems.map(([k, t, d]) => (
            <article className="card rv" key={k}>
              <div className="label">{k}</div>
              <h3>{t}</h3><hr /><p>{d}</p>
            </article>
          ))}
        </div>
      </div></section>

      <section className="sec"><div className="wrap split">
        <div className="rv">
          <div className="num">03/ <span>What we actually do</span></div>
          <h2 className="h2">We help you get a proper handle on your business.</h2>
          <p className="lead">We look at how things work in your factory, where information gets lost, and why you're having to chase people for answers. Then we put the right systems in place to help you keep track of:</p>
        </div>
        <ol className="track rv">{track.map((t, i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span>{t}</li>)}</ol>
      </div>
      <div className="wrap rv"><p className="note">You don't need to buy a particular software package just because we happen to sell it. We'll work out what makes sense for your business.</p></div>
      </section>

      <section className="sec dark"><div className="wrap">
        <div className="num rv">04/ <span>Who we work with</span></div>
        <h2 className="h2 rv">If your business makes or processes products, we should talk.</h2>
        <ul className="chips rv">{industries.map(([n]) => <li key={n}>{n}</li>)}</ul>
        <p className="lead rv">Whether you're milling maize, making animal feeds, processing food or producing building materials, the problems of keeping track of raw materials, production, stock and money are often very similar.</p>
        <Arrow to="/industries">All industries</Arrow>
      </div></section>

      <section className="quote"><div className="wrap rv">
        <div className="num">05/ <span>The owner's freedom</span></div>
        <blockquote>You have other things to do.</blockquote>
        <p className="lead">You might have another business to run. Investments to look after. Or simply a life outside the factory. You should be able to look at your business, see how it's doing, and get involved when there's actually something that needs your attention.</p>
      </div></section>

      <Cta title="What's happening in your factory when you're not there?">
        If you're spending too much time chasing information, or you're not confident that the numbers you're getting are right, let's have a conversation. We'll take a look at how your business works and see where we can help.
      </Cta>
    </>
  )
}

function Cta({ title, children, label = "Let's talk" }) {
  return (
    <section className="cta"><div className="wrap rv">
      <h2 className="h2">{title}</h2>
      <p className="lead">{children}</p>
      <Arrow to="/book">{label}</Arrow>
    </div></section>
  )
}

export function Solutions() {
  return (
    <>
      <Hero img="solutions" label="Manufacturing Solutions" title="Keep track of what is happening across your factory." />
      <Statement n="01" label="Overview">
        Running a manufacturing business means keeping track of a lot of <u>moving parts</u>.
        <small>Raw materials are purchased and received. Production uses those materials to make finished goods. Stock is stored, orders are dispatched and customers are invoiced. When these activities are recorded in different places, it becomes difficult to know whether the figures are right. Digisrupt helps manufacturing businesses bring these activities under proper control.</small>
      </Statement>
      <section className="sec dark"><div className="wrap list">
        {solutions.map(([t, d], i) => (
          <article className="row rv" key={t}>
            <div className="num">{String(i + 2).padStart(2, '0')}/</div>
            <h3>{t}</h3><p>{d}</p>
          </article>
        ))}
      </div></section>
      <Cta title="Let's talk about your factory" label="Talk to Digisrupt">
        If you're still relying on spreadsheets, phone calls and manual reports to keep track of production and stock, let's discuss what could be improved.
      </Cta>
    </>
  )
}

export function Industries() {
  return (
    <>
      <Hero scrub img="other-hero" label="Industries we serve" title="We work with businesses that make, process and supply products." />
      <Statement n="01" label="Common ground">
        A flour mill, a steel plant and a pharmaceutical manufacturer may produce very different things, but they face many of the <u>same challenges</u>.
        <small>They need to keep track of raw materials, production, finished goods, orders, deliveries and payments, with a clear understanding of what is happening across the business.</small>
      </Statement>
      <section className="sec dark"><div className="wrap grid2">
        {industries.map(([t, d], i) => <article className="card rv" key={t}><Img src={`/img/${industryImg[i]}.jpg`} alt={t} loading="lazy" /><div className="label">Industry</div><h3>{t}</h3><hr /><p>{d}</p></article>)}
        <article className="card rv"><Img src="/img/other.jpg" alt="Other manufacturing" loading="lazy" /><div className="label">Industry</div><h3>Other Manufacturing Businesses</h3><hr /><p>If your business purchases raw materials, turns them into finished products and sells those products, we may be able to help. The best way to establish that is to understand how your business operates and where you need better control.</p></article>
      </div></section>
      <Cta title="Does this sound like your business?" label="Talk to Digisrupt">
        Tell us what you manufacture, how your operations are managed and where you're having difficulties. We'll have an honest conversation about whether we can help.
      </Cta>
    </>
  )
}

export function About() {
  const blocks = [
    ['How we started', ['Digisrupt began with a simple idea: businesses should have access to technology that genuinely helps them do their work better.', 'We started by building software and solving practical business problems for our clients. As we gained experience, we saw how much difference the right systems could make to a growing business, and how much trouble the wrong systems could cause.', 'That experience led us to focus on manufacturing, where the details matter. Materials come in, products are made, stock moves, orders go out and money changes hands. When those activities aren\'t properly connected, problems can go unnoticed and become expensive.']],
    ['What we believe', ['Good software should make a business easier to manage. It should give people clear records, help managers do their jobs and give owners the information they need to make decisions.', 'We take the time to understand each business before recommending a solution. Sometimes that means implementing existing software. Sometimes it means developing something specific. The important thing is that the solution works for the business.']],
    ['Who we work with', ['We work with manufacturing and processing businesses, including flour and grain mills, food processors, animal feed producers and other businesses that turn raw materials into finished products.', 'Our clients have people running their day-to-day operations. They want to grow, manage their costs and know what is happening across the business without having to check every detail themselves.']],
    ['Our approach', ['We believe in doing the work properly. We listen first, understand how the business operates, and identify where better systems can make a meaningful difference.', 'Our aim is straightforward: help manufacturing businesses run with better information, better control and fewer costly surprises.']],
  ]
  return (
    <>
      <Hero img="about" label="About Digisrupt" title="A Nairobi-based software and technology company serving manufacturing businesses." />
      <Statement n="01" label="Who we are">
        We help factories, mills and processing businesses improve the way they <u>manage their operations</u>.
        <small>Our work includes business management software, system implementation and technology solutions that bring better control to production, stock, purchasing, sales and finance.</small>
      </Statement>
      <section className="sec dark"><div className="wrap list">
        {blocks.map(([t, ps], i) => (
          <article className="row rv" key={t}>
            <div className="num">{String(i + 2).padStart(2, '0')}/</div>
            <h3>{t}</h3><div>{ps.map((p) => <p key={p}>{p}</p>)}</div>
          </article>
        ))}
      </div></section>
      <Cta title="Let's talk about your business">Tell us how your factory runs today and where it hurts. We'll be practical about what technology can and cannot do.</Cta>
    </>
  )
}

export function Book() {
  const items = [
    ['Your business', 'What you manufacture, how your operations are structured and how your teams work.'],
    ['Current challenges', 'Where you\'re experiencing difficulties with production, stock, purchasing, sales, reporting or financial control.'],
    ["What you'd like to improve", 'The changes you want to see in the business and what better management would look like.'],
    ['Possible solutions', 'Whether existing software, custom development or a combination of both would be appropriate.'],
  ]
  return (
    <>
      <Hero label="Book a Discovery Call" title="Let's talk about your business." />
      <section className="sec"><div className="wrap split">
        <div className="rv">
          <p className="lead big">If you run a factory, mill or processing business and want better control over your operations, we'd like to hear from you. We'll take time to understand how your business operates, the challenges you're dealing with and what you'd like to improve.</p>
          <p className="lead"><b>Prefer to reach us directly?</b><br /><a className="arrow" href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>{contact.phone}</a><br /><a className="arrow" href={`mailto:${contact.email}`}>{contact.email}</a><br /><a className="arrow" href={contact.social[0][1]} target="_blank" rel="noreferrer">Chat on WhatsApp <span>→</span></a></p>
          <div className="num">Who should book?</div>
          <p className="lead">This call is intended for business owners, directors and senior decision-makers in manufacturing and processing businesses. It's particularly useful if you're looking to improve how your business is managed, address recurring operational problems or prepare the company for growth.</p>
        </div>
        <div className="rv">
          <div className="num">What we'll discuss</div>
          <ul className="disc">{items.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
        </div>
      </div></section>
      <section className="sec dark"><div className="wrap rv">
        <h2 className="h2">Book your call</h2>
        <p className="lead">Choose a convenient time using the calendar below. We'll look forward to speaking with you.</p>
        {CAL_URL
          ? <iframe className="cal-frame" src={CAL_URL} title="Book a discovery call" loading="lazy" />
          : <div className="cal">Google Calendar booking page goes here (set CAL_URL in src/content.js)</div>}
        {CAL_URL && <a className="arrow" href={CAL_URL.replace("?gv=true", "")} target="_blank" rel="noreferrer">Open the calendar in a new tab <span>→</span></a>}
      </div></section>
    </>
  )
}
