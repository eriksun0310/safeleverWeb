import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "隱私權政策 — 策略助手－ETF 漲跌提醒",
};

export default function PrivacyPage() {
  return (
    <article className="prose-invert max-w-none space-y-8 text-white/80 leading-relaxed">
      <h1 className="text-2xl font-bold text-white">隱私權政策</h1>
      <p className="text-sm text-white/50">生效日期：2026 年 7 月 1 日</p>

      <p>
        感謝您使用「策略助手－ETF 漲跌提醒」（以下簡稱「本 App」）。本 App
        由 PTalk（以下簡稱「我們」）開發與維運。我們非常重視您的隱私權，本隱私權政策將說明我們如何蒐集、使用、儲存及保護您的個人資料。
      </p>

      {/* 1 */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#22D3EE]">
          1. 資料蒐集範圍
        </h2>
        <p>當您使用本 App 時，我們可能會蒐集以下類型的資料：</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <strong className="text-white">帳號資訊：</strong>
            您透過 Apple 或 Google 登入時所提供的電子郵件地址、顯示名稱及帳號識別碼。
          </li>
          <li>
            <strong className="text-white">投資組合資料：</strong>
            您在 App 中輸入的投資組合配置、資產配置、交易紀錄等相關資料。
          </li>
          <li>
            <strong className="text-white">裝置資訊：</strong>
            裝置型號、作業系統版本、App 版本、語言設定及唯一裝置識別碼，用於提供技術支援與改善服務品質。
          </li>
        </ul>
      </section>

      {/* 2 */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#22D3EE]">
          2. 資料使用目的
        </h2>
        <p>我們蒐集的資料將用於以下目的：</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <strong className="text-white">提供服務：</strong>
            為您提供投資組合管理、風險評估及相關功能。
          </li>
          <li>
            <strong className="text-white">改善體驗：</strong>
            分析使用行為以優化 App 功能、介面設計及使用者體驗。
          </li>
          <li>
            <strong className="text-white">推播通知：</strong>
            在您同意的情況下，發送與投資組合相關的提醒及重要通知。
          </li>
        </ul>
      </section>

      {/* 3 */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#22D3EE]">
          3. 資料儲存與安全
        </h2>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            所有資料傳輸均採用業界標準的 TLS/SSL 加密技術。
          </li>
          <li>
            您的個人資料儲存於安全的雲端伺服器，並設有嚴格的存取控制機制。
          </li>
          <li>
            我們<strong className="text-white">絕不會將您的個人資料出售予第三方</strong>。
          </li>
          <li>
            我們會定期檢視安全措施，確保資料受到妥善保護。
          </li>
        </ul>
      </section>

      {/* 4 */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#22D3EE]">
          4. 第三方服務
        </h2>
        <p>本 App 使用以下第三方服務，這些服務各自有其隱私權政策：</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <strong className="text-white">Apple 登入 / Google 登入：</strong>
            用於帳號驗證與身份識別。
          </li>
          <li>
            <strong className="text-white">
              App Store / Google Play 訂閱付款：
            </strong>
            訂閱付款由 Apple 及 Google
            處理，我們不會直接存取您的信用卡或付款資訊。
          </li>
          <li>
            <strong className="text-white">推播通知服務：</strong>
            透過 Apple Push Notification Service（APNs）及 Firebase Cloud
            Messaging（FCM）傳送通知。
          </li>
        </ul>
      </section>

      {/* 5 */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#22D3EE]">
          5. Cookie 與追蹤
        </h2>
        <p>
          本 App 本身不使用
          Cookie。但我們可能使用 Firebase Analytics
          等分析工具來蒐集匿名的使用統計資料，以協助我們了解使用者行為並改善服務。這些分析工具可能會使用裝置識別碼等技術來追蹤使用情形。
        </p>
      </section>

      {/* 6 */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#22D3EE]">
          6. 使用者權利
        </h2>
        <p>您對您的個人資料享有以下權利：</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <strong className="text-white">查閱權：</strong>
            您可以隨時查閱我們所持有的您的個人資料。
          </li>
          <li>
            <strong className="text-white">更正權：</strong>
            若您的個人資料有誤，您有權要求我們更正。
          </li>
          <li>
            <strong className="text-white">刪除權：</strong>
            您可以要求我們刪除您的個人資料。
          </li>
          <li>
            <strong className="text-white">帳號刪除：</strong>
            您可以透過 App
            內的設定頁面申請刪除帳號，我們將在收到請求後 30
            日內刪除您的所有個人資料。您也可以透過電子郵件聯絡我們提出刪除請求。
          </li>
        </ul>
      </section>

      {/* 7 */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#22D3EE]">7. 兒童隱私</h2>
        <p>
          本 App 不針對 13
          歲以下的兒童提供服務。我們不會故意蒐集 13
          歲以下兒童的個人資料。若我們發現不慎蒐集了兒童的個人資料，將會立即刪除相關資料。若您認為我們可能持有兒童的個人資料，請立即與我們聯絡。
        </p>
      </section>

      {/* 8 */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#22D3EE]">8. 政策更新</h2>
        <p>
          我們可能會不定期更新本隱私權政策。當政策有重大變更時，我們會透過
          App 內通知的方式告知您。建議您定期查閱本政策，以了解我們如何保護您的資料。
        </p>
      </section>

      {/* 9 */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#22D3EE]">9. 聯絡方式</h2>
        <p>若您對本隱私權政策有任何疑問或建議，歡迎透過以下方式與我們聯絡：</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            電子郵件：
            <a
              href="mailto:connect.ptalk@gmail.com"
              className="text-[#22D3EE] hover:underline"
            >
              connect.ptalk@gmail.com
            </a>
          </li>
          <li>
            Threads：
            <a
              href="https://www.threads.com/@ptalk.design"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#22D3EE] hover:underline"
            >
              @ptalk.design
            </a>
          </li>
        </ul>
      </section>

      {/* 10 */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#22D3EE]">
          10. 生效日期
        </h2>
        <p>本隱私權政策自 2026 年 7 月 1 日起生效。</p>
      </section>
    </article>
  );
}
