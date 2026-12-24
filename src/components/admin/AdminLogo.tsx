import React from 'react'

export function AdminLogo() {
  return (
    <div className="ansor-login-brand">
      <div className="ansor-login-brand__emblem">
        <img
          src="/logo-ansor.png"
          alt="Logo PC GP Ansor Kabupaten Jombang"
          width={64}
          height={64}
        />
      </div>
      <div className="ansor-login-brand__eyebrow">Portal Resmi Kelembagaan &amp; Media</div>
      <div className="ansor-login-brand__title">
        ANSOR <span>JOMBANG</span>
      </div>
      <p className="ansor-login-brand__subtitle">
        Ruang Redaksi &amp; Manajemen Organisasi PC GP Ansor Kabupaten Jombang
      </p>
    </div>
  )
}

export default AdminLogo
