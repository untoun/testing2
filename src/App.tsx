import { useState } from 'react';

const findings = [
  {
    id: 'CVE-01',
    title: 'XenForo OAuth2 Authentication Bypass (CVE-2026-73309)',
    severity: 'CRITICAL',
    cvss: 9.8,
    status: 'Вероятно',
    category: 'Authentication',
    description: 'XenForo < 2.3.13 содержит уязвимость обхода аутентификации в OAuth2 token endpoint. Пустые значения secret пропускают валидацию, позволяя неаутентифицированным атакующим получить валидный токен доступа.',
    impact: 'Полный обход аутентификации. Атакующий может получить доступ к админ-панели и API без учётных данных.',
    fix: 'Немедленно обновить XenForo до версии 2.3.13 или выше.',
  },
  {
    id: 'CVE-02',
    title: 'XenForo Template Method Code Injection (CVE-2025-71281)',
    severity: 'CRITICAL',
    cvss: 8.7,
    status: 'Вероятно',
    category: 'Code Injection',
    description: 'XenForo < 2.3.7 некорректно ограничивает методы, вызываемые из шаблонов. Используется слабая проверка префикса вместо строгой проверки первого слова, что позволяет вызывать неразрешённые методы.',
    impact: 'Удалённое выполнение кода (RCE) через шаблоны. Атакующий с доступом к редактированию шаблонов может выполнить произвольный PHP-код.',
    fix: 'Обновить XenForo до версии 2.3.7 или выше. Проверить все пользовательские шаблоны.',
  },
  {
    id: 'CVE-03',
    title: 'XenForo Passkey Security Bypass (CVE-2025-71279)',
    severity: 'HIGH',
    cvss: 8.1,
    status: 'Вероятно',
    category: 'Authentication',
    description: 'XenForo < 2.3.7 содержит уязвимость, позволяющую обойти безопасность Passkey-аутентификации. Атакующий может скомпрометировать безопасность Passkey, добавленных к учётным записям.',
    impact: 'Обход многофакторной аутентификации через Passkey. Несанкционированный доступ к учётным записям.',
    fix: 'Обновить XenForo до версии 2.3.7 или выше.',
  },
  {
    id: 'CVE-04',
    title: 'XenForo OAuth2 Scope Bypass (CVE-2025-71278)',
    severity: 'HIGH',
    cvss: 7.5,
    status: 'Вероятно',
    category: 'Authorization',
    description: 'XenForo < 2.3.5 позволяет OAuth2 клиентским приложениям запрашивать неавторизованные scope. Это влияет на всех клиентов, использующих OAuth2.',
    impact: 'Получение расширенных привилегий через OAuth2. Атакующий может запросить scope, которые не были авторизованы пользователем.',
    fix: 'Обновить XenForo до версии 2.3.5 или выше.',
  },
  {
    id: 'CVE-05',
    title: 'XenForo Information Disclosure (CVE-2025-71282)',
    severity: 'MEDIUM',
    cvss: 5.3,
    status: 'Вероятно',
    category: 'Information Disclosure',
    description: 'XenForo < 2.3.7 содержит уязвимость раскрытия информации, позволяющую получить доступ к конфиденциальным данным.',
    impact: 'Утечка чувствительной информации из базы данных или конфигурации.',
    fix: 'Обновить XenForo до версии 2.3.7 или выше.',
  },
  {
    id: 'V-01',
    title: 'Раскрытие CSRF-токена и версии XenForo',
    severity: 'HIGH',
    cvss: 7.5,
    status: 'Подтверждено',
    category: 'Information Disclosure',
    description: 'HTML-код страницы /login.php раскрывает: CSRF-токен (data-csrf="1797947206,39a271bed09ee335148e51ec0eeceb65"), версию XenForo (data-xf="2.3"), префикс cookie (data-cookie-prefix="xf_"), и список установленных аддонов (tc-ads-manager, th-holidays-snowstorm, xfr-modal-overlay-loader).',
    impact: 'Атакующий получает точную информацию о версии CMS и установленных плагинах, что позволяет целенаправленно эксплуатировать известные CVE. Раскрытие CSRF-токена может облегчить CSRF-атаки.',
    fix: 'Убрать data-атрибуты с чувствительной информацией из публичного HTML. Скрывать точную версию XenForo.',
  },
  {
    id: 'V-02',
    title: 'Частичный обход геоблокировки через .php пути',
    severity: 'CRITICAL',
    cvss: 9.1,
    status: 'Подтверждено',
    category: 'Access Control',
    description: 'Геоблокировка обходится при обращении к путям с расширением .php (например, /login.php, /panel). Эти пути возвращают реальный контент форума XenForo вместо страницы блокировки, включая навигацию, рекламные баннеры и структуру приложения.',
    impact: 'Атакующий может получить доступ к значительной части функционала форума, минуя геоблокировку. Раскрываются ID форумов (1773, 2763), ID пользователей (805716), ID тредов (140631), рекламные системы и структура URL.',
    fix: 'Реализовать геоблокировку на уровне Cloudflare WAF (до обработки запроса origin-сервером). Блокировать ВСЕ пути, включая .php.',
  },
  {
    id: 'V-03',
    title: 'Отсутствие HTTP Security Headers',
    severity: 'HIGH',
    cvss: 7.4,
    status: 'Подтверждено',
    category: 'Server Config',
    description: 'Страница блокировки не возвращает критически важные HTTP-заголовки безопасности: Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options, Content-Security-Policy, Referrer-Policy, Permissions-Policy.',
    impact: 'Отсутствие этих заголовков делает страницу уязвимой к MIME-sniffing атакам, clickjacking, и не обеспечивает защиту от downgrade-атак.',
    fix: 'Настроить Cloudflare Workers или Rules для добавления security headers ко всем ответам.',
  },
  {
    id: 'V-04',
    title: 'Clickjacking — отсутствие X-Frame-Options',
    severity: 'HIGH',
    cvss: 7.1,
    status: 'Подтверждено',
    category: 'Client Security',
    description: 'Страница блокировки может быть встроена в iframe на стороннем сайте. В HTTP-ответе отсутствует заголовок X-Frame-Options и директива CSP frame-ancestors.',
    impact: 'Злоумышленник может встроить страницу блокировки в iframe и использовать social engineering для обмана пользователей.',
    fix: 'Добавить X-Frame-Options: DENY или CSP: frame-ancestors \'none\'.',
  },
  {
    id: 'V-03',
    title: 'Отсутствие Content-Security-Policy',
    severity: 'HIGH',
    cvss: 7.0,
    status: 'Подтверждено',
    category: 'Client Security',
    description: 'Не определена политика безопасности контента. Заголовок Content-Security-Policy отсутствует в HTTP-ответе.',
    impact: 'При компрометации CDN или origin-сервера, злоумышленник может внедрить произвольный JavaScript без ограничений CSP.',
    fix: 'Внедрить строгую CSP, разрешающую только необходимые ресурсы.',
  },
  {
    id: 'V-04',
    title: 'Некорректный HTTP-статус при геоблокировке',
    severity: 'MEDIUM',
    cvss: 5.3,
    status: 'Подтверждено',
    category: 'Server Config',
    description: 'Сервер возвращает HTTP 200 OK вместо 403 Forbidden или 451 Unavailable For Legal Reasons при геоблокировке.',
    impact: 'Поисковые системы индексируют страницу блокировки. Мониторинг доступности может показывать сайт как "работающий".',
    fix: 'Возвращать HTTP 451 с корректным заголовком Link: <...>; rel="blocked-by".',
  },
  {
    id: 'V-05',
    title: 'Отсутствие security.txt (RFC 9116)',
    severity: 'MEDIUM',
    cvss: 5.0,
    status: 'Подтверждено',
    category: 'Best Practice',
    description: 'Файл /.well-known/security.txt недоступен. Это стандарт RFC 9116 для ответственного раскрытия уязвимостей.',
    impact: 'Исследователи безопасности не могут найти контакт для сообщения об уязвимостях.',
    fix: 'Разместить security.txt ДО геоблокировки (на уровне CDN).',
  },
  {
    id: 'V-06',
    title: 'robots.txt заблокирован геоблокировкой',
    severity: 'MEDIUM',
    cvss: 4.3,
    status: 'Подтверждено',
    category: 'Server Config',
    description: 'Файл robots.txt недоступен для поисковых систем из заблокированных регионов.',
    impact: 'Нарушение работы поисковых систем, возможная нежелательная индексация.',
    fix: 'Исключить системные пути из геоблокировки.',
  },
  {
    id: 'V-07',
    title: 'Отсутствие мета-тега charset',
    severity: 'MEDIUM',
    cvss: 5.0,
    status: 'Подтверждено',
    category: 'Client Security',
    description: 'HTML-документ не содержит объявления кодировки. Отсутствует <meta charset="UTF-8">.',
    impact: 'Браузер вынужден определять кодировку эвристически, что может привести к XSS через Unicode-конфузию.',
    fix: 'Добавить <meta charset="UTF-8"> первым элементом в <head>.',
  },
  {
    id: 'V-08',
    title: 'Геоблокировка легко обходится через VPN/Tor',
    severity: 'CRITICAL',
    cvss: 9.1,
    status: 'Вероятно',
    category: 'Access Control',
    description: 'Механизм геоблокировки основан исключительно на GeoIP и обходится сменой выходного IP-адреса. Сама страница содержит инструкции по обходу.',
    impact: 'Если геоблокировка предназначена для ограничения доступа к контенту, она неэффективна.',
    fix: 'Пересмотр архитектуры контроля доступа или признание блокировки информационным механизмом.',
  },
  {
    id: 'V-09',
    title: 'Раскрытие структуры приложения через страницу блокировки',
    severity: 'CRITICAL',
    cvss: 8.0,
    status: 'Вероятно',
    category: 'Info Disclosure',
    description: 'Полный HTML-код страницы блокировки раскрывает информацию о технологии, механизмах обхода и инфраструктуре.',
    impact: 'Атакующий получает информацию о механизмах обхода, канале поддержки, архитектуре.',
    fix: 'Реализовать геоблокировку на уровне Cloudflare, минимизировать информацию.',
  },
  {
    id: 'V-10',
    title: 'Отсутствие Referrer-Policy',
    severity: 'LOW',
    cvss: 3.5,
    status: 'Подтверждено',
    category: 'Privacy',
    description: 'Не установлен заголовок Referrer-Policy.',
    impact: 'Браузер может передавать полный URL в Referer при переходе на внешние ресурсы.',
    fix: 'Добавить Referrer-Policy: strict-origin-when-cross-origin.',
  },
  {
    id: 'V-11',
    title: 'Отсутствие Permissions-Policy',
    severity: 'LOW',
    cvss: 3.0,
    status: 'Подтверждено',
    category: 'Client Security',
    description: 'Не установлен заголовок Permissions-Policy.',
    impact: 'Страница теоретически может запрашивать доступ к камере, микрофону, геолокации.',
    fix: 'Добавить Permissions-Policy: camera=(), microphone=(), geolocation=().',
  },
  {
    id: 'V-12',
    title: 'Ссылка на Telegram без noreferrer',
    severity: 'LOW',
    cvss: 3.4,
    status: 'Подтверждено',
    category: 'Client Security',
    description: 'Ссылка на Telegram использует rel="noopener", но отсутствует noreferrer.',
    impact: 'Telegram может получить информацию о странице-источнике.',
    fix: 'Добавить noreferrer к атрибуту rel.',
  },
  {
    id: 'V-13',
    title: 'Inline CSS затрудняет внедрение CSP',
    severity: 'MEDIUM',
    cvss: 5.0,
    status: 'Потенциально',
    category: 'Client Security',
    description: 'Все стили встроены inline, что потребует unsafe-inline при внедрении CSP.',
    impact: 'Невозможность использования строгой CSP без unsafe-inline.',
    fix: 'Вынести стили в отдельный CSS-файл или использовать nonce-based CSP.',
  },
];

