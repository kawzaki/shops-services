import Link from "next/link";
import "./home.css";

export default function Home() {
  return (
    <div className="home-container">
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="hero-background-shapes">
          <div className="hero-shape hero-shape-1"></div>
          <div className="hero-shape hero-shape-2"></div>
        </div>

        <div className="hero-content">
          <h1 className="hero-title">مستقبل الاستثمار العقاري التجاري</h1>
          <p className="hero-subtitle">
            المنصة الأولى المخصصة لربط المستثمرين بمقدمي الخدمات والعقارات التجارية بطريقة ذكية، شفافة، وفعالة.
          </p>
          <div className="hero-actions">
            <Link href="/properties" className="btn-primary">
              تصفح العقارات المتاحة
            </Link>
            <Link href="/register" className="btn-secondary">
              انضم إلينا الآن
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">لماذا تختار منصتنا؟</h2>
          <p className="section-subtitle">
            نقدم لك أدوات متطورة تجعل عملية البحث والتواصل وإدارة العقارات التجارية أسهل من أي وقت مضى.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>بحث متقدم وخريطة تفاعلية</h3>
            <p>
              ابحث عن العقارات بناءً على الموقع الدقيق، المساحة، الميزانية، والنشاط التجاري المناسب لك باستخدام خريطة تفاعلية مدعومة بالكامل.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>تواصل مباشر وآمن</h3>
            <p>
              تواصل فوراً مع مقدمي الخدمات والوكلاء من خلال نظام رسائل داخلي يضمن لك سرعة الاستجابة وحفظ سجل المفاوضات.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>مزودو خدمات معتمدون ومميزون</h3>
            <p>
              اكتشف أفضل مقدمي الخدمات الاستشارية والهندسية من خلال نظام الرعاة المميزين الذي يسلط الضوء على الكفاءات الأبرز في السوق.
            </p>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS (ROLES) */}
      <section className="roles-section">
        <div className="roles-container">
          <div className="section-header">
            <h2 className="section-title">منصة متكاملة لجميع الأطراف</h2>
          </div>

          <div className="role-row">
            <div className="role-content">
              <span className="role-label">للمستثمرين (Investors)</span>
              <h3 className="role-title">جد فرصتك الاستثمارية القادمة</h3>
              <p className="role-description">
                اختصر وقت البحث. حدد معاييرك وسنقوم بعرض أفضل الخيارات التجارية المتاحة في السوق مدعومة ببيانات دقيقة.
              </p>
              <ul className="role-list">
                <li>لوحة تحكم مخصصة لمتابعة استفساراتك.</li>
                <li>تصفية ذكية حسب القطاع التجاري (تجاري، صناعي، مكاتب).</li>
                <li>مقارنة أسعار الإيجار والمساحات.</li>
              </ul>
              <Link href="/properties" className="btn-secondary" style={{ display: 'inline-block' }}>البدء في البحث</Link>
            </div>
            <div className="role-visual">
              <div className="visual-box">
                <div className="mock-search-bar"></div>
                <div className="mock-card">
                  <div className="mock-card-img"></div>
                  <div className="mock-card-lines">
                    <div className="mock-line long"></div>
                    <div className="mock-line short"></div>
                  </div>
                </div>
                <div className="mock-card" style={{ opacity: 0.7 }}>
                  <div className="mock-card-img"></div>
                  <div className="mock-card-lines">
                    <div className="mock-line long"></div>
                    <div className="mock-line short"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="role-row reverse">
            <div className="role-content">
              <span className="role-label" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', borderColor: 'rgba(99, 102, 241, 0.2)' }}>لمقدمي الخدمات (Service Providers)</span>
              <h3 className="role-title">سوق لخدماتك ووسع شبكتك</h3>
              <p className="role-description">
                سواء كنت مكتباً هندسياً، مستشاراً عقارياً، أو شركة إدارة أملاك، منصتنا هي البوابة للوصول إلى مستثمرين جادين يبحثون عن خبراتك.
              </p>
              <ul className="role-list">
                <li>ملف تعريفي احترافي يوضح خدماتك وسوابق أعمالك.</li>
                <li>استقبال طلبات الاستشارة مباشرة عبر المنصة.</li>
                <li>نظام اشتراكات للظهور في أعلى نتائج البحث (الرعاة المتميزون).</li>
              </ul>
              <Link href="/register" className="btn-secondary" style={{ display: 'inline-block' }}>سجل كمقدم خدمة</Link>
            </div>
            <div className="role-visual">
              <div className="visual-box" style={{ borderColor: 'rgba(99, 102, 241, 0.3)' }}>
                <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>⭐ راعٍ مميز</span>
                  <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>نشط</span>
                </div>
                <div className="mock-card" style={{ height: 'auto', padding: '1.5rem' }}>
                  <p style={{ margin: 0, opacity: 0.8 }}>"تلقيت طلب استشارة جديد يخص تطوير مجمع تجاري متكامل."</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">هل أنت مستعد لنقل استثماراتك للمستوى التالي؟</h2>
          <p className="cta-text">انضم إلى الآلاف من المستثمرين والشركات الذين يعتمدون على منصتنا يومياً.</p>
          <Link href="/register" className="btn-primary" style={{ padding: '1.2rem 3rem', fontSize: '1.2rem' }}>
            إنشاء حساب مجاني الآن
          </Link>
        </div>
      </section>

    </div>
  );
}
