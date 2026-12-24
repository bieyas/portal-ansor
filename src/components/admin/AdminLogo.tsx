import React from 'react'

export function AdminLogo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.65rem',
        marginBottom: '0.5rem',
        textAlign: 'center',
      }}
    >
      <img
        src="/logo-ansor.png"
        alt="Logo PC GP Ansor Kabupaten Jombang"
        width={68}
        height={68}
        style={{ width: 68, height: 68, objectFit: 'contain' }}
      />
      <div>
        <div
          style={{
            fontSize: '1.15rem',
            fontWeight: 800,
            color: '#083b24',
            letterSpacing: '-0.01em',
          }}
        >
          PC GP ANSOR JOMBANG
        </div>
        <div style={{ fontSize: '0.78rem', color: '#475569', fontWeight: 500 }}>
          Portal Redaksi &amp; Manajemen Organisasi
        </div>
      </div>
    </div>
  )
}

export default AdminLogo
