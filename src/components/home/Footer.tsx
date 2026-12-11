export function Footer() {
  return (
    <>
      <footer
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          padding: '24px 24px 48px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          fontSize: '13.5px',
          color: '#4b4065',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="mk" style={{ width: '28px', height: '28px', display: 'block' }}></span>
          <strong>한림대학교 컴퓨터공학과 1기 학생회</strong>
        </div>
        <span>© 2026 Hallym Univ. 1st Computer Engineering Student Council</span>
      </footer>
    </>
  )
}
