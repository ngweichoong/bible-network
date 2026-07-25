import { JoinForm } from "./JoinForm";

const GlobeIcon = () => (
  <span className="brand-mark" aria-hidden="true"><span /><i /></span>
);
const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="圣经网络首页"><GlobeIcon /><span>圣经网络</span></a>
        <nav aria-label="主要导航">
          <a href="#about">关于我们</a><a href="#gatherings">查经聚会</a><a href="#resources">研读资源</a>
        </nav>
        <a className="nav-cta" href="#join">加入我们 <Arrow /></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span /> 全球青少年查经社群</div>
          <h1>跨越距离，<br />一起<span>读懂信仰。</span></h1>
          <p>无论你在哪个城市，都能遇见愿意认真读经、真实分享、一起成长的朋友。每两周，我们在线上相聚。</p>
          <div className="hero-actions">
            <a className="primary-button" href="#join">加入下一场查经 <Arrow /></a>
            <a className="text-link" href="#about">先认识我们 <span>↓</span></a>
          </div>
          <div className="trust-row" aria-label="社群特色">
            <span><b>🌍</b> 跨城市连结</span><span><b>✦</b> 青年带领</span><span><b>♡</b> 真诚分享</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="photo-frame"><img src="/images/global-youth-study.png" alt="来自不同背景的青少年围坐在一起研读和交流" /></div>
          <div className="live-card"><span className="live-dot" /><div><small>下一场线上查经</small><strong>星期六 · 8:00 PM</strong></div></div>
          <div className="location-card location-one">吉隆坡 <span>MY</span></div>
          <div className="location-card location-two">台北 <span>TW</span></div>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        </div>
      </section>

      <section className="marquee" aria-label="我们的共同价值"><div>
        <span>读经不是独自寻找答案</span><i>✦</i><span>而是一起提出真实问题</span><i>✦</i><span>在信仰里成为同行的人</span>
      </div></section>

      <section className="about section" id="about">
        <div className="section-kicker">01 · 为什么加入</div>
        <div className="about-grid">
          <div><h2>一个让年轻人<br />安心发问的地方。</h2></div>
          <div className="about-copy">
            <p>我们不是一堂单向的课，而是一群朋友围绕圣经展开的真实对话。</p>
            <p>你不需要先成为专家。带着你的问题、经历和好奇心来，就够了。</p>
          </div>
        </div>
        <div className="feature-grid">
          <article className="feature-card blue"><span className="feature-number">01</span><div className="feature-icon">◌</div><h3>全球连结</h3><p>认识不同城市、文化和背景的青年，在共同信仰中看见更大的世界。</p></article>
          <article className="feature-card mint"><span className="feature-number">02</span><div className="feature-icon">✦</div><h3>青年带领</h3><p>每次由不同成员预备内容，让每个人都有机会学习、分享和成长。</p></article>
          <article className="feature-card yellow"><span className="feature-number">03</span><div className="feature-icon">↗</div><h3>真实生活</h3><p>不只理解经文，也一起思考信仰如何进入学业、人际、选择与未来。</p></article>
        </div>
      </section>

      <section className="gathering section" id="gatherings">
        <div className="gathering-panel">
          <div><div className="section-kicker light">02 · 下一场聚会</div><h2>从一个问题开始，<br />展开一场真诚对话。</h2><p>约翰福音 · 青年线上查经</p></div>
          <div className="event-card">
            <div className="event-date"><strong>08</strong><span>AUG<br />2026</span></div>
            <dl><div><dt>时间</dt><dd>星期六 · 8:00 PM（GMT+8）</dd></div><div><dt>形式</dt><dd>线上聚会 · 约 75 分钟</dd></div><div><dt>语言</dt><dd>华语 · 欢迎全球青年</dd></div></dl>
            <a href="#join">预留位置 <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="first-visit section" id="first-visit">
        <div className="section-kicker">03 · 第一次参加</div>
        <div className="first-visit-heading">
          <h2>第一次来，<br />你不需要准备好所有答案。</h2>
          <p>从报名到聚会结束，我们会陪你走过每一步。你可以自在聆听，也可以在准备好时参与分享。</p>
        </div>
        <div className="journey-steps">
          <article><span>01</span><div className="journey-icon">✓</div><h3>简单报名</h3><p>留下姓名、邮箱、城市与合适时间，我们会为你安排适合的小组。</p></article>
          <article><span>02</span><div className="journey-icon">▤</div><h3>聚会前预备</h3><p>提前收到经文和两个思考问题。不需要写标准答案，只要带着真实想法来。</p></article>
          <article><span>03</span><div className="journey-icon">◎</div><h3>线上相聚</h3><p>约 75 分钟的小组查经，包括欢迎、读经、讨论、总结与祷告。</p></article>
          <article><span>04</span><div className="journey-icon">↗</div><h3>带走一个行动</h3><p>聚会后收到摘要和本周实践，让信仰继续进入真实生活。</p></article>
        </div>
        <div className="first-visit-note"><strong>第一次参加也完全没问题。</strong><span>无需付费 · 无需圣经基础 · 可以先听再分享</span></div>
      </section>

      <section className="story-faith section" id="story">
        <div className="story-grid">
          <div className="story-panel">
            <div className="section-kicker light">04 · 我们的故事</div>
            <h2>从几个朋友，<br />到一场全球连结。</h2>
            <p>圣经网络起初只是几个朋友每两周一次的查经聚会。每次由不同成员预备经文、问题和分享，也在彼此的生活中学习信仰。</p>
            <p>我们盼望把这种真实、认真而喜乐的同行带给更多城市，让青少年不受距离限制，都能找到一起读经和成长的朋友。</p>
          </div>
          <div className="faith-panel">
            <div className="faith-label">我们的信仰立场</div>
            <h3>以圣经为中心，<br />以耶稣基督为盼望。</h3>
            <ul>
              <li><span>01</span>我们相信圣经是认识上帝、明白福音和塑造生命的重要根基。</li>
              <li><span>02</span>我们相信耶稣基督的生命、受死与复活，是基督信仰的中心。</li>
              <li><span>03</span>我们尊重不同教会背景，并以谦卑、诚实和爱心展开讨论。</li>
              <li><span>04</span>我们盼望所学习的真理，能进入关系、选择、服事与日常生活。</li>
            </ul>
            <small>此信仰立场为网站初稿，正式发布前应由组织负责人共同审核确认。</small>
          </div>
        </div>
      </section>

      <section className="safety section" id="safety">
        <div className="safety-heading">
          <div><div className="section-kicker">05 · 青年安全</div><h2>让每个人都能<br />安心参与。</h2></div>
          <p>尊重和安全不是附加功能，而是这个社群的基础。以下守则适用于参加者、带领者与志愿者。</p>
        </div>
        <div className="safety-grid">
          <article><div>尊重</div><h3>友善表达，不攻击</h3><p>可以有不同理解，但不嘲笑、羞辱、威胁或强迫别人接受自己的观点。</p></article>
          <article><div>隐私</div><h3>保护个人资料</h3><p>未经同意，不公开他人的姓名、照片、联系方式、祷告事项或聚会内容。</p></article>
          <article><div>界线</div><h3>不进行不当私下联系</h3><p>成年人不得与未成年人建立秘密或未经监督的私下沟通关系。</p></article>
          <article><div>守护</div><h3>清楚的举报途径</h3><p>任何让人不舒服或不安全的行为，都可以向指定负责人反映并得到及时处理。</p></article>
        </div>
        <div className="safety-footer">
          <span>未满 18 岁参加者可能需要家长或监护人同意。</span>
          <a href="#join">有安全疑问？联系我们 <Arrow /></a>
        </div>
      </section>

      <section className="resources section" id="resources">
        <div className="section-kicker">06 · 研读资源</div>
        <div className="resources-heading"><h2>让每一次研读，<br />都成为新的起点。</h2><p>聚会摘要、讨论问题与带领者笔记，会逐步整理成开放资源。</p></div>
        <div className="resource-list">
          <article><span>01</span><div><small>查经指南</small><h3>如何读懂一段经文？</h3></div><b>12 MIN</b><Arrow /></article>
          <article><span>02</span><div><small>讨论主题</small><h3>在选择中寻找上帝的心意</h3></div><b>18 MIN</b><Arrow /></article>
          <article><span>03</span><div><small>带领工具</small><h3>第一次带查经，也可以很自然</h3></div><b>15 MIN</b><Arrow /></article>
        </div>
      </section>

      <section className="join section" id="join">
        <div className="join-inner"><div className="join-orb">
          <img src="/images/youth-bible-connection.png" alt="来自不同文化的青少年围绕圣经一起研读，在喜乐中彼此连结" />
          <span /><i /><b />
        </div><div>
          <div className="section-kicker light">准备好了吗？</div><h2>你的城市，<br />也可以加入这场连结。</h2><p>留下你的联络方式，我们会通知你下一场查经聚会。</p>
          <JoinForm />
        </div></div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top"><GlobeIcon /><span>圣经网络</span></a>
        <p>连接全球青年，一起研读圣经，一起活出信仰。</p>
        <div><a href="#about">关于</a><a href="#resources">资源</a><a href="#join">联络</a></div>
        <small>© 2026 圣经网络 · 本地开发版</small>
      </footer>
    </main>
  );
}
