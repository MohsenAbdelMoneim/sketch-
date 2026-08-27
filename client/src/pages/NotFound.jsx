export default function NotFound() {
  return (
    <main className="not-found-page" dir="rtl">
      <div className="not-found-content">
        <div className="not-found-visual">
          <span className="not-found-code">404</span>
          <div className="not-found-orbit">
            <span>✦</span>
            <span>✦</span>
            <span>✦</span>
          </div>
        </div>
        
        <div className="not-found-text">
          <p className="eyebrow"><span>خطأ</span> الصفحة غير موجودة</p>
          <h1>نبحث عن الصفحة.<br /><em>لم نجدها.</em></h1>
          <p className="not-found-description">الرابط الذي فتحته غير متاح حاليًا، أو تم نقله إلى مكان آخر.</p>
          
          <div className="not-found-actions">
            <a className="primary-cta" href="/">
              العودة للرئيسية ↗
            </a>
            <a className="secondary-cta" href="https://wa.me/201096295395" target="_blank" rel="noreferrer">
              تواصل معي
            </a>
          </div>
          
          <div className="not-found-help">
            <span>أو استخدم الروابط السريعة:</span>
            <div className="not-found-links">
              <a href="/#services">الخدمات</a>
              <a href="/#projects">المشاريع</a>
              <a href="/#contact">اتصل بنا</a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="not-found-background" aria-hidden="true">
        <div className="grain" />
      </div>
    </main>
  );
}