import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { industries, industryImg, problems, solutions, track, CAL_URL, CAL_LINK, contact, finance, monthly } from './content.js'

const Arrow = ({ to, children }) => <Link to={to} className="arrow">{children} <span>→</span></Link>
const Eyebrow = ({ children }) => <div className="eyebrow">{children}</div>
const Paras = ({ list, cls }) => list.map((p) => <p className={cls} key={p}>{p}</p>)

// Image that fades from blurred to sharp once loaded (som.com "preload" effect).
function Img({ className = '', ...p }) {
  const r = useRef(null)
  const [ld, setLd] = useState(false)
  useEffect(() => { if (r.current?.complete) setLd(true) }, [])
  return <img ref={r} className={`bu ${ld ? 'ld' : ''} ${className}`} onLoad={() => setLd(true)} onError={() => setLd(true)} decoding="async" {...p} />
}
const Photo = ({ name, alt = '', className = '' }) => <Img className={`ph ${className}`} src={`/img/${name}.jpg`} alt={alt} />

const Speaker = ({ off }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" stroke="none" />
    {off ? <path d="M16 9.5l5 5M21 9.5l-5 5" /> : <><path d="M15.5 9a4 4 0 010 6" /><path d="M18 6.5a7.5 7.5 0 010 11" /></>}
  </svg>
)

const Pause = ({ off }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    {off ? <path d="M8 5.5v13l11-6.5z" /> : <><rect x="6.5" y="5" width="4" height="14" rx="1" /><rect x="13.5" y="5" width="4" height="14" rx="1" /></>}
  </svg>
)

// Page hero. `video` = the home video (with a mute button, no text); otherwise a photo with label + title.
function Hero({ label, title, video, img, pin }) {
  const v = useRef(null)
  const sec = useRef(null)
  const picked = useRef(false) // true once the visitor has used the mute button themselves
  const stopped = useRef(false) // true while the visitor has paused the video
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(true)
  // som.com-style: hero stays fixed while the page scrolls over it; --h (0→1) dims it.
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
  // phones get the 720p file, everything else 1080p (<source media> isn't supported on <video>)
  // large desktop screens (1600px+) get the sharper 1440p file
  const [src] = useState(() => (matchMedia('(max-width: 860px)').matches ? '/hero-720.mp4' : matchMedia('(min-width: 1600px)').matches ? '/hero-1440.mp4' : '/hero-1080.mp4'))
  // Starts muted + playing (always allowed), then switches the sound on as early as the browser
  // permits: right away if it lets us, otherwise at the first click/tap/key press/scroll
  // (unless the visitor has already chosen with the mute button).
  useEffect(() => {
    const el = v.current
    if (!el) return
    const sync = () => { setMuted(el.muted); setPlaying(!el.paused) }
    ;['volumechange', 'play', 'pause'].forEach((n) => el.addEventListener(n, sync))
    el.muted = true
    el.play().catch(() => {})
    // try sound straight away; if the browser stops the video because of that, go back to muted playback
    el.muted = false
    el.play().then(() => setTimeout(() => { if (el.paused && !stopped.current) { el.muted = true; el.play().catch(() => {}) } }, 250)).catch(() => { el.muted = true; el.play().catch(() => {}) })
    sync()
    // only these count as a "user gesture" for sound (scroll/wheel/touchstart do not), and the
    // listeners stay until the sound has really come on, so a refused attempt is retried next time
    const ev = ['pointerup', 'touchend', 'click', 'keydown']
    const unlock = (e) => {
      if (e.target?.closest?.('.hero-bar')) return
      if (picked.current || !el.muted) { ev.forEach((n) => removeEventListener(n, unlock)); return }
      el.muted = false
      const p = stopped.current ? Promise.resolve() : el.play()
      Promise.resolve(p).then(() => setTimeout(() => {
        if (!el.muted && (!el.paused || stopped.current)) ev.forEach((n) => removeEventListener(n, unlock))
        else if (!stopped.current) { el.muted = true; el.play().catch(() => {}) }
      }, 250)).catch(() => { el.muted = true; el.play().catch(() => {}) })
    }
    ev.forEach((n) => addEventListener(n, unlock, { passive: true }))
    return () => { ;['volumechange', 'play', 'pause'].forEach((n) => el.removeEventListener(n, sync)); ev.forEach((n) => removeEventListener(n, unlock)) }
  }, [])
  const toggle = () => { const el = v.current; picked.current = true; el.muted = !el.muted; if (!el.muted && !stopped.current) el.play().catch(() => {}) }
  const togglePlay = () => { const el = v.current; if (el.paused) { stopped.current = false; el.play().catch(() => {}) } else { stopped.current = true; el.pause() } }
  return (
    <section ref={sec} className={`hero ${video ? 'hero-video' : ''} ${pin ? 'pin' : ''}`}>
      <div className="hero-in">
        {video && <video ref={v} src={src} autoPlay muted loop playsInline preload="auto" poster="/poster.jpg" />}
        {img && <Img className="hero-img" src={`/img/${img}.jpg`} srcSet={`/img/${img}-800.jpg 800w, /img/${img}.jpg 1600w`} sizes="100vw" alt="" fetchpriority="high" data-img={img} />}
        {!video && <div className="hero-shade" />}
        {pin && <div className="hero-dim" />}
        {video
          ? <h1 className="sr">Digisrupt Technologies: software for manufacturing businesses</h1>
          : (
            <div className="wrap hero-txt">
              <div className="label">{label}</div>
              <h1>{title}</h1>
            </div>
          )}
        {video && (
          <div className="hero-bar">
            <button onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'}><Pause off={!playing} /></button>
            <button onClick={toggle} aria-label={muted ? 'Unmute video' : 'Mute video'} aria-pressed={muted}><Speaker off={muted} /></button>
          </div>
        )}
      </div>
    </section>
  )
}