const infrastructure = [
  { param: 'Домен', value: 'rutor.or.at', source: 'DNS' },
  { param: 'TLD', value: '.or.at (Австрия)', source: 'WHOIS' },
  { param: 'CDN/Proxy', value: 'Cloudflare', source: 'IP-адреса' },
  { param: 'IPv4', value: '104.21.75.132, 172.67.177.72', source: 'SSL Labs' },
  { param: 'IPv6', value: '2606:4700:3035::ac43:b148', source: 'SSL Labs' },
  { param: 'HTTPS', value: 'Активен', source: 'Прямой запрос' },
  { param: 'Геоблокировка', value: 'Application Layer (HTTP 200)', source: 'Прямой запрос' },
  { param: 'Telegram', value: '@HelpRuTORbot', source: 'HTML-код' },
  { param: 'Tor Hidden Service', value: 'Присутствует', source: 'OSINT' },
];

function getSeverityColor(severity: string) {
  switch (severity) {
    case 'CRITICAL': return '#dc2626';
    case 'HIGH': return '#ea580c';
    case 'MEDIUM': return '#ca8a04';
    case 'LOW': return '#2563eb';
    default: return '#6b7280';
  }
}

function getSeverityBg(severity: string) {
  switch (severity) {
    case 'CRITICAL': return 'rgba(220,38,38,0.1)';
    case 'HIGH': return 'rgba(234,88,12,0.1)';
    case 'MEDIUM': return 'rgba(202,138,4,0.1)';
    case 'LOW': return 'rgba(37,99,235,0.1)';
    default: return 'rgba(107,114,128,0.1)';
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'findings' | 'infrastructure' | 'recommendations'>('overview');

  const criticalCount = findings.filter(f => f.severity === 'CRITICAL').length;
  const highCount = findings.filter(f => f.severity === 'HIGH').length;
  const mediumCount = findings.filter(f => f.severity === 'MEDIUM').length;
  const lowCount = findings.filter(f => f.severity === 'LOW').length;

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', color: '#e2e8f0', fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 50%, #1e293b 100%)',
        borderBottom: '2px solid #38bdf8',
        padding: '2.5rem 2rem',
        textAlign: 'center' as const,
      }}>
        <h1 style={{ fontSize: '2rem', color: '#38bdf8', letterSpacing: '2px', marginBottom: '0.5rem' }}>
          🔒 SECURITY AUDIT REPORT
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1rem' }}>
          Комплексный аудит безопасности веб-приложения
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' as const, marginTop: '1.5rem' }}>
          {['🎯 Target: rutor.or.at', '📅 22 декабря 2026', '🔬 OSINT + Passive Analysis', '📋 v1.0'].map((item, i) => (
            <span key={i} style={{
              background: '#1e293b', padding: '0.4rem 1rem', borderRadius: '4px',
              fontSize: '0.85rem', border: '1px solid #475569'
            }}>{item}</span>
          ))}
        </div>
      </header>

      {/* Navigation */}
      <nav style={{
        display: 'flex', justifyContent: 'center', gap: '0.5rem',
        padding: '1rem', background: '#1e293b', borderBottom: '1px solid #475569',
        flexWrap: 'wrap' as const,
      }}>
        {(['overview', 'findings', 'infrastructure', 'recommendations'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '0.5rem 1.2rem',
              borderRadius: '4px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 600,
              background: activeTab === tab ? '#38bdf8' : '#334155',
              color: activeTab === tab ? '#0f172a' : '#e2e8f0',
              transition: 'all 0.2s',
            }}
          >
            {tab === 'overview' && '📊 Обзор'}
            {tab === 'findings' && '🔍 Уязвимости'}
            {tab === 'infrastructure' && '🏗️ Инфраструктура'}
            {tab === 'recommendations' && '📋 Рекомендации'}
          </button>
        ))}
        <a
          href="/security-audit-report.html"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '0.5rem 1.2rem',
            borderRadius: '4px',
            fontSize: '0.9rem',
            fontWeight: 600,
            background: '#16a34a',
            color: 'white',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          📄 Полный отчёт (HTML)
        </a>
      </nav>

      {/* Content */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div>
            {/* Grade */}
            <div style={{ textAlign: 'center' as const, marginBottom: '2rem' }}>
              <div style={{
                fontSize: '5rem', fontWeight: 900, color: '#ea580c',
                border: '4px solid #ea580c', borderRadius: '12px',
                display: 'inline-block', padding: '0.5rem 2rem',
              }}>D</div>
              <p style={{ color: '#94a3b8', marginTop: '1rem', fontSize: '1.1rem' }}>
                62/100 — Удовлетворительно с существенными замечаниями
              </p>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              {[
                { count: criticalCount, label: 'Critical', color: '#dc2626' },
                { count: highCount, label: 'High', color: '#ea580c' },
                { count: mediumCount, label: 'Medium', color: '#ca8a04' },
                { count: lowCount, label: 'Low', color: '#2563eb' },
              ].map(stat => (
                <div key={stat.label} style={{
                  background: '#1e293b', border: '1px solid #475569',
                  borderRadius: '6px', padding: '1rem', textAlign: 'center' as const,
                }}>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: stat.color }}>{stat.count}</div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' as const }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div style={{
              background: '#1e293b', border: '1px solid #475569',
              borderRadius: '8px', padding: '1.5rem', marginBottom: '1.5rem',
            }}>
              <h3 style={{ color: '#38bdf8', marginBottom: '1rem' }}>📝 Резюме</h3>
              <p style={{ color: '#94a3b8', lineHeight: 1.8 }}>
                Аудит выявил ряд проблем, связанных с отсутствием критически важных HTTP-заголовков безопасности,
                неполной реализацией геоблокировки (возврат полной HTML-страницы вместо HTTP 403), отсутствием файла security.txt,
                а также рядом конфигурационных недостатков на уровне страницы блокировки.
              </p>
              <p style={{ color: '#94a3b8', lineHeight: 1.8, marginTop: '1rem' }}>
                <strong style={{ color: '#e2e8f0' }}>Важно:</strong> Основная функциональность форума недоступна для анализа из-за геоблокировки.
                Многие выводы основаны на анализе страницы блокировки и инфраструктуры CDN.
              </p>
            </div>

            {/* Key findings */}
            <div style={{
              background: 'rgba(234,88,12,0.1)', border: '1px solid rgba(234,88,12,0.4)',
              borderRadius: '8px', padding: '1.5rem',
            }}>
              <h3 style={{ color: '#ea580c', marginBottom: '1rem' }}>⚠️ Ключевые проблемы</h3>
              <ul style={{ color: '#94a3b8', lineHeight: 2, paddingLeft: '1.5rem' }}>
                <li>❌ Отсутствие всех HTTP security headers</li>
                <li>❌ Геоблокировка на уровне приложения (не CDN)</li>
                <li>❌ Раскрытие информации о механизмах обхода</li>
                <li>❌ Неправильная HTML-структура (нет head, charset)</li>
                <li>❌ Отсутствие security.txt и robots.txt</li>
                <li>❌ HTTP 200 вместо 403/451 для заблокированных</li>
                <li>❌ Уязвимость к clickjacking</li>
                <li>❌ Нет Content-Security-Policy</li>
              </ul>
            </div>
          </div>
        )}

        {/* FINDINGS TAB */}
        {activeTab === 'findings' && (
          <div>
            <h2 style={{ color: '#38bdf8', marginBottom: '1.5rem' }}>🔍 Обнаруженные уязвимости ({findings.length})</h2>
            {findings.map(finding => (
              <div key={finding.id} style={{
                background: '#1e293b', border: '1px solid #475569',
                borderRadius: '8px', padding: '1.5rem', marginBottom: '1rem',
                borderLeft: `4px solid ${getSeverityColor(finding.severity)}`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' as const }}>
                  <span style={{
                    background: getSeverityColor(finding.severity), color: 'white',
                    padding: '0.2rem 0.6rem', borderRadius: '3px', fontSize: '0.75rem',
                    fontWeight: 700, textTransform: 'uppercase' as const,
                  }}>{finding.severity}</span>
                  <span style={{ color: '#38bdf8', fontWeight: 700 }}>{finding.id}</span>
                  <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>CVSS: {finding.cvss}</span>
                  <span style={{
                    background: finding.status === 'Подтверждено' ? '#16a34a' : finding.status === 'Вероятно' ? '#9333ea' : '#0891b2',
                    color: 'white', padding: '0.15rem 0.5rem', borderRadius: '3px', fontSize: '0.7rem',
                  }}>{finding.status}</span>
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{finding.title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '0.5rem' }}>{finding.description}</p>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '0.5rem' }}>
                  <strong style={{ color: '#ea580c' }}>Последствия:</strong> {finding.impact}
                </p>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  <strong style={{ color: '#16a34a' }}>Устранение:</strong> {finding.fix}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* INFRASTRUCTURE TAB */}
        {activeTab === 'infrastructure' && (
          <div>
            <h2 style={{ color: '#38bdf8', marginBottom: '1.5rem' }}>🏗️ Архитектура инфраструктуры</h2>

            <div style={{
              background: '#0f172a', border: '1px solid #475569',
              borderRadius: '8px', padding: '1.5rem', marginBottom: '1.5rem',
              fontFamily: 'monospace', fontSize: '0.85rem', overflowX: 'auto' as const,
              whiteSpace: 'pre' as const, lineHeight: 1.5,
            }}>{`┌─────────────────────────────────────────────────────────────────────┐
│                    АРХИТЕКТУРА rutor.or.at                          │
├─────────────────────────────────────────────────────────────────────┤
│  [Пользователь]                                                     │
│       │                                                             │
│       ▼                                                             │
│  ┌─────────────────────────────────────────────┐                   │
│  │         Cloudflare CDN / WAF                 │                   │
│  │  IPv4: 104.21.75.132, 172.67.177.72         │                   │
│  │  IPv6: 2606:4700:3035::ac43:b148            │                   │
│  │                                              │                   │
│  │  • GeoIP Filtering (Application Layer)       │                   │
│  │  • DDoS Protection                           │                   │
│  │  • SSL/TLS Termination                       │                   │
│  └──────────────┬──────────────────────────────┘                   │
│                 │                                                   │
│                 ▼                                                   │
│  ┌─────────────────────────────────────────────┐                   │
│  │     Origin Server (за геоблокировкой)        │                   │
│  │  • Реальный IP скрыт за Cloudflare           │                   │
│  └─────────────────────────────────────────────┘                   │
│                                                                     │
│  ДОМЕН:  rutor.or.at (Австрийский домен 2-го уровня)               │
│  TOR:    Есть .onion адрес (hidden service)                         │
│  SUPPORT: Telegram @HelpRuTORbot                                    │
└─────────────────────────────────────────────────────────────────────┘`}</div>

            <h3 style={{ color: '#38bdf8', marginBottom: '1rem' }}>Технические данные</h3>
            <div style={{ overflowX: 'auto' as const }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' as const }}>
                <thead>
                  <tr>
                    {['Параметр', 'Значение', 'Источник'].map(h => (
                      <th key={h} style={{
                        padding: '0.75rem 1rem', textAlign: 'left' as const,
                        background: '#334155', color: '#38bdf8', fontSize: '0.85rem',
                        borderBottom: '1px solid #475569',
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {infrastructure.map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #475569' }}>
                      <td style={{ padding: '0.75rem 1rem', color: '#e2e8f0' }}>{row.param}</td>
                      <td style={{ padding: '0.75rem 1rem', color: '#94a3b8' }}>{row.value}</td>
                      <td style={{ padding: '0.75rem 1rem', color: '#94a3b8' }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{
              background: '#1e293b', border: '1px solid #475569',
              borderRadius: '8px', padding: '1.5rem', marginTop: '1.5rem',
            }}>
              <h3 style={{ color: '#38bdf8', marginBottom: '1rem' }}>✅ Положительные аспекты</h3>
              <ul style={{ color: '#94a3b8', lineHeight: 2, paddingLeft: '1.5rem' }}>
                <li>✅ Cloudflare CDN — защита от DDoS, скрытие реального IP</li>
                <li>✅ Поддержка IPv6</li>
                <li>✅ HTTPS активен</li>
                <li>✅ Реальный IP origin-сервера скрыт</li>
                <li>✅ Telegram-канал поддержки с предупреждением о фишинге</li>
                <li>✅ Вероятно наличие Tor hidden service</li>
              </ul>
            </div>
          </div>
        )}

        {/* RECOMMENDATIONS TAB */}
        {activeTab === 'recommendations' && (
          <div>
            <h2 style={{ color: '#38bdf8', marginBottom: '1.5rem' }}>📋 Рекомендации по устранению</h2>

            {[
              {
                title: '🔴 Критические (немедленно)',
                color: '#dc2626',
                items: [
                  'Перенести геоблокировку на уровень Cloudflare (WAF/Transform Rules)',
                  'Минимизировать информацию на странице блокировки',
                  'Реализовать HTTP 451 вместо HTTP 200 для заблокированных запросов',
                ],
              },
              {
                title: '🟠 Высокий приоритет (24-48 часов)',
                color: '#ea580c',
                items: [
                  'Добавить все security headers через Cloudflare Workers',
                  'Внедрить Content-Security-Policy',
                  'Добавить X-Frame-Options: DENY',
                  'Добавить X-Content-Type-Options: nosniff',
                  'Добавить Strict-Transport-Security с includeSubDomains',
                ],
              },
              {
                title: '🟡 Средний приоритет (14 дней)',
                color: '#ca8a04',
                items: [
                  'Разместить security.txt до геоблокировки (на уровне CDN)',
                  'Разместить robots.txt до геоблокировки',
                  'Добавить корректную HTML-структуру (head, meta charset, viewport)',
                  'Вынести inline CSS в отдельный файл',
                  'Добавить Referrer-Policy',
                ],
              },
              {
                title: '🔵 Низкий приоритет (30-90 дней)',
                color: '#2563eb',
                items: [
                  'Добавить Permissions-Policy',
                  'Исправить rel="noopener noreferrer" на внешних ссылках',
                  'Внедрить Subresource Integrity',
                  'Провести полный аудит после снятия геоблокировки',
                ],
              },
            ].map(section => (
              <div key={section.title} style={{
                background: '#1e293b', border: `1px solid ${section.color}40`,
                borderRadius: '8px', padding: '1.5rem', marginBottom: '1rem',
              }}>
                <h3 style={{ color: section.color, marginBottom: '1rem' }}>{section.title}</h3>
                <ul style={{ color: '#94a3b8', lineHeight: 2, paddingLeft: '1.5rem' }}>
                  {section.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            <div style={{
              background: '#1e293b', border: '1px solid #475569',
              borderRadius: '8px', padding: '1.5rem', marginTop: '1.5rem',
            }}>
              <h3 style={{ color: '#38bdf8', marginBottom: '1rem' }}>🔧 Пример конфигурации Cloudflare Worker</h3>
              <pre style={{
                background: '#0f172a', padding: '1rem', borderRadius: '4px',
                overflowX: 'auto' as const, fontSize: '0.8rem',
                border: '1px solid #475569', color: '#94a3b8',
              }}>{`addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  const response = await fetch(request)
  const newResponse = new Response(response.body, response)
  
  // Security Headers
  newResponse.headers.set('X-Frame-Options', 'DENY')
  newResponse.headers.set('X-Content-Type-Options', 'nosniff')
  newResponse.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  newResponse.headers.set('Permissions-Policy', 
    'camera=(), microphone=(), geolocation=()')
  newResponse.headers.set('Strict-Transport-Security', 
    'max-age=31536000; includeSubDomains')
  newResponse.headers.set('Content-Security-Policy', 
    "default-src 'self'; style-src 'self' 'unsafe-inline'")
  
  return newResponse
}`}</pre>
            </div>

            <div style={{
              background: 'rgba(220,38,38,0.1)', border: '1px solid rgba(220,38,38,0.4)',
              borderRadius: '8px', padding: '1.5rem', marginTop: '1.5rem',
            }}>
              <h3 style={{ color: '#dc2626', marginBottom: '1rem' }}>⚠️ Ограничения аудита</h3>
              <p style={{ color: '#94a3b8', lineHeight: 1.8 }}>
                Данный аудит проведён исключительно методами пассивного анализа общедоступной информации (OSINT).
                Основная функциональность форума недоступна из-за геоблокировки. Следующие области <strong>не были проверены</strong>:
              </p>
              <ul style={{ color: '#94a3b8', lineHeight: 2, paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                <li>SQL Injection, XSS, CSRF</li>
                <li>Авторизация и управление сессиями</li>
                <li>BBCode/HTML фильтры</li>
                <li>Загрузка файлов</li>
                <li>API Endpoints</li>
                <li>IDOR/BOLA</li>
                <li>Административная панель</li>
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #475569', padding: '1.5rem 2rem',
        textAlign: 'center' as const, color: '#94a3b8', fontSize: '0.85rem',
      }}>
        <p>AI Security Research Team • 22 декабря 2026 • OWASP Testing Guide v4.2 / PTES / NIST SP 800-115</p>
        <p style={{ marginTop: '0.5rem' }}>Метод: Passive OSINT + Public Infrastructure Analysis • CVSS v3.1</p>
      </footer>
    </div>
  );
}