const Statement = ({ label, children }) => (
  <section className="sec"><div className="wrap rv">
    <Eyebrow>{label}</Eyebrow>
    <p className="statement">{children}</p>
  </div></section>
)

// ---- Dashboard on the laptop screen (sample figures, not real data) ----
const MONTHS = 'JFMAMJJASOND'
function LineCard() {
  const W = 300, H = 120, L = 14, R = 292, T = 10, B = 104, max = 3
  const pts = (a) => a.map((v, i) => [L + (i * (R - L)) / 11, B - (v / max) * (B - T)])
  const path = (a) => pts(a).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')
  const rev = pts(monthly.revenue)
  const area = `${path(monthly.revenue)}L${rev[11][0]} ${B}L${rev[0][0]} ${B}Z`
  return (
    <div className="d-card d-chart">
      <h4>Revenue, payments and expenses <small>($M by month)</small></h4>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Line chart of monthly revenue, payments and expenses">
        <defs><linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6aa8ff" stopOpacity=".38" /><stop offset="1" stopColor="#6aa8ff" stopOpacity="0" /></linearGradient></defs>
        {[0, 1, 2, 3].map((g) => <line key={g} x1={L} x2={R} y1={B - (g / 3) * (B - T)} y2={B - (g / 3) * (B - T)} stroke="#fff" strokeOpacity=".09" />)}
        <path d={area} fill="url(#gRev)" />
        <path d={path(monthly.expenses)} fill="none" stroke="#ffb454" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
        <path d={path(monthly.payments)} fill="none" stroke="#5dd39e" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
        <path d={path(monthly.revenue)} fill="none" stroke="#6aa8ff" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={rev[11][0]} cy={rev[11][1]} r="3" fill="#6aa8ff" />
        {[...MONTHS].map((m, i) => <text key={i} x={L + (i * (R - L)) / 11} y={H - 3} fontSize="7" fill="#fff" fillOpacity=".45" textAnchor="middle">{m}</text>)}
      </svg>
      <div className="d-key"><span style={{ '--c': '#6aa8ff' }}>Revenue</span><span style={{ '--c': '#5dd39e' }}>Payments</span><span style={{ '--c': '#ffb454' }}>Expenses</span></div>
    </div>
  )
}
function Donut({ title, parts, centre, sub }) {
  let acc = 0
  return (
    <div className="d-card d-chart">
      <h4>{title}</h4>
      <svg viewBox="0 0 42 42" role="img" aria-label={title}>
        <circle cx="21" cy="21" r="15.9155" fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth="5" />
        {parts.map(([n, v, c]) => {
          const o = 25 - acc; acc += v
          return <circle key={n} cx="21" cy="21" r="15.9155" fill="none" stroke={c} strokeWidth="5" strokeDasharray={`${v - 0.6} ${100 - v + 0.6}`} strokeDashoffset={o} />
        })}
        <text x="21" y="21.6" textAnchor="middle" fontSize="6.2" fontWeight="300" fill="#fff">{centre}</text>
        <text x="21" y="26.4" textAnchor="middle" fontSize="2.6" fill="#fff" fillOpacity=".55">{sub}</text>
      </svg>
      <div className="d-key">{parts.map(([n, v, c]) => <span key={n} style={{ '--c': c }}>{n} {v}%</span>)}</div>
    </div>
  )
}
function Dash() {
  const kpi = ([a, b, c]) => <div className={`d-card d-kpi ${a === 'Total Profit' ? 'good' : ''}`} key={a}><small>{a}</small><strong>{b}</strong><em>{c}</em></div>
  return (
    <div className="dash">
      <div className="d-top"><b>Financial overview</b><span>All posted accounts</span><i>Sample data</i></div>
      <div className="d-k4">{finance.slice(0, 4).map(kpi)}</div>
      <div className="d-k3">{finance.slice(4).map(kpi)}</div>
      <div className="d-charts">
        <LineCard />
        <Donut title="Where the money goes" centre="$4.0M" sub="EXPENSES" parts={[['Production', 96.7, '#6aa8ff'], ['Operating', 3.3, '#ffb454']]} />
        <Donut title="Sales collected" centre="83%" sub="PAID" parts={[['Paid', 83, '#5dd39e'], ['Owed', 17, '#ffffff33']]} />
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
      const F = Math.min(vw, mob ? vh * 0.46 : 1.7 * vh) / l.offsetWidth // end state: the whole dashboard fits the window (width- or height-bound)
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

function Cta({ title, children, label = "Let's talk", img }) {
  return (
    <section className="cta"><div className={`wrap rv ${img ? 'duo' : ''}`}>
      <div>
        <h2 className="h2">{title}</h2>
        {[].concat(children).map((c) => <p className="lead" key={c}>{c}</p>)}
        <Arrow to="/book">{label}</Arrow>
      </div>
      {img && <Photo name={img} className="wide" />}
    </div></section>
  )
}

const CLOSING = ["If you're spending too much time chasing information, or you're not confident that the numbers you're getting are right, let's have a conversation.", "We'll take a look at how your business works and see where we can help."]

export function Home() {
  return (
    <>
      <Hero video pin />

      <section className="sec"><div className="wrap duo">
        <div className="rv">
          <Eyebrow>Who we are</Eyebrow>
          <p className="statement">Digisrupt Technologies is a software development firm that specializes in <u>manufacturing businesses</u>, helping them run better and stay in control as they grow.</p>
          <div className="small">
            <p>We work with factories, mills and processing businesses to improve how they manage production, stock, purchasing, sales and finances. We provide business software built around the way each business operates.</p>
            <p>Our work helps business owners get reliable information, reduce costly mistakes and spend less time chasing answers from their teams.</p>
          </div>
        </div>
        <Photo name="p-engineers" alt="Engineers supervising an automated production line" className="rv" />
      </div></section>

      <section className="sec tint"><div className="wrap duo flip">
        <Photo name="p-inspector" alt="An inspector and a factory worker reviewing production" className="rv" />
        <div className="rv">
          <h2 className="h2">You shouldn't have to be at the factory every day to know what's going on.</h2>
          <p className="lead">You have managers and staff. The factory is running.</p>
          <p className="lead">But if you still have to call people to find out how much was produced, what's in stock, or whether customers have paid, you're not getting the information you need.</p>
          <p className="lead">We help manufacturing businesses get their operations and records in order, so you can get on with your day without wondering what's happening at the factory.</p>
          <Arrow to="/book">Let's talk about your business</Arrow>
        </div>
      </div></section>

      <section className="sec dark"><div className="wrap">
        <div className="rv"><Eyebrow>The problems we address</Eyebrow></div>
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
          <Eyebrow>What we do</Eyebrow>
          <h2 className="h2">We help you get a proper handle on your business.</h2>
          <p className="lead">We look at how things work in your factory, where information gets lost, and why you're having to chase people for answers.</p>
          <Photo name="r-suit" alt="A business owner in glasses and a suit working on a laptop" className="sm" />
        </div>
        <div className="rv">
          <p className="lead track-lead">Then we put the right systems in place to help you keep track of:</p>
          <ol className="track">{track.map((t, i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span>{t}</li>)}</ol>
        </div>
      </div>
      <div className="wrap rv"><p className="note">You don't need to buy a particular software package just because we happen to sell it. We'll work out what makes sense for your business.</p></div>
      </section>

      <section className="sec dark"><div className="wrap">
        <div className="rv"><Eyebrow>Industries we serve</Eyebrow><div className="label">Manufacturing businesses</div></div>
        <h2 className="h2 rv">If your business makes or processes products, we should talk.</h2>
        <div className="tiles">
          {industries.map(([n], i) => (
            <Link to="/industries" className="tile rv" key={n}>
              <Img src={`/img/${industryImg[i]}.jpg`} alt="" />
              <span>{n}</span>
            </Link>
          ))}
        </div>
        <p className="lead rv">Whether you're milling maize, making animal feeds, processing food or producing building materials, the problems of keeping track of raw materials, production, stock and money are often very similar.</p>
        <Arrow to="/industries">All industries</Arrow>
      </div></section>

      <section className="sec tint"><div className="wrap duo">
        <div className="rv">
          <Eyebrow>The owner's freedom</Eyebrow>
          <blockquote>You have other things to do.</blockquote>
          <p className="lead">You might have another business to run. Investments to look after. Or simply a life outside the factory.</p>
          <p className="lead">You shouldn't have to spend your day checking whether everyone is doing their job.</p>
          <p className="lead">You should be able to look at your business, see how it's doing, and get involved when there's actually something that needs your attention.</p>
        </div>
        <Photo name="r-pair" alt="A business woman and man in suits standing by a staircase" className="rv" />
      </div></section>

      <Cta title="What's happening in your factory when you're not there?" img="r-woman">{CLOSING}</Cta>

      <LaptopScene />
    </>
  )
}

export function Solutions() {
  return (
    <>
      <Hero img="p-engineers2" label="Manufacturing Solutions" title="Keep track of what is happening across your factory." />
      <section className="sec"><div className="wrap duo">
        <div className="rv">
          <Eyebrow>Overview</Eyebrow>
          <p className="statement">Running a manufacturing business means keeping track of a lot of <u>moving parts</u>.</p>
          <div className="small">
            <p>Raw materials are purchased and received. Production uses those materials to make finished goods. Stock is stored, orders are dispatched and customers are invoiced.</p>
            <p>When these activities are recorded in different places, it becomes difficult to know whether the figures are right. Materials go missing, stock doesn't match the records, and problems are often discovered long after they have happened.</p>
            <p>Digisrupt helps manufacturing businesses bring these activities under proper control.</p>
          </div>
        </div>
        <Photo name="r-desk" alt="A professional in a suit at his desk" className="rv" />
      </div></section>
      <section className="sec dark"><div className="wrap list">
        {solutions.map(([t, ps]) => (
          <article className="row rv" key={t}>
            <h3>{t}</h3><div><Paras list={ps} /></div>
          </article>
        ))}
      </div></section>
      <Cta title="Let's talk about your factory" label="Talk to Digisrupt about your manufacturing business" img="q-worker">
        If you're still relying on spreadsheets, phone calls and manual reports to keep track of production and stock, let's discuss what could be improved.
      </Cta>
    </>
  )
}

export function Industries() {
  return (
    <>
      <Hero img="p-automation" label="Industries We Serve" title="We work with businesses that make, process and supply products." />
      <section className="sec"><div className="wrap rv">
        <Eyebrow>Common ground</Eyebrow>
        <p className="statement">A flour mill, a steel plant and a pharmaceutical manufacturer may produce very different things, but they face many of the <u>same challenges</u>.</p>
        <div className="small">
          <p>They need to keep track of raw materials, production, finished goods, orders, deliveries and payments. They need accurate records and a clear understanding of what is happening across the business.</p>
          <p>Digisrupt works with businesses in these industries to improve how they manage their operations.</p>
        </div>
      </div></section>
      <section className="sec dark"><div className="wrap grid2">
        {industries.map(([t, ps], i) => <article className="card rv" key={t}><Img src={`/img/${industryImg[i]}.jpg`} alt={t} /><div className="label">Industry</div><h3>{t}</h3><hr /><Paras list={ps} /></article>)}
        <article className="card rv"><Img src="/img/q-super.jpg" alt="Other manufacturing" /><div className="label">Industry</div><h3>Other Manufacturing Businesses</h3><hr /><Paras list={['Our work is not limited to the industries listed above.', 'If your business purchases raw materials, turns them into finished products and sells those products, we may be able to help.', 'The best way to establish that is to understand how your business operates and where you need better control.']} /></article>
      </div></section>
      <Cta title="Does this sound like your business?" label="Talk to Digisrupt" img="q-steel">
        Tell us what you manufacture, how your operations are managed and where you're having difficulties. We'll have an honest conversation about whether we can help.
      </Cta>
    </>
  )
}

export function About() {
  const blocks = [
    ['How we started', ['Digisrupt began with a simple idea: businesses should have access to technology that genuinely helps them do their work better.', 'We started by building software and solving practical business problems for our clients. As we gained experience, we saw how much difference the right systems could make to a growing business, and how much trouble the wrong systems could cause.', "That experience led us to focus on manufacturing, where the details matter. Materials come in, products are made, stock moves, orders go out and money changes hands. When those activities aren't properly connected, problems can go unnoticed and become expensive.", 'Today, that is the kind of work we concentrate on.']],
    ['What we believe', ['Good software should make a business easier to manage.', 'It should give people clear records, help managers do their jobs and give owners the information they need to make decisions. It should fit the way the business actually works, rather than forcing people to work around a system.', 'We take the time to understand each business before recommending a solution. Sometimes that means implementing existing software. Sometimes it means developing something specific. The important thing is that the solution works for the business.']],
    ['Who we work with', ['We work with manufacturing and processing businesses, including flour and grain mills, food processors, animal feed producers and other businesses that turn raw materials into finished products.', 'Our clients have people running their day-to-day operations. They want to grow, manage their costs and know what is happening across the business without having to check every detail themselves.', 'That is where we come in.']],
    ['Our approach', ['We believe in doing the work properly.', 'We listen first, understand how the business operates, and identify where better systems can make a meaningful difference. We are practical about what technology can and cannot do, and we take responsibility for delivering solutions that people can use in their everyday work.', 'Our aim is straightforward: help manufacturing businesses run with better information, better control and fewer costly surprises.']],
  ]
  return (
    <>
      <Hero img="p-worker" label="About Digisrupt" title="Digisrupt Technologies is a software development firm serving manufacturing businesses." />
      <section className="sec"><div className="wrap duo">
        <div className="rv">
          <Eyebrow>Who we are</Eyebrow>
          <p className="statement">We help factories, mills and processing businesses improve the way they <u>manage their operations</u>.</p>
          <div className="small">
            <p>Our work includes business management software, system implementation and technology solutions that bring better control to production, stock, purchasing, sales and finance.</p>
            <p>We work with business owners and management teams who want their businesses to run well, with reliable information and less dependence on constant supervision.</p>
          </div>
        </div>
        <Photo name="p-engineers2" alt="Engineers supervising a smart manufacturing process" className="rv" />
      </div></section>
      <section className="sec dark"><div className="wrap list">
        {blocks.map(([t, ps]) => (
          <article className="row rv" key={t}>
            <h3>{t}</h3><div><Paras list={ps} /></div>
          </article>
        ))}
      </div></section>
      <Cta title="What's happening in your factory when you're not there?" img="p-analytics">{CLOSING}</Cta>
    </>
  )
}

export function Book() {
  const items = [
    ['Your business', 'What you manufacture, how your operations are structured and how your teams work.'],
    ['Current challenges', "Where you're experiencing difficulties with production, stock, purchasing, sales, reporting or financial control."],
    ["What you'd like to improve", 'The changes you want to see in the business and what better management would look like.'],
    ['Possible solutions', 'Whether existing software, custom development or a combination of both would be appropriate.'],
  ]
  const tel = contact.phone.replace(/[^+\d]/g, '')
  const reach = [
    ["q-phone", "Call us", contact.phone, `tel:${tel}`],
    ["q-biz", "Email us", contact.email, `mailto:${contact.email}`],
    ["q-engineer", "Message us", 'Chat on WhatsApp', contact.social[0][1]],
    ["q-checklist", "Based in", 'Nairobi, Kenya', null],
  ]
  return (
    <>
      <Hero img="p-team" label="Book a Discovery Call" title="Let's talk about your business." />
      <section className="sec"><div className="wrap duo">
        <div className="rv">
          <p className="statement">If you run a factory, mill or processing business and want better control over your operations, we'd like to hear from you.</p>
          <p className="lead">Book a discovery call with Digisrupt. We'll take time to understand how your business operates, the challenges you're dealing with and what you'd like to improve.</p>
        </div>
        <Photo name="q-discuss" alt="A factory worker in an orange hard hat and high-visibility vest" className="rv" />
      </div></section>

      <section className="sec dark"><div className="wrap">
        <div className="rv"><h2 className='bh'>What we'll discuss</h2></div>
        <ul className="disc4">{items.map(([t, d]) => <li className="rv" key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
      </div></section>

      <section className="sec"><div className="wrap duo flip">
        <Photo name="r-pitch" alt="A business leader in a suit in conversation with a colleague" className="rv" />
        <div className="rv">
          <Eyebrow>Who should book?</Eyebrow>
          <p className="statement">This call is intended for business owners, directors and senior decision-makers in manufacturing and processing businesses.</p>
          <p className="lead">It's particularly useful if you're looking to improve how your business is managed, address recurring operational problems or prepare the company for growth.</p>
        </div>
      </div></section>

      <section className="sec dark"><div className="wrap rv">
        <h2 className='bh'>Book your call</h2>
        <p className="statement sm">Choose a convenient time using the calendar below. We'll look forward to speaking with you.</p>
        {CAL_URL
          ? <iframe className="cal-frame" src={CAL_URL} title="Book a discovery call" />
          : <div className="cal">Google Calendar booking page goes here (set CAL_URL in src/content.js)</div>}
        {CAL_URL && <a className="arrow" href={CAL_LINK} target="_blank" rel="noreferrer">Open the calendar in a new tab <span>→</span></a>}
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="rv"><Eyebrow>Prefer to reach us directly?</Eyebrow></div>
        <div className="reach">
          {reach.map(([img, k, v, href]) => {
            const body = <><Photo name={img} className="tall" /><div className="label">{k}</div><div className="reach-v">{v}</div></>
            return href
              ? <a className="rv" key={k} href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>{body}</a>
              : <div className="rv" key={k}>{body}</div>
          })}
        </div>
      </div></section>
    </>
  )
}
